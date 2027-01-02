// Contrôle des recettes, menu, recherche et filtres.
import { CATEGORIES } from '../donnees/categories.js'
import { PRODUITS } from '../donnees/produits.js'
import { ALLERGENES, DIFFICULTES, RAYONS, UNITES } from '../donnees/referentiels.js'
import { METHODES, defautsMoule } from './moules.js'
import { REGLES, recalculer } from './recalcul.js'
import { deSaison } from './saisons.js'
import { normaliser } from './texte.js'

const texte = (x) => typeof x === 'string' && x.trim() !== ''
const positif = (x) => Number.isFinite(x) && x > 0
const plage = (q) => positif(q) || (Array.isArray(q) && q.length === 2 && q.every(positif) && q[0] <= q[1])
const connu = (l, id) => l.some((x) => x.id === id)
const liste = (x) => (Array.isArray(x) ? x : [])
const allergenesConnus = (a) => Array.isArray(a) && a.every((id) => connu(ALLERGENES, id))

/** Durées annoncées d'une phase, bas et haut de fourchette. Une durée « incluse » est un repère dans une autre. */
const sommeEtapes = (etapes, phase) => [0, -1].map((i) => etapes.filter((s) => s.phase === phase).flatMap((s) => liste(s.durees))
  .filter((d) => !d.inclus).reduce((t, d) => t + [d.minutes].flat().at(i), 0))

const incluses = (r) => [r.inclut ?? []].flat()
/**
 * Reprend les ingrédients et des étapes d'autres recettes : « inclut: { recette, etapes } », ou une liste.
 * etapes : les n premières, ou [début, fin] ; apres : place après n étapes de la recette ; sans : ingrédients non repris ; part : 0.5 pour une demi-quantité ;
 * facultatif : base dont on peut se passer, tous ses ingrédients deviennent facultatifs.
 */
const inclure = (r, recettes) => incluses(r).reduceRight((suite, i) => ajouterBase(suite, i, recettes), r)
/** Part d'un ingrédient repris, avec les arrondis habituels ; l'arrondi des œufs est signalé. */
function reduire(i, part) {
  if (part === 1 || i.quantite == null) return i
  const regle = i.regle ?? PRODUITS[i.produit].regle
  const valeur = (x) => { const { min, max } = recalculer({ ...x, regle }, part).quantite; return min === max ? min : [min, max] }
  const exact = [i.quantite].flat().map((q) => q * part)
  const signaler = regle === 'oeuf' && !exact.every(Number.isInteger)
  return {
    ...i, quantite: valeur(i), ...(i.ou && { ou: { ...i.ou, quantite: valeur({ ...i, ...i.ou }) } }),
    ...(signaler && { regle: { note: `arrondi à l'œuf entier, calcul exact : ${exact.join(' à ').replaceAll('.', ',')}` } }),
  }
}
function ajouterBase(r, inclus, recettes) {
  const base = recettes.find((x) => x.id === inclus.recette)
  if (!base) return r
  const { etapes, apres = 0, sans = [], part = 1, facultatif = false } = inclus
  const reprises = base.etapes.slice(...(Array.isArray(etapes) ? etapes : [0, etapes]))
  const nom = facultatif ? `${base.nom} (facultatif)` : base.nom
  const nouvel = (id) => `${base.id}-${id}`
  return {
    ...r,
    ingredients: [...base.ingredients.filter((i) => !sans.includes(i.id)).map((i) => ({ ...reduire(i, part), id: nouvel(i.id), groupe: nom, ...(facultatif && { facultatif, baseFacultative: true }) })), ...liste(r.ingredients)],
    etapes: [...liste(r.etapes).slice(0, apres), ...reprises.map((s) => ({
      ...s, titre: `${nom} : ${s.titre[0].toLowerCase()}${s.titre.slice(1)}`,
      texte: s.texte.replace(/\{([\w-]+)\}/g, (_, id) => `{${nouvel(id)}}`),
      ingredients: liste(s.ingredients).map((x) => (typeof x === 'string' ? nouvel(x) : { ...x, id: nouvel(x.id) })),
    })), ...liste(r.etapes).slice(apres)],
  }
}

const garnir = (r) => ({
  ...r,
  temps: r.temps && { ...r.temps, attentes: liste(r.etapes).map((s) => s.attente).filter(Boolean) },
  ingredients: liste(r.ingredients).map((i) => {
    const { nom, rayon, allergenes = [], allergenesPossibles = [], regle, sansLactose } = PRODUITS[i.produit] ?? {}
    const complet = { nom, rayon, allergenes, allergenesPossibles, regle, sansLactose, ...i }
    if (i.regle && typeof i.regle === 'object') complet.regle = { type: regle, ...i.regle } // précise la règle du produit
    return complet
  }),
})
/** Recette prête à l'emploi : recette incluse, valeurs des produits, temps. L'original n'est pas touché. */
export const completer = (r, recettes = []) => garnir(inclure(r, recettes))

