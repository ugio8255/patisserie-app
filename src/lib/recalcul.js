// Recalcul des quantités. La recette de référence n'est jamais modifiée.
import { UNITES } from '../donnees/referentiels.js'
import { fmtN, fmtQuantite, net } from './format.js'
import { passerAuMoule } from './moules.js'

/**
 * Règle d'un ingrédient : un nom, ou { type, part, note }.
 *  proportionnel        par défaut
 *  levure, sel, arome   hausse réduite (« part » de l'augmentation), proportionnel à la baisse
 *  gelatine             proportionnel : une dose réduite empêcherait de prendre ; arrondi signalé
 *  oeuf                 arrondi à l'œuf entier, signalé
 *  fixe                 inchangé
 * Les parts sont des choix de prudence de l'application, pas des valeurs de recette.
 */
export const PARTS = { levure: 0.9, sel: 0.75, arome: 0.75 }
export const REGLES = ['proportionnel', 'levure', 'sel', 'arome', 'gelatine', 'oeuf', 'fixe']
const CONSEILS = {
  levure: 'peser, ajuster au besoin', sel: 'goûter et ajuster', arome: 'doser peu à peu, goûter et ajuster',
  gelatine: 'peser, tenue à vérifier',
}
const ECART_OEUF = 0.15

const bornes = (q) => (Array.isArray(q) ? q : [q, q])
const regleDe = ({ regle }) => {
  const r = typeof regle === 'string' ? { type: regle } : regle ?? {}
  return { ...r, type: r.type ?? 'proportionnel' }
}

/** Plus petite différence utile, dans l'unité de la recette. */
function pasDe(x, unite, type) {
  if (type === 'oeuf' && unite === 'piece') return 1
  const u = UNITES[unite]
  if (u.pas) return u.pas
  const base = x * u.facteur
  const fin = CONSEILS[type] && base < 100 ? 0.5 : 1 // doses sensibles : un gramme entier effacerait la réduction
  return (base < 10 ? 0.1 : fin) / u.facteur
}
const arrondir = (x, pas, sens = Math.round) => net(sens(net(x / pas)) * pas)

/** Quantité totale d'un ingrédient pour le coefficient f. */
export function recalculer(ing, f) {
  const { quantite, unite } = ing
  const { type, part = PARTS[type], note } = regleDe(ing)
  const notes = note ? [note] : []
  if (quantite == null) return { quantite: null, notes }
  const ref = bornes(quantite)
  if (f === 1 || type === 'fixe') {
    if (f !== 1) notes.push('quantité inchangée')
    return { quantite: { min: ref[0], max: ref[1], unite }, notes }
  }
  const lire = (v) => fmtQuantite({ min: v[0], max: v[1], unite })
  const exact = ref.map((q) => q * f)
  const reduit = part != null && f > 1
  const brut = reduit ? ref.map((q) => q * (1 + (f - 1) * part)) : exact
  const valeurs = brut.map((x) => { const pas = pasDe(x, unite, type); return Math.max(pas, arrondir(x, pas, reduit && !UNITES[unite].pas ? Math.floor : Math.round)) }) // vers le bas : l'arrondi n'efface pas la réduction

  const proportionnel = exact.map((x) => arrondir(x, pasDe(x, unite, type)))
  if (reduit && valeurs.some((v, i) => v !== proportionnel[i])) notes.push(`hausse réduite par prudence, calcul proportionnel : ${lire(exact)}`)
  else if (UNITES[unite].pas && valeurs.some((v, i) => Math.abs(v - brut[i]) > 0.005)) {
    notes.push(`arrondi, calcul exact : ${[...new Set(brut.map(fmtN))].join(' à ')}`)
    if (type === 'oeuf' && valeurs.some((v, i) => Math.abs(v / brut[i] - 1) > ECART_OEUF)) notes.push('écart sensible : préférer un nombre de portions qui tombe plus juste')
  }
  if (CONSEILS[type]) notes.push(CONSEILS[type])
  return { quantite: { min: valeurs[0], max: valeurs[1], unite }, notes }
}

