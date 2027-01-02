// Données gardées sur l'appareil : lecture tolérante, exportation, importation.
import { ALLERGENES, REGIMES } from '../donnees/referentiels.js'
import { defautsMoule, nettoyerMoule } from './moules.js'
import { FILTRES } from './recettes.js'

// Le stockage est commun à toutes les applications du domaine : clé propre à celle-ci.
export const CLE = 'patisserie-app-v1'
export const FORMAT = 'patisserie-app'
export const FORMAT_MOULES = 'patisserie-app-moules'
const PORTIONS_MAX = 10000 // grammes compris ; chaque recette fixe ses propres bornes

export const depart = () => ({
  favoris: [],
  courses: { recettes: [], coches: {} },
  reglages: {}, // par recette : { portions } ou { moule }
  moules: [],
  restes: { coches: [], libres: [] },
  patisserie: {}, // par recette : { etape, coches }
  minuteurs: {}, // « recette|étape|rang » → { nom, duree, fin } ou { nom, duree, reste }
  filtres: { ...FILTRES },
})

const objet = (x) => (x && typeof x === 'object' && !Array.isArray(x) ? x : {})
const tableau = (x) => (Array.isArray(x) ? x : [])
const chaines = (x) => [...new Set(tableau(x).filter((v) => typeof v === 'string' && v))]
const garder = (x, ok) => Object.fromEntries(Object.entries(objet(x)).filter(([, v]) => ok(v)))
const portionsOk = (n) => Number.isInteger(n) && n >= 1 && n <= PORTIONS_MAX

function lireMoules(x) {
  const vus = new Set()
  return tableau(x).filter((m) => typeof m?.id === 'string' && m.id && !defautsMoule(m).length && !vus.has(m.id) && vus.add(m.id)).map(nettoyerMoule)
}

/** Reprend les données lues en écartant seulement ce qui est illisible. */
export function reparer(lu) {
  const c = objet(lu), f = objet(c.filtres)
  const moules = lireMoules(c.moules)
  return {
    favoris: chaines(c.favoris),
    courses: { recettes: chaines(c.courses?.recettes), coches: garder(c.courses?.coches, (v) => typeof v === 'string') },
    reglages: garder(c.reglages, (v) => portionsOk(v?.portions) || moules.some((m) => m.id === v?.moule)),
    moules,
    restes: { coches: chaines(c.restes?.coches), libres: chaines(c.restes?.libres) },
    patisserie: Object.fromEntries(Object.entries(objet(c.patisserie)).map(([id, v]) => [id, {
      etape: Number.isInteger(v?.etape) && v.etape >= 0 ? v.etape : 0, coches: chaines(v?.coches),
    }])),
    minuteurs: garder(c.minuteurs, (m) => typeof m?.nom === 'string' && m.duree > 0 && (Number.isFinite(m.fin) || Number.isFinite(m.reste))),
    filtres: {
      categorie: typeof f.categorie === 'string' ? f.categorie : '',
      temps: Number.isFinite(f.temps) ? f.temps : 0,
      difficulte: typeof f.difficulte === 'string' ? f.difficulte : '',
      regimes: chaines(f.regimes).filter((id) => REGIMES.some((r) => r.id === id)),
      sans: chaines(f.sans).filter((id) => ALLERGENES.some((a) => a.id === id)),
      favoris: f.favoris === true,
      saison: f.saison === true,
    },
  }
}

const lireJson = (texte, format, message) => {
  let d
  try { d = JSON.parse(texte) } catch { throw new Error('Ce fichier n’est pas lisible.') }
  if (d?.format !== format || d.version !== 1) throw new Error(message)
  return d
}

/** Favoris et liste. */
export const exporter = ({ favoris, courses, reglages }) => JSON.stringify({ format: FORMAT, version: 1, favoris, courses, reglages }, null, 2)

/** Ajoute favoris et liste sans rien écraser. sansMoule : réglages laissés de côté, faute du moule. */
export function importer(etat, texte) {
  const d = lireJson(texte, FORMAT, 'Ce fichier n’est pas une sauvegarde des favoris et de la liste de Pâtisserie.')
  const lu = reparer({ ...d, moules: etat.moules })
  const favoris = chaines([...etat.favoris, ...lu.favoris])
  const recettes = chaines([...etat.courses.recettes, ...lu.courses.recettes])
  return {
    etat: {
      ...etat, favoris,
      courses: { recettes, coches: { ...lu.courses.coches, ...etat.courses.coches } },
      reglages: { ...lu.reglages, ...etat.reglages },
    },
    favorisAjoutes: favoris.length - etat.favoris.length,
    recettesAjoutees: recettes.length - etat.courses.recettes.length,
    sansMoule: Object.entries(objet(d.reglages)).filter(([id, v]) => v?.moule && !lu.reglages[id] && !etat.reglages[id]).length,
  }
}

export const exporterMoules = ({ moules }) => JSON.stringify({ format: FORMAT_MOULES, version: 1, moules }, null, 2)

const contenu = ({ id, ...m }) => JSON.stringify(Object.entries(nettoyerMoule(m)).sort(([a], [b]) => a.localeCompare(b)))

/** Ajoute les moules lus. Un moule identique est ignoré ; un moule différent de même identifiant en reçoit un nouveau. */
export function importerMoules(etat, texte, nouvelId = () => crypto.randomUUID()) {
  const d = lireJson(texte, FORMAT_MOULES, 'Ce fichier n’est pas une sauvegarde de moules de Pâtisserie.')
  const lus = lireMoules(d.moules)
  const moules = [...etat.moules]
  for (const m of lus) {
    if (moules.some((x) => contenu(x) === contenu(m))) continue
    moules.push(moules.some((x) => x.id === m.id) ? { ...m, id: nouvelId() } : m)
  }
  const ajoutes = moules.length - etat.moules.length
  return { etat: { ...etat, moules }, ajoutes, ignores: lus.length - ajoutes, illisibles: tableau(d.moules).length - lus.length }
}

/** Retire un moule ; les recettes réglées dessus reviennent à leur référence. */
export const retirerMoule = (etat, id) => ({
  moules: etat.moules.filter((m) => m.id !== id),
  reglages: Object.fromEntries(Object.entries(etat.reglages).filter(([, v]) => v.moule !== id)),
})
