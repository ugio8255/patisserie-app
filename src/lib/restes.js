// Restes du frigo : ce qui est faisable avec les ingrédients disponibles.
import { PRODUITS } from '../donnees/produits.js'
import { RAYONS, UNITES } from '../donnees/referentiels.js'
import { tempsTotal } from './recettes.js'
import { mots } from './texte.js'

export const MANQUANTS_MAX = 3

/** Produits d'une recette : nécessaires (avec leur masse si elle est connue), facultatifs, ou pour graisser le moule. */
function besoins(r) {
  const p = new Map()
  for (const i of r.ingredients) {
    const b = p.get(i.produit) ?? { id: i.produit, necessaire: false, facultatif: false, moule: false, masse: 0, compte: false }
    p.set(i.produit, b)
    b.compte ||= !i.baseFacultative // des œufs pour un fond facultatif ne suffisent pas à proposer un bavarois
    if (i.facultatif) { b.facultatif = true; continue } // ni manquant, ni compté dans la quantité nécessaire
    if (i.pourMoule) { b.moule = true; continue }
    b.necessaire = true
    const u = UNITES[i.unite]
    if (u?.famille === 'masse') b.masse += [i.quantite].flat().at(-1) * u.facteur
  }
  return [...p.values()]
}
/** Supposé présent : basique du placard, en quantité ordinaire. */
const auPlacard = ({ id, masse }) => !!PRODUITS[id].placard && masse <= (PRODUITS[id].placard.max ?? Infinity)

/** Ingrédients à proposer : ceux des recettes présentes, sauf les basiques, par rayon. */
export function produitsProposes(menu) {
  const ids = new Set(menu.flatMap((r) => besoins(r).filter((b) => !auPlacard(b)).map((b) => b.id)))
  if (ids.has('blancs') || ids.has('jaunes')) ids.add('oeufs') // des œufs entiers se séparent
  return RAYONS.map((rayon) => ({
    ...rayon,
    produits: [...ids].filter((id) => PRODUITS[id].rayon === rayon.id).map((id) => ({ id, nom: PRODUITS[id].nom }))
      .sort((a, b) => a.nom.localeCompare(b.nom, 'fr')),
  })).filter((x) => x.produits.length)
}

/**
 * Rapproche une saisie libre d'un ingrédient proposé : { id } si elle le nomme exactement,
 * { choix } si elle est trop vague (« chocolat »), sinon { inconnu: true }.
 */
export function reconnaitre(saisie, menu) {
  const cherches = mots(saisie)
  if (!cherches.length) return { inconnu: true }
  const proposes = produitsProposes(menu).flatMap((r) => r.produits)
  const noms = (p) => [p.nom, ...(PRODUITS[p.id].synonymes ?? [])].map(mots)
  const exact = proposes.find((p) => noms(p).some((n) => n.join(' ') === cherches.join(' ')))
  if (exact) return { id: exact.id }
  const choix = proposes.filter((p) => noms(p).some((n) => cherches.every((m) => n.includes(m))))
  return choix.length ? { choix } : { inconnu: true }
}

/**
 * Recettes faisables, puis à 1, 2 ou 3 ingrédients près. Seules celles qui utilisent
 * au moins un ingrédient coché sont proposées. Les quantités ne sont pas vérifiées.
 */
export function chercherRestes(menu, { coches = [], libres = [] }) {
  const dispo = new Set([...coches, ...libres.map((t) => reconnaitre(t, menu).id).filter(Boolean)])
  const aSeparer = (id) => ['blanc', 'jaune'].includes(PRODUITS[id].oeuf) && dispo.has('oeufs') && !dispo.has(id)
  const present = (id) => dispo.has(id) || aSeparer(id)
  return menu.map((r) => {
    const tous = besoins(r)
    const necessaires = tous.filter((b) => b.necessaire)
    // des œufs entiers à acheter donnent aussi les blancs et les jaunes : ne pas les compter deux fois
    const sansOeufs = necessaires.some((b) => b.id === 'oeufs') && !dispo.has('oeufs')
    const couvert = ({ id }) => sansOeufs && ['blanc', 'jaune'].includes(PRODUITS[id].oeuf)
    const noms = (l) => l.map((b) => PRODUITS[b.id].nom)
    const signales = (role) => noms(tous.filter((b) => b[role] && !b.necessaire && !present(b.id) && !auPlacard(b)))
    return {
      r,
      utilises: tous.filter((b) => b.compte && present(b.id)).length,
      manquants: noms(necessaires.filter((b) => !present(b.id) && !auPlacard(b) && !couvert(b))),
      facultatifs: signales('facultatif'),
      moule: signales('moule'),
      aSeparer: necessaires.some((b) => aSeparer(b.id)),
    }
  })
    .filter((x) => x.utilises > 0 && x.manquants.length <= MANQUANTS_MAX)
    .sort((a, b) => a.manquants.length - b.manquants.length || b.utilises - a.utilises
      || tempsTotal(a.r) - tempsTotal(b.r) || a.r.nom.localeCompare(b.r.nom, 'fr'))
}
