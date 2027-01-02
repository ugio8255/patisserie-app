// Saison d'une recette : mois où tous ses ingrédients frais principaux sont de saison.
import { FRAIS, MOIS_FETES, MOIS_PRODUITS } from '../donnees/saisons.js'

const TOUS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]
export const MOIS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre']

export const nomMois = (m) => MOIS[m - 1]
export const moisDe = (date) => date.getMonth() + 1
export const saisonDe = ({ id }) => MOIS_FETES[id] ?? (FRAIS[id] ?? []).reduce((mois, p) => mois.filter((m) => MOIS_PRODUITS[p].includes(m)), TOUS)
export const touteLAnnee = (r) => saisonDe(r).length === TOUS.length
export const deSaison = (r, mois) => saisonDe(r).includes(mois)

/** « août à avril », « juin et juillet », « mai, septembre » ; une suite peut passer par décembre. */
export function ecrireMois(mois) {
  if (mois.length === TOUS.length) return 'Toute l\'année'
  const suivant = (m) => (m % 12) + 1
  return mois.filter((m) => !mois.some((x) => suivant(x) === m)).map((debut) => {
    let fin = debut
    while (mois.includes(suivant(fin))) fin = suivant(fin)
    if (fin === debut) return nomMois(debut)
    return `${nomMois(debut)} ${suivant(debut) === fin ? 'et' : 'à'} ${nomMois(fin)}`
  }).join(', ')
}
