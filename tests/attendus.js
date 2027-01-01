// Ce que la mission du lot 1 demande, écrit à la main : ne pas déduire ces valeurs des fiches.
// temps : préparation + cuisson + repos, puis ce qui n'est pas chiffré. quantites : [référence, petite quantité, grande quantité]. etapes : minuteurs attendus. 
export const ATTENDUS = [
  {
    id: 'creme-patissiere', nom: 'Crème pâtissière à la vanille', categorie: 'Crèmes et mousses', tailles: [550, 300, 1100], temps: '25 min + refroidissement',
    quantites: {
      'Lait entier': ['500 ml', '273 ml', '1 l'], 'Jaunes d\'œufs': ['4', '2', '8'], Sucre: ['100 g', '55 g', '200 g'], Maïzena: ['40 g', '22 g', '80 g'],
      'Gousse de vanille': ['1 gousse', '½ gousse', '2 gousses'], 'Beurre doux': ['20 g', '11 g', '40 g'], 'Sel fin': ['1 pincée', '1 pincée', '2 pincées'],
    },
    etapes: [['10:00'], ['01:00'], [], ['01:00'], []], facultatifs: ['Beurre doux'], ou: /ou extrait de vanille, 1 c\. à café/,
    courses: ['Beurre doux facultatif 20 g', 'Lait entier 500 ml', 'Œufs pour 4 jaunes 4', 'Maïzena (fécule de maïs) 40 g', 'Sel 1 pincée', 'Sucre 100 g', 'Vanille (gousse ou extrait) 1 gousse'],
    textes: [/48 h au plus, filmée au contact/, /45 g/],
    sources: ['https://www.camille-patisserie.com/fr/creme-patissiere-recette-inratable/', 'https://st-marcellin.fr/creme-patissiere-maison-la-methode-pour-une-texture-onctueuse'],
  },
  {
    id: 'pate-sablee', nom: 'Pâte sablée', categorie: 'Pâtes de base', tailles: [1, 2, 8], temps: '1 h 35 à 1 h 40',
    quantites: {
      'Farine T45 ou T55': ['250 g', '500 g', '2 kg'], 'Beurre doux': ['125 g', '250 g', '1 kg'], Sucre: ['100 g', '200 g', '800 g'],
      'Œuf entier': ['1', '2', '8'], 'Sel fin': ['1 pincée', '2 pincées', '6 pincées'], 'Eau froide': ['1 c. à soupe', '2 c. à soupe', '8 c. à soupe'],
    },
    etapes: [['02:00'], [], ['1:00:00'], [], ['20:00']], facultatifs: ['Eau froide'],
    courses: ['Beurre doux 125 g', 'Œufs 1', 'Farine de blé T45 ou T55 250 g', 'Sel 1 pincée', 'Sucre 100 g'],
    textes: [/Four : 170 °C/, /Pâte crue filmée : 2 jours/, /Fond cuit : 2 jours au sec/, /environ 30 sablés/],
    sources: ['https://boulangerie-poncet.fr/pate-sablee-reussie-proportions-methode-et-cuisson', 'https://cavelaregnere.com/blogs/recettes-de-cuisine/pate-sablee-recette'],
  },
  {
    id: 'genoise', nom: 'Génoise nature', categorie: 'Pâtes de base', tailles: [8, 2, 16], temps: '1 h 55 à 2 h',
    quantites: {
      'Œufs entiers': ['4', '1', '8'], Sucre: ['120 g', '30 g', '240 g'], 'Farine T45 ou T55': ['120 g', '30 g', '240 g'], 'Sel fin': ['1 pincée', '1 pincée', '2 pincées'],
      Beurre: ['50 g', '13 g', '100 g'], 'Beurre (moule)': ['un peu', 'un peu', 'un peu'], Farine: ['un peu', 'un peu', 'un peu'],
    },
    etapes: [[], ['08:00'], [], [], ['25:00', '20:00'], ['1:00:00']], facultatifs: ['Beurre'],
    courses: ['Beurre doux 50 g + un peu', 'Œufs 4', 'Farine de blé T45 ou T55 120 g + un peu', 'Sel 1 pincée', 'Sucre 120 g'],
    textes: [/Mélange, maximum : 45 °C/, /Four, chaleur statique : 180 °C/, /2 jours, filmée/, /6 à 8 parts/],
    sources: ['https://cuisinonsensemble.fr/genoise/', 'https://www.feteanniversaire.fr/blog/recette-de-la-veritable-genoise/'],
  },
  {
    id: 'flan-patissier', nom: 'Flan pâtissier à la vanille', categorie: 'Gâteaux', tailles: [8, 2, 16], temps: '2 h 50 à 3 h 10 + refroidissement + une nuit au réfrigérateur',
    quantites: {
      'Farine T45 ou T55': ['250 g', '63 g', '500 g'], 'Beurre doux': ['125 g', '31 g', '250 g'], Sucre: ['100 g', '25 g', '200 g'], 'Œuf entier': ['1', '1', '2'],
      'Sel fin': ['1 pincée', '1 pincée', '2 pincées'], 'Eau froide': ['1 c. à soupe', '½ c. à soupe', '2 c. à soupe'],
      'Lait entier': ['1 l', '250 ml', '2 l'], 'Œufs entiers': ['4', '1', '8'], 'Sucre (crème)': ['170 g', '43 g', '340 g'], Maïzena: ['100 g', '25 g', '200 g'],
      'Gousse de vanille': ['1 à 2 gousses', '½ gousse', '2 à 3 ½ gousses'], 'Sel fin (crème)': ['1 pincée', '1 pincée', '2 pincées'],
    },
    etapes: [['02:00'], [], ['1:00:00'], [], [], ['15:00'], [], [], ['00:30'], ['45:00'], []], facultatifs: ['Eau froide'],
    courses: ['Beurre doux 125 g', 'Lait entier 1 l', 'Œufs 5', 'Farine de blé T45 ou T55 250 g', 'Maïzena (fécule de maïs) 100 g', 'Sel 2 pincées', 'Sucre 270 g', 'Vanille (gousse ou extrait) 2 gousses'],
    textes: [/Four : 170 à 180 °C/, /Le sucre varie de 140 à 200 g selon les sources ; 170 g est la valeur boulangère retenue ici\./, /3 jours/],
    sources: ['https://lecomptoirdetoamasina.fr/fr/content/171-flan-patissier-a-la-vanille-recette-cremeuse-et-pesees-par-moule', 'https://harmonye.fr/nos-regions/ile-de-france/desserts-ile-de-france/flan-parisien-traditionnel'],
  },
  {
    id: 'creme-chantilly', nom: 'Crème chantilly', categorie: 'Crèmes et mousses', tailles: [500, 250, 1000], temps: '25 min',
    quantites: { 'Crème liquide entière': ['400 ml', '200 ml', '800 ml'], 'Sucre glace': ['40 g', '20 g', '80 g'], Vanille: ['selon le goût', 'selon le goût', 'selon le goût'], Mascarpone: ['50 g', '25 g', '100 g'] },
    etapes: [['15:00'], [], []], facultatifs: ['Vanille', 'Mascarpone'],
    courses: ['Crème liquide entière 400 ml', 'Mascarpone facultatif 50 g', 'Sucre glace 40 g', 'Vanille (gousse ou extrait) facultatif selon le goût'],
    textes: [/30 % de matière grasse au moins, bien froide/, /24 h au plus/],
    sources: ['https://cuisinonsensemble.fr/creme-chantilly/', 'https://www.meilleurduchef.com/fr/recette/creme-chantilly.html'],
  },
  {
    id: 'ile-flottante', nom: 'Île flottante', categorie: 'Crèmes et mousses', tailles: [4, 2, 8], temps: '2 h 30',
    quantites: {
      'Lait entier': ['500 ml', '250 ml', '1 l'], 'Jaunes d\'œufs': ['4', '2', '8'], Sucre: ['80 g', '40 g', '160 g'], 'Gousse de vanille': ['1 gousse', '½ gousse', '2 gousses'],
      'Blancs d\'œufs': ['4', '2', '8'], 'Sucre (blancs)': ['60 g', '30 g', '120 g'], 'Sel fin': ['1 pincée', '1 pincée', '2 pincées'],
      'Sucre (caramel)': ['60 g', '30 g', '120 g'], Eau: ['2 c. à soupe', '1 c. à soupe', '4 c. à soupe'],
    },
    etapes: [[], [], [], ['2:00:00'], [], ['01:00', '01:00'], []], facultatifs: ['Sucre', 'Eau'], ou: /ou extrait de vanille, 1 c\. à café/,
    courses: ['Lait entier 500 ml', 'Œufs pour 4 blancs et 4 jaunes 4', 'Sel 1 pincée', 'Sucre 200 g', 'Vanille (gousse ou extrait) 1 gousse'],
    textes: [/Crème, environ : 82 à 84 °C/, /Crème anglaise : 48 h\. Blancs pochés : le jour même/],
    sources: ['https://lustensile.fr/recette/recette-ile-flottante-ile-flottante-maison-facile/', 'https://patisseries-maison.com/recette/ile-flottante/'],
  },
]
/** Lait + œufs : recettes et manquants, dans l'ordre affiché. */
export const LAIT_ET_OEUFS = [
  ['Génoise nature', []], // beurre facultatif ou pour le moule : signalé à part
  ['Île flottante', ['Vanille']],
  ['Pâte sablée', ['Beurre']],
  ['Crème pâtissière à la vanille', ['Maïzena (fécule de maïs)', 'Vanille']],
  ['Flan pâtissier à la vanille', ['Beurre', 'Maïzena (fécule de maïs)', 'Vanille']],
]