export const sourceValable = (s) => texte(s?.titre) && /^https:\/\/\S+$/.test(s.url ?? '')
const DUREE_ECRITE = /\d\s*(min\b|minutes?\b|h\b|heures?\b|s\b|secondes?\b|jours?\b)/i

/** Liste des défauts d'une recette, vide si elle est complète et cohérente. */
export function defauts(brute, categories = CATEGORIES, recettes = []) {
  const r = completer(brute, recettes)
  const e = []
  const exiger = (ok, message) => { if (!ok) e.push(message) }
  exiger(/^[a-z0-9]+(-[a-z0-9]+)*$/.test(r.id ?? ''), 'identifiant invalide')
  exiger(texte(r.nom), 'nom absent')
  exiger(liste(r.categories).length > 0 && r.categories.every((c) => connu(categories, c)), 'catégorie absente ou inconnue')
  exiger(positif(r.portions), 'portions de référence absentes')
  exiger(['preparation', 'cuisson', 'repos'].every((k) => r.temps?.[k] === 0 || plage(r.temps?.[k])), 'temps incomplets')
  exiger(incluses(r).every((i) => recettes.some((x) => x.id === i.recette && x.statut === 'validee')), 'recette incluse introuvable')
  exiger(!r.rendement || (texte(r.rendement.nom) && texte(r.rendement.texte) && positif(r.rendement.pas) && positif(r.rendement.max)), 'rendement incomplet')
  exiger(r.temps?.total == null || plage(r.temps.total), 'temps total invalide')
  for (const [k, nom] of [['preparation', 'préparation'], ['cuisson', 'cuisson'], ['repos', 'repos']]) {
    const annonce = [r.temps?.[k] ?? 0].flat(), etapes = sommeEtapes(liste(r.etapes), k)
    exiger([0, -1].every((i, n) => annonce.at(i) >= etapes[n]), `temps de ${nom} plus court que les durées des étapes`)
  }
  exiger(r.temps?.plus == null || (liste(r.temps.plus).length > 0 && r.temps.plus.every(texte)), 'temps en plus invalide')
  exiger(connu(DIFFICULTES, r.difficulte), 'difficulté inconnue')
  exiger(liste(r.sources).length > 0 && r.sources.every(sourceValable), 'source liée absente ou incomplète')

  const ids = r.ingredients.map((i) => i.id)
  exiger(ids.length > 0 && new Set(ids).size === ids.length && ids.every(texte), 'ingrédients absents ou en double')
  for (const i of r.ingredients) {
    const nom = i.nom ?? i.id
    exiger(Object.hasOwn(PRODUITS, i.produit ?? ''), `${nom} : produit inconnu`)
    exiger(i.quantite === null || plage(i.quantite), `${nom} : quantité invalide`)
    exiger(i.quantite === null ? texte(i.mesure) : Object.hasOwn(UNITES, i.unite ?? ''), `${nom} : unité ou mesure absente`)
    exiger(connu(RAYONS, i.rayon), `${nom} : rayon inconnu`)
    exiger(allergenesConnus(i.allergenes) && allergenesConnus(i.allergenesPossibles), `${nom} : allergènes inconnus`)
    exiger(!i.ou || (texte(i.ou.nom) && plage(i.ou.quantite) && Object.hasOwn(UNITES, i.ou.unite)), `${nom} : autre choix incomplet`)
    exiger(i.poidsUnite == null || positif(i.poidsUnite), `${nom} : poids d'une unité invalide`)
    const g = typeof i.regle === 'string' ? { type: i.regle } : i.regle ?? {}
    exiger(g.type == null || REGLES.includes(g.type), `${nom} : règle de recalcul inconnue`)
    exiger(g.part == null || (g.part >= 0 && g.part <= 1), `${nom} : part invalide`)
  }

  const etapes = liste(r.etapes)
  exiger(etapes.length > 0, 'étapes absentes')
  etapes.forEach((s, n) => {
    const nom = `étape ${n + 1}`
    const ici = liste(s.ingredients).map((x) => x.id ?? x)
    exiger(texte(s.titre) && texte(s.texte), `${nom} : titre ou texte absent`)
    exiger(ici.every((id) => ids.includes(id)), `${nom} : ingrédient inconnu`)
    exiger([...(s.texte ?? '').matchAll(/\{([^}]*)\}/g)].every(([, id]) => ici.includes(id)), `${nom} : quantité inconnue dans le texte`)
    exiger(!DUREE_ECRITE.test(s.texte ?? ''), `${nom} : durée écrite dans le texte, à déclarer dans « durees »`)
    exiger(s.durees == null || (liste(s.durees).length > 0 && s.durees.every((d) => plage(d.minutes))), `${nom} : durée invalide`)
    exiger(liste(s.durees).length < 2 || s.durees.every((d) => texte(d.nom)), `${nom} : nommer chaque durée`)
    exiger(['preparation', 'cuisson', 'repos'].includes(s.phase), `${nom} : phase inconnue`)
    exiger(!s.temperature || ([s.temperature.valeur].flat().every(Number.isFinite) && texte(s.temperature.lieu)), `${nom} : température invalide`)
  })
  const entrees = etapes.flatMap((s) => liste(s.ingredients)).map((x) => (typeof x === 'string' ? { id: x } : x))
  for (const i of r.ingredients) {
    const parts = entrees.filter((x) => x.id === i.id && x.quantite != null)
    exiger(entrees.some((x) => x.id === i.id), `${i.nom} : utilisé à aucune étape`)
    exiger(parts.every((x) => positif(x.quantite)), `${i.nom} : part invalide`)
    exiger(!parts.length || Math.abs(parts.reduce((t, x) => t + x.quantite, 0) - i.quantite) < 1e-6, `${i.nom} : la somme des parts diffère du total`)
  }

  if (r.moule) {
    for (const d of defautsMoule(r.moule, true)) e.push(`moule de référence : ${d}`)
    exiger(Object.hasOwn(METHODES, r.moule.methode ?? ''), 'moule de référence : méthode « surface » ou « volume » attendue')
  }
  for (const s of liste(r.substitutions)) {
    exiger(ids.includes(s.ingredient) && texte(s.par) && texte(s.limites) && allergenesConnus(s.allergenes), 'substitution incomplète')
  }
  return e
}

