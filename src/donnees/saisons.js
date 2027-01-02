// Saisons en France métropolitaine. Les fiches des recettes n'en contiennent rien : tout est ici.

/** Mois de saison (1 à 12), recopiés du calendrier Impact CO2 de l'ADEME (src/donnees/sources.js). */
export const MOIS_PRODUITS = {
  pommes: [1, 2, 3, 4, 8, 9, 10, 11, 12],
  cerises: [6, 7],
  fraises: [5, 6, 7],
  citrons: [1, 2],
  oranges: [1, 2, 3],
  poires: [1, 2, 3, 8, 9, 10, 11, 12],
  'fruits-rouges': [6, 7, 8], // mois communs à la framboise, à la groseille et au cassis
}

/**
 * Ingrédients frais principaux de chaque recette. Liste vide : toute l'année.
 * Ne comptent pas : placard, crèmerie, conserves, et un fruit qui parfume seulement (zeste, cuillère de jus, décor facultatif).
 */
export const FRAIS = {
  'creme-patissiere': [],
  'pate-sablee': [],
  genoise: [],
  'flan-patissier': [],
  'creme-chantilly': [],
  'ile-flottante': [],
  'pate-a-choux': [],
  'choux-a-la-creme': [],
  'quatre-quarts': [],
  'fondant-chocolat': [],
  madeleines: [], // zeste de citron facultatif
  'panna-cotta': [],
  'tarte-aux-pommes': ['pommes'],
  'mousse-au-citron': ['citrons'],
  'crumble-aux-pommes': ['pommes'],
  'eclair-au-chocolat': [],
  'torta-della-nonna': [], // zestes de citron
  'galette-des-rois': [],
  'paris-brest': [],
  'mille-feuille': [], // cuillère de jus de citron
  'buche-de-noel': [],
  financiers: [],
  'brioche-pralines': [],
  'crostata-confiture': [], // zeste de citron
  'religieuse-cafe': [],
  opera: [],
  'saint-honore': [],
  cannoli: [],
  cookies: [],
  'gateau-basque': [],
  'tarte-tatin': ['pommes'],
  'clafoutis-cerises': ['cerises'],
  pastiera: [], // zestes de citron et d'orange
  'sables-bretons': [],
  fraisier: ['fraises'],
  'bavarois-fruits-rouges': ['fruits-rouges'],
  'tiramisu-fraises': ['fraises'], // menthe et citron facultatifs
  'charlotte-poires': [], // poires au sirop
  profiteroles: [],
  'brownie-noix': [],
  'tuiles-amandes': [], // zeste d'orange facultatif
  merveilles: [], // zeste de citron ou d'orange
  'tarte-poires-amandes': ['poires'], // orange et citron parfument seulement le sirop
  'tarte-citron': ['citrons'],
  'orangettes-chocolat': ['oranges'],
  'crepes-suzette': ['oranges'],
  'bugnes-lyonnaises': [], // zeste facultatif ; voir MOIS_FETES
  'beignets-carnaval': [], // voir MOIS_FETES
  'panna-cotta-agrumes': ['oranges', 'citrons'], // pas de mois du citron vert dans ce calendrier
  'souffle-grand-marnier': [],
  papassini: [], // voir MOIS_FETES
  'mostaccioli-oristano': [], // zeste de citron ; voir MOIS_FETES
}

/** Pâtisseries d'une fête : saison de la tradition, non d'un produit. Carnaval : de l'Épiphanie au mercredi des Cendres, en février ou en mars. */
const CARNAVAL = [1, 2, 3]
export const MOIS_FETES = { 'bugnes-lyonnaises': CARNAVAL, 'beignets-carnaval': CARNAVAL, papassini: [11, 12], 'mostaccioli-oristano': [11, 12] } // biscuits sardes : de la Toussaint à Noël
