/**
 * Produits utilisables par les recettes. Un produit = une case dans les restes, une ligne dans les courses.
 * Ce n'est pas une liste affichée : les écrans ne montrent que les produits des recettes présentes.
 *
 *  nom, rayon, allergenes      repris par chaque ingrédient, sauf précision de la recette
 *  allergenesPossibles         selon la marque
 *  sansLactose                 contient du lait mais pas de lactose
 *  regle                       règle de recalcul par défaut (src/lib/recalcul.js)
 *  placard                     supposé présent ; { max } : au-delà, en grammes, il faut le cocher
 *  achat                       nom plus précis dans les courses, ou false : jamais dans les courses
 *  oeuf                        'entier', 'blanc' ou 'jaune' : une seule ligne « Œufs » dans les courses
 *  synonymes                   autres saisies acceptées dans les restes
 */
const LAIT = { rayon: 'cremerie', allergenes: ['lait'] }
const OEUF = { rayon: 'cremerie', allergenes: ['oeufs'], regle: 'oeuf' }
const CHOCOLAT = { rayon: 'chocolat', allergenesPossibles: ['soja', 'lait', 'fruits-a-coque'] }
const COQUE = { rayon: 'fruits-secs', allergenes: ['fruits-a-coque'] }
const FRUIT = { rayon: 'fruits' }
export const PLACARD_MAX = 500 // « quantité ordinaire » de sucre ou de farine : choix de prudence de l'application