const figer = (x) => {
  if (x && typeof x === 'object' && !Object.isFrozen(x)) Object.values(Object.freeze(x)).forEach(figer)
  return x
}

/** Au menu : statut « validee », au moins une source liée, aucun défaut. Données figées. */
export const composerMenu = (recettes, categories = CATEGORIES) => recettes
  .filter((r) => r.statut === 'validee' && defauts(r, categories, recettes).length === 0)
  .map((r) => figer(structuredClone(completer(r, recettes))))

const reunir = (r, champ) => ALLERGENES.map((a) => a.id).filter((id) => r.ingredients.some((i) => i[champ].includes(id)))
/** Allergènes de la recette, ingrédients facultatifs compris. */
export const allergenes = (r) => reunir(r, 'allergenes')
/** Allergènes qui dépendent du produit choisi. */
export const allergenesPossibles = (r) => reunir(r, 'allergenesPossibles').filter((id) => !allergenes(r).includes(id))

/** Régimes déduits des ingrédients. Dans le doute, la recette n'est pas annoncée « sans ». */
export function regimes(r) {
  const avec = (i, a) => i.allergenes.includes(a) || i.allergenesPossibles.includes(a)
  return {
    sansGluten: !r.ingredients.some((i) => avec(i, 'gluten')),
    sansLactose: !r.ingredients.some((i) => avec(i, 'lait') && !i.sansLactose),
  }
}

/** Total [min, max] ; les filtres retiennent le maximum. */
export const plageTotale = ({ temps }) => (temps.total != null ? [temps.total, temps.total].flat().slice(0, 2)
  : [0, 1].map((i) => [temps.preparation, temps.cuisson, temps.repos].reduce((t, d) => t + (Array.isArray(d) ? d[i] : d), 0)))
/** Une attente d'étape sans nombre (« une nuit ») rend la durée inconnue : la recette sort de tout filtre de temps. */
export const tempsTotal = (r) => (r.temps.attentes?.length ? Infinity : plageTotale(r)[1])

/** Quantité de référence : des portions, ou « rendement » (g de crème, fonds de tarte). */
export const rendementDe = (r) => ({ nom: 'portion', pluriel: 'portions', pas: 1, max: 50, texte: `${r.portions} portions`, ...r.rendement })

export const FILTRES = { categorie: '', temps: 0, difficulte: '', regimes: [], sans: [], favoris: false, saison: false }

/** mois (1 à 12) : lu par le filtre de saison seulement. */
export function filtrer(menu, { recherche = '', favorisIds = [], mois, ...choix } = {}) {
  const f = { ...FILTRES, ...choix }
  const cherches = normaliser(recherche).split(' ').filter(Boolean)
  return menu.filter((r) => {
    const contenu = normaliser([r.nom, ...liste(r.etiquettes), ...r.ingredients.flatMap((i) => [i.nom, PRODUITS[i.produit].nom])].join(' '))
    const presents = [...allergenes(r), ...allergenesPossibles(r)]
    return cherches.every((m) => contenu.includes(m))
      && (!f.categorie || r.categories.includes(f.categorie))
      && (!f.temps || tempsTotal(r) <= f.temps)
      && (!f.difficulte || r.difficulte === f.difficulte)
      && f.regimes.every((k) => regimes(r)[k])
      && !f.sans.some((a) => presents.includes(a))
      && (!f.favoris || favorisIds.includes(r.id))
      && (!f.saison || deSaison(r, mois))
  })
}
