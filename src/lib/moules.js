// Moules : géométrie, contrôle et passage d'un moule à un autre.
// Dimensions intérieures en cm, volume en ml (1 cm³ = 1 ml).

const rond = (d) => (Math.PI * d * d) / 4

/** Ajouter une forme : ses dimensions et sa surface de base ; surface null si elle n'est pas calculable. */
export const FORMES = [
  { id: 'rond', nom: 'Rond', dims: ['diametre'], surface: (m) => rond(m.diametre) },
  { id: 'carre', nom: 'Carré', dims: ['cote'], surface: (m) => m.cote ** 2 },
  { id: 'rectangle', nom: 'Rectangle ou cake', dims: ['longueur', 'largeur'], surface: (m) => m.longueur * m.largeur },
  { id: 'couronne', nom: 'Couronne', dims: ['diametre', 'trou'], surface: (m) => rond(m.diametre) - rond(m.trou) },
  { id: 'empreintes', nom: 'Empreintes rondes', dims: ['diametre', 'nombre'], surface: (m) => rond(m.diametre) * m.nombre },
  { id: 'autre', nom: 'Autre forme (volume mesuré)', dims: [], surface: () => null },
]
export const DIMENSIONS = {
  diametre: 'Diamètre (cm)', cote: 'Côté (cm)', longueur: 'Longueur (cm)', largeur: 'Largeur (cm)',
  trou: 'Diamètre du trou (cm)', nombre: 'Nombre d\'empreintes', hauteur: 'Hauteur (cm)', volume: 'Volume mesuré (ml)',
}
export const METHODES = { surface: 'surface', volume: 'volume' }
export const SEUIL_EPAISSEUR = 0.05 // écart à partir duquel l'application avertit : choix de prudence

const positif = (x) => Number.isFinite(x) && x > 0
export const formeDe = (m) => FORMES.find((f) => f.id === m?.forme)
export const surfaceDe = (m) => formeDe(m).surface(m)
/** Volume mesuré s'il est connu, sinon surface × hauteur. */
export const volumeDe = (m) => m.volume ?? (surfaceDe(m) && m.hauteur ? surfaceDe(m) * m.hauteur : null)

/** Défauts d'un moule saisi ou importé. reference : moule d'une recette, dont la source peut taire la hauteur ou le fond. */
export function defautsMoule(m, reference = false) {
  const forme = formeDe(m)
  if (!forme) return ['Choisir une forme.']
  const e = []
  if (typeof m.nom !== 'string' || !m.nom.trim()) e.push('Donner un nom au moule.')
  for (const d of forme.dims) if (!positif(m[d])) e.push(`${DIMENSIONS[d]} : nombre positif attendu.`)
  if (m.forme === 'empreintes' && positif(m.nombre) && !Number.isInteger(m.nombre)) e.push('Le nombre d\'empreintes doit être entier.')
  if (m.forme === 'couronne' && m.trou >= m.diametre) e.push('Le trou doit être plus petit que le moule.')
  for (const d of ['hauteur', 'volume']) if (m[d] != null && !positif(m[d])) e.push(`${DIMENSIONS[d]} : nombre positif attendu.`)
  if (!(reference && m.methode === 'surface') && m.volume == null && (m.forme === 'autre' || m.hauteur == null)) e.push(m.forme === 'autre' ? 'Indiquer le volume mesuré.' : 'Indiquer la hauteur ou le volume mesuré.')
  if (typeof m.fondAmovible !== 'boolean' && !(reference && m.fondAmovible == null)) e.push('Préciser si le fond est amovible.')
  return e
}

/** Ne garde que les champs utiles à la forme. */
export function nettoyerMoule(m) {
  const garder = ['forme', ...(formeDe(m)?.dims ?? []), ...(m.forme === 'autre' ? [] : ['hauteur']), 'volume', 'fondAmovible']
  return { ...(m.id && { id: m.id }), nom: String(m.nom ?? '').trim(), ...Object.fromEntries(garder.filter((k) => m[k] != null).map((k) => [k, m[k]])) }
}

const pourcent = (x) => `${Math.max(1, Math.round(Math.abs(x - 1) * 100))} %`

/**
 * Coefficient pour passer du moule de référence au moule cible.
 *  surface : même épaisseur, pour les fonds de tarte et les biscuits étalés
 *  volume  : même remplissage, pour les pâtes versées et les entremets
 */
export function passerAuMoule(ref, cible, methode) {
  const s1 = surfaceDe(ref), s2 = surfaceDe(cible)
  const [a, b] = methode === 'surface' ? [s1, s2] : [volumeDe(ref), volumeDe(cible)]
  if (!a || !b) {
    return { erreur: methode === 'surface'
      ? 'Cette recette se recalcule par surface : les dimensions du moule sont nécessaires, pas seulement son volume.'
      : 'Cette recette se recalcule par volume : il manque la hauteur ou le volume d\'un des moules.' }
  }
  const f = b / a
  const epaisseur = methode === 'surface' ? 1 : s1 && s2 ? f / (s2 / s1) : null
  const avis = []
  if (epaisseur == null) avis.push('Épaisseur impossible à comparer : le temps de cuisson peut changer. Surveiller, sans se fier à la durée de référence.')
  else if (Math.abs(epaisseur - 1) > SEUIL_EPAISSEUR) {
    avis.push(epaisseur > 1
      ? `Épaisseur augmentée d'environ ${pourcent(epaisseur)} : la cuisson sera sans doute plus longue que la durée de référence. Se fier au signe de réussite.`
      : `Épaisseur réduite d'environ ${pourcent(epaisseur)} : la cuisson sera sans doute plus courte que la durée de référence. Surveiller tôt.`)
  }
  if (methode === 'surface' && ref.hauteur && cible.hauteur && cible.hauteur < ref.hauteur) avis.push('Moule moins haut que celui de référence : la garniture peut déborder.')
  if (ref.forme !== cible.forme) avis.push('La forme change : la chaleur n\'atteint pas le centre de la même façon, surveiller la cuisson.')
  if (f > 2 || f < 0.5) avis.push('Écart important avec le moule de référence : le résultat est moins prévisible.')
  if (cible.fondAmovible && ref.fondAmovible === false) avis.push('Fond amovible : vérifier qu\'une préparation liquide ne fuit pas.')
  if (!cible.fondAmovible && ref.fondAmovible) avis.push('Fond non amovible : prévoir le démoulage.')
  return { f, epaisseur, avis }
}

export const LIMITES = {
  surface: 'Calcul par surface du fond, à épaisseur égale. La pâte des bords n\'est pas comptée à part.',
  volume: 'Calcul par volume, à remplissage égal. Sans volume mesuré, les bords sont supposés droits : pour un moule évasé, mesurer le volume à l\'eau.',
}