export const PRODUITS = {
  eau: { nom: 'Eau', rayon: 'divers', placard: {}, achat: false },
  sel: { nom: 'Sel', rayon: 'epicerie', placard: {}, regle: 'sel' },
  sucre: { nom: 'Sucre', rayon: 'epicerie', placard: { max: PLACARD_MAX }, synonymes: ['sucre en poudre', 'sucre semoule'] },
  farine: { nom: 'Farine de blé', rayon: 'epicerie', allergenes: ['gluten'], placard: { max: PLACARD_MAX }, achat: 'Farine de blé T45 ou T55', synonymes: ['farine'] },

  lait: { ...LAIT, nom: 'Lait', achat: 'Lait entier', synonymes: ['lait entier'] },
  'creme-liquide': { ...LAIT, nom: 'Crème liquide entière' },
  'creme-epaisse': { ...LAIT, nom: 'Crème épaisse' },
  beurre: { ...LAIT, nom: 'Beurre', achat: 'Beurre doux', synonymes: ['beurre doux'] },
  'beurre-demi-sel': { ...LAIT, nom: 'Beurre demi-sel' },
  saindoux: { nom: 'Saindoux', rayon: 'cremerie' },
  'pate-feuilletee': { nom: 'Pâte feuilletée pur beurre', rayon: 'cremerie', allergenes: ['gluten', 'lait'], achat: 'Pâte feuilletée pur beurre (disque de 230 g)' },
  yaourt: { ...LAIT, nom: 'Yaourt nature' },
  'fromage-frais': { ...LAIT, nom: 'Fromage frais' },
  mascarpone: { ...LAIT, nom: 'Mascarpone' },
  ricotta: { ...LAIT, nom: 'Ricotta' },
  oeufs: { ...OEUF, nom: 'Œufs entiers', oeuf: 'entier', synonymes: ['œufs'] },
  blancs: { ...OEUF, nom: 'Blancs d\'œufs', oeuf: 'blanc', synonymes: ['blancs'] },
  jaunes: { ...OEUF, nom: 'Jaunes d\'œufs', oeuf: 'jaune', synonymes: ['jaunes'] },

  'chocolat-noir': { ...CHOCOLAT, nom: 'Chocolat noir' },
  'pepites-chocolat': { ...CHOCOLAT, nom: 'Pépites de chocolat noir' },
  'chocolat-lait': { ...CHOCOLAT, nom: 'Chocolat au lait', allergenes: ['lait'], allergenesPossibles: ['soja', 'fruits-a-coque'] },
  'chocolat-blanc': { ...CHOCOLAT, nom: 'Chocolat blanc', allergenes: ['lait'], allergenesPossibles: ['soja', 'fruits-a-coque'] },
  cacao: { nom: 'Cacao en poudre non sucré', rayon: 'chocolat', synonymes: ['cacao'] },

  'sucre-glace': { nom: 'Sucre glace', rayon: 'epicerie' },
  cassonade: { nom: 'Cassonade', rayon: 'epicerie', achat: 'Cassonade (sucre roux)', synonymes: ['sucre roux'] },
  cafe: { nom: 'Café', rayon: 'epicerie', achat: 'Café, pour le préparer fort' },
  'cafe-soluble': { nom: 'Café soluble', rayon: 'epicerie', regle: 'arome' },
  'ble-cuit': { nom: 'Blé cuit en bocal', rayon: 'epicerie', achat: 'Blé cuit en bocal (grano cotto)', allergenes: ['gluten'], synonymes: ['blé cuit', 'grano cotto'] },
  'biscuits-cuillere': { nom: 'Biscuits à la cuillère', rayon: 'epicerie', allergenes: ['gluten', 'oeufs'], allergenesPossibles: ['lait'], synonymes: ['boudoirs'] },
  'poires-sirop': { nom: 'Poires au sirop', rayon: 'epicerie', achat: 'Poires au sirop (grande boîte de 820 à 850 g)' },
  'sirop-poires': { nom: 'Sirop des poires', rayon: 'epicerie', placard: {}, achat: false }, // vient de la boîte de poires
  'sirop-fraise': { nom: 'Sirop de fraise ou coulis', rayon: 'epicerie', synonymes: ['sirop de fraise', 'coulis de fraises'] },
  miel: { nom: 'Miel', rayon: 'epicerie' },
  fecule: { nom: 'Maïzena (fécule de maïs)', rayon: 'epicerie', synonymes: ['maïzena', 'fécule de maïs'] },
  'fecule-pomme-de-terre': { nom: 'Fécule de pomme de terre', rayon: 'epicerie' },
  cannelle: { nom: 'Cannelle', rayon: 'epicerie', regle: 'arome' },
  'graines-anis': { nom: 'Graines d\'anis', rayon: 'epicerie', regle: 'arome', synonymes: ['anis vert'] },
  'baton-cannelle': { nom: 'Bâton de cannelle', rayon: 'epicerie' },
  'confiture-abricot': { nom: 'Confiture d\'abricots', rayon: 'epicerie', synonymes: ['confiture', 'confiture de cerises', 'confiture de fruits rouges'] },
  'huile-neutre': { nom: 'Huile neutre', rayon: 'epicerie' },
  'huile-friture': { nom: 'Huile de friture', rayon: 'epicerie', regle: 'fixe' }, // un bain sert à plusieurs fournées
  'levure-chimique': { nom: 'Levure chimique', rayon: 'aides', regle: 'levure', allergenesPossibles: ['gluten'] },
  bicarbonate: { nom: 'Bicarbonate de soude alimentaire', rayon: 'aides', regle: 'levure', synonymes: ['bicarbonate', 'bicarbonate de soude'] },
  'levure-boulangere': { nom: 'Levure boulangère', rayon: 'aides', regle: 'levure', achat: 'Levure boulangère fraîche', synonymes: ['levure de boulanger', 'levure fraîche'] },
  'praline-noisette': { nom: 'Pâte de praliné noisette', rayon: 'aides', allergenes: ['fruits-a-coque'], allergenesPossibles: ['lait', 'soja'], synonymes: ['praliné', 'pâte de praliné'] },
  gelatine: { nom: 'Gélatine', rayon: 'aides', regle: 'gelatine' },
  vanille: { nom: 'Vanille', rayon: 'aides', regle: 'arome', achat: 'Vanille (gousse ou extrait)', synonymes: ['gousse de vanille', 'extrait de vanille'] },
  'sucre-vanille': { nom: 'Sucre vanillé', rayon: 'aides', regle: 'arome' },
  'pate-amande': { nom: 'Pâte d\'amande', rayon: 'aides', allergenes: ['fruits-a-coque'] },
  'fleur-oranger': { nom: 'Eau de fleur d\'oranger', rayon: 'aides', regle: 'arome', synonymes: ['fleur d\'oranger'] },
  'perles-sucre': { nom: 'Perles de sucre colorées', rayon: 'aides', allergenesPossibles: ['lait', 'soja'], synonymes: ['vermicelles colorés'] },
  'amande-amere': { nom: 'Arôme d\'amande amère', rayon: 'aides', regle: 'arome' },

  'poudre-amandes': { ...COQUE, nom: 'Poudre d\'amandes', synonymes: ['amandes en poudre'] },
  amandes: { ...COQUE, nom: 'Amandes' },
  'amandes-effilees': { ...COQUE, nom: 'Amandes effilées' },
  'pralines-roses': { ...COQUE, nom: 'Pralines roses' },
  pistaches: { ...COQUE, nom: 'Pistaches' },
  'orange-confite': { nom: 'Écorces d\'orange confites', rayon: 'fruits-secs', allergenesPossibles: ['sulfites'], synonymes: ['orange confite'] },
  noisettes: { ...COQUE, nom: 'Noisettes' },
  noix: { ...COQUE, nom: 'Noix' },
  'raisins-secs': { nom: 'Raisins secs', rayon: 'fruits-secs', allergenesPossibles: ['sulfites'], synonymes: ['raisins sultanines'] },
  pignons: { nom: 'Pignons de pin', rayon: 'fruits-secs' }, // hors de la liste réglementaire des fruits à coque

  pommes: { ...FRUIT, nom: 'Pommes' },
  poires: { ...FRUIT, nom: 'Poires' },
  citrons: { ...FRUIT, nom: 'Citrons' },
  'citrons-verts': { ...FRUIT, nom: 'Citrons verts', synonymes: ['lime'] },
  oranges: { ...FRUIT, nom: 'Oranges' },
  bananes: { ...FRUIT, nom: 'Bananes' },
  fraises: { ...FRUIT, nom: 'Fraises' },
  framboises: { ...FRUIT, nom: 'Framboises' },
  'fruits-rouges': { ...FRUIT, nom: 'Fruits rouges', achat: 'Fruits rouges, frais ou surgelés', synonymes: ['coulis de fruits rouges'] },
  menthe: { ...FRUIT, nom: 'Menthe fraîche', synonymes: ['menthe'] },
  cerises: { ...FRUIT, nom: 'Cerises' },
  abricots: { ...FRUIT, nom: 'Abricots' },

  rhum: { nom: 'Rhum', rayon: 'boissons', regle: 'arome' },
  kirsch: { nom: 'Kirsch', rayon: 'boissons', regle: 'arome' },
  'grand-marnier': { nom: 'Grand Marnier', rayon: 'boissons', regle: 'arome', synonymes: ['liqueur d\'orange'] },
  'alcool-poire': { nom: 'Alcool de poire', rayon: 'boissons', regle: 'arome', synonymes: ['eau-de-vie de poire'] },
  'vin-blanc': { nom: 'Vin blanc', rayon: 'boissons', allergenes: ['sulfites'] },
  'liqueur-anis': { nom: 'Liqueur d\'anis', rayon: 'boissons', synonymes: ['anisette'] },
  sambuca: { nom: 'Sambuca', rayon: 'boissons' },
  marsala: { nom: 'Marsala', rayon: 'boissons', allergenes: ['sulfites'] },
  'glace-vanille': { nom: 'Glace à la vanille', rayon: 'surgeles', allergenes: ['lait'], allergenesPossibles: ['oeufs', 'soja', 'fruits-a-coque'] },
  feve: { nom: 'Fève', rayon: 'divers' },
}
