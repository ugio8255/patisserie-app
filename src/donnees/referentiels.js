// Listes communes aux recettes. L'ordre est celui de l'affichage.

export const DIFFICULTES = [
  { id: 'facile', nom: 'Facile' },
  { id: 'moyenne', nom: 'Moyenne' },
  { id: 'difficile', nom: 'Difficile' },
]

export const DUREES_FILTRE = [30, 60, 120, 240, 720]

export const RAYONS = [
  { id: 'fruits', nom: 'Fruits' },
  { id: 'cremerie', nom: 'Crèmerie et œufs' },
  { id: 'epicerie', nom: 'Épicerie' },
  { id: 'chocolat', nom: 'Chocolat et cacao' },
  { id: 'aides', nom: 'Aides à la pâtisserie et arômes' },
  { id: 'fruits-secs', nom: 'Fruits secs et à coque' },
  { id: 'boissons', nom: 'Boissons et alcools' },
  { id: 'surgeles', nom: 'Surgelés' },
  { id: 'divers', nom: 'Divers' },
]

// Les 14 allergènes de l'annexe II du règlement (UE) n° 1169/2011.
export const ALLERGENES = [
  { id: 'gluten', nom: 'Gluten' },
  { id: 'crustaces', nom: 'Crustacés' },
  { id: 'oeufs', nom: 'Œufs' },
  { id: 'poissons', nom: 'Poissons' },
  { id: 'arachides', nom: 'Arachides' },
  { id: 'soja', nom: 'Soja' },
  { id: 'lait', nom: 'Lait' },
  { id: 'fruits-a-coque', nom: 'Fruits à coque' },
  { id: 'celeri', nom: 'Céleri' },
  { id: 'moutarde', nom: 'Moutarde' },
  { id: 'sesame', nom: 'Sésame' },
  { id: 'sulfites', nom: 'Sulfites' },
  { id: 'lupin', nom: 'Lupin' },
  { id: 'mollusques', nom: 'Mollusques' },
]

// Régimes déduits des ingrédients (src/lib/recettes.js), jamais déclarés à la main.
export const REGIMES = [
  { id: 'sansGluten', nom: 'Sans gluten' },
  { id: 'sansLactose', nom: 'Sans lactose' },
]

/**
 * famille + facteur : unités qui s'additionnent entre elles.
 * pas : plus petite fraction réaliste, pour ce qui ne se pèse pas.
 */
export const UNITES = {
  g: { nom: 'g', famille: 'masse', facteur: 1 },
  kg: { nom: 'kg', famille: 'masse', facteur: 1000 },
  ml: { nom: 'ml', famille: 'volume', facteur: 1 },
  cl: { nom: 'cl', famille: 'volume', facteur: 10 },
  l: { nom: 'l', famille: 'volume', facteur: 1000 },
  cac: { nom: 'c. à café', famille: 'cuillere', facteur: 1, pas: 0.25 },
  cas: { nom: 'c. à soupe', famille: 'cuillere', facteur: 3, pas: 0.5 },
  pincee: { nom: 'pincée', pluriel: 'pincées', pas: 1 },
  piece: { nom: '', pas: 0.5 },
  feuille: { nom: 'feuille', pluriel: 'feuilles', pas: 0.5 },
  gousse: { nom: 'gousse', pluriel: 'gousses', pas: 0.5 },
  sachet: { nom: 'sachet', pluriel: 'sachets', pas: 0.25 },
  verre: { nom: 'verre', pluriel: 'verres', pas: 0.25 }, // contenance laissée à la source : jamais converti
  graine: { nom: 'graine', pluriel: 'graines', pas: 1 },
}