const entree = (x) => (typeof x === 'string' ? { id: x } : x)

/**
 * Ingrédients d'une étape. Entrée : un identifiant (quantité totale), { id, quantite } pour une part de la
 * quantité de référence, { id, mention } pour une précision. Les parts arrondies retombent sur le total.
 */
export function ingredientsEtape(r, n, f) {
  return (r.etapes[n].ingredients ?? []).map((x, rang) => {
    const { id, quantite, mention } = entree(x)
    const ing = r.ingredients.find((i) => i.id === id)
    const total = recalculer(ing, f)
    if (quantite == null) return { ing, calcul: total, mention }
    if (f === 1) return { ing, calcul: { ...total, quantite: { min: quantite, max: quantite, unite: ing.unite } }, mention }
    const avant = r.etapes.flatMap((s, i) => (s.ingredients ?? []).map((y, j) => ({ ...entree(y), i, j })))
      .filter((y) => y.id === id && y.quantite != null && (y.i < n || (y.i === n && y.j < rang)))
      .reduce((t, y) => t + y.quantite, 0)
    const t = total.quantite.max
    const pas = pasDe(t, ing.unite, regleDe(ing).type)
    const cumul = (q) => arrondir((t * q) / ing.quantite, pas)
    const v = net(cumul(avant + quantite) - cumul(avant))
    const notes = total.notes.filter((m) => !/calcul/.test(m)) // le détail du calcul n'a de sens que sur le total
    if (!v) notes.push('part trop petite après arrondi : mélanger la quantité totale et la répartir')
    return { ing, calcul: { quantite: { min: v, max: v, unite: ing.unite }, notes }, mention }
  })
}

/** Texte d'une étape : « {identifiant} » devient la quantité de cet ingrédient à cette étape. */
export function texteEtape(r, n, f) {
  const liste = ingredientsEtape(r, n, f)
  return r.etapes[n].texte.replace(/\{([\w-]+)\}/g, (_, id) => fmtQuantite(liste.find((x) => x.ing.id === id).calcul.quantite))
}

/** Autre choix d'un ingrédient (« ou » 1 c. à café d'extrait), recalculé avec la même règle. */
export function alternative(ing, f) {
  if (!ing.ou) return null
  const { quantite } = recalculer({ ...ing, ...ing.ou }, f)
  const poids = enPoids(ing, quantite)
  return `ou ${ing.ou.nom}, ${fmtQuantite(quantite)}${poids ? ` (${poids})` : ''}`
}
/** Poids de la quantité affichée, pour un ingrédient compté en feuilles de poids connu. */
export const enPoids = ({ poidsUnite }, q) => poidsUnite && q && fmtQuantite({ min: q.min * poidsUnite, max: q.max * poidsUnite, unite: 'g' })

/** Un minuteur par durée annoncée, réglé sur le bas de la fourchette pour vérifier à temps. */
export const minuteursEtape = (s) => (s.durees ?? []).map((d) => ({ nom: d.nom, minutes: bornes(d.minutes)[0] }))

/**
 * Réglage d'une recette : { portions }, { moule } ou rien. Les durées n'en dépendent jamais.
 * Renvoie le coefficient f, les portions qui en résultent et le moule choisi.
 */
export function appliquerReglage(r, reglage, moules) {
  const moule = reglage?.moule && r.moule && moules.find((m) => m.id === reglage.moule)
  if (moule) {
    const passage = passerAuMoule(r.moule, moule, r.moule.methode)
    return { f: passage.f ?? 1, portions: r.portions * (passage.f ?? 1), moule, passage }
  }
  const portions = reglage?.portions ?? r.portions
  return { f: portions / r.portions, portions, moule: null, passage: null }
}
