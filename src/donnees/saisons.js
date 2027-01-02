// Saisons en France métropolitaine. Les fiches des recettes n'en contiennent rien : tout est ici.

/** Mois de saison (1 à 12), recopiés du calendrier Impact CO2 de l'ADEME (src/donnees/sources.js). */
export const MOIS_PRODUITS = {
  pommes: [1, 2, 3, 4, 8, 9, 10, 11, 12],
  cerises: [6, 7],
  fraises: [5, 6, 7],
  citrons: [1, 2],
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
}
