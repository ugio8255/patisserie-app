// Ce que les missions demandent, écrit à la main : ne pas déduire ces valeurs des fiches.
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
  {
    id: 'pate-a-choux', nom: 'Pâte à choux', categorie: 'Pâtes de base', tailles: [30, 15, 60], temps: '55 min à 1 h + refroidissement',
    quantites: {
      Eau: ['250 ml', '125 ml', '500 ml'], 'Beurre doux': ['100 g', '50 g', '200 g'], 'Farine T55': ['150 g', '75 g', '300 g'],
      'Œufs entiers': ['4 à 5', '2 à 3', '8 à 10'], 'Sel fin': ['5 g', '2,5 g', '8,7 g'], Sucre: ['10 g', '5 g', '20 g'],
    },
    etapes: [[], [], ['01:00'], [], [], ['25:00', '20:00'], []], facultatifs: ['Sucre'],
    courses: ['Beurre doux 100 g', 'Œufs 5', 'Farine de blé T45 ou T55 150 g', 'Sel 5 g', 'Sucre facultatif 10 g'],
    textes: [/environ 30 petits choux ou 12 éclairs/, /Four : 180 °C/, /1 jour, au sec/, /jamais fixe/],
    sources: ['https://connaissance.org/gastronomie/pate-a-choux/', 'https://www.scrapcooking.fr/fr/blog/recette-pate-a-choux-et-eclairs-faciles-n433'],
  },
  {
    id: 'choux-a-la-creme', nom: 'Choux à la crème', categorie: 'Choux et éclairs', tailles: [20, 10, 40], temps: '1 h 35 à 1 h 40 + refroidissement',
    quantites: {
      Eau: ['250 ml', '125 ml', '500 ml'], 'Beurre doux': ['100 g', '50 g', '200 g'], 'Farine T55': ['150 g', '75 g', '300 g'],
      'Œufs entiers': ['4 à 5', '2 à 3', '8 à 10'], 'Sel fin': ['5 g', '2,5 g', '8,7 g'], Sucre: ['10 g', '5 g', '20 g'],
      'Lait entier': ['500 ml', '250 ml', '1 l'], 'Jaunes d\'œufs': ['4', '2', '8'], 'Sucre (crème)': ['100 g', '50 g', '200 g'], Maïzena: ['40 g', '20 g', '80 g'],
      'Gousse de vanille': ['1 gousse', '½ gousse', '2 gousses'], 'Beurre doux (crème)': ['20 g', '10 g', '40 g'], 'Sel fin (crème)': ['1 pincée', '1 pincée', '2 pincées'],
      'Sucre glace': ['un peu', 'un peu', 'un peu'],
    },
    etapes: [[], [], ['01:00'], [], [], ['25:00', '20:00'], [], ['10:00'], ['01:00'], [], ['01:00'], [], [], [], []], facultatifs: ['Sucre', 'Beurre doux'],
    ou: /ou extrait de vanille, 1 c\. à café/,
    courses: ['Beurre doux 120 g', 'Lait entier 500 ml', 'Œufs pour 4 jaunes 9', 'Farine de blé T45 ou T55 150 g', 'Maïzena (fécule de maïs) 40 g', 'Sel 5 g + 1 pincée', 'Sucre 110 g', 'Sucre glace un peu', 'Vanille (gousse ou extrait) 1 gousse'],
    textes: [/environ 20 choux garnis/, /48 h au plus/, /Choux garnis : le jour même/, /Voir la recette : Pâte à choux/, /Voir la recette : Crème pâtissière/],
    sources: ['https://mrrecette.com/recipes/choux-creme-maison-facile/print', 'https://connaissance.org/gastronomie/pate-a-choux/'],
  },
  {
    id: 'quatre-quarts', nom: 'Quatre-quarts', categorie: 'Gâteaux', tailles: [8, 4, 16], temps: '1 h 20 à 1 h 30 + refroidissement',
    quantites: {
      'Farine T45 ou T55': ['250 g', '125 g', '500 g'], 'Beurre doux ou demi-sel': ['250 g', '125 g', '500 g'], Sucre: ['250 g', '125 g', '500 g'],
      'Œufs entiers': ['4', '2', '8'], 'Levure chimique': ['8 g', '4 g', '15 g'], 'Sel fin': ['1 pincée', '1 pincée', '2 pincées'], Vanille: ['selon le goût', 'selon le goût', 'selon le goût'],
      Beurre: ['un peu', 'un peu', 'un peu'], Farine: ['un peu', 'un peu', 'un peu'],
    },
    etapes: [[], [], [], [], ['50:00'], ['10:00']], facultatifs: ['Vanille'],
    courses: ['Beurre doux 250 g + un peu', 'Œufs 4', 'Farine de blé T45 ou T55 250 g + un peu', 'Sel 1 pincée', 'Sucre 250 g', 'Levure chimique 8 g', 'Vanille (gousse ou extrait) facultatif selon le goût'],
    textes: [/Four, à préchauffer : 160 à 170 °C/, /Four : 160 °C/, /4 à 5 jours, bien emballé/, /même poids/],
    sources: ['https://cuisine-de-chef.fr/quatre-quarts/', 'https://mapatisserie.fr/recette/classiques-faciles/recette-quatre-quarts/'],
  },
  {
    id: 'fondant-chocolat', nom: 'Fondant au chocolat', categorie: 'Chocolat', tailles: [6, 2, 12], temps: '45 min',
    quantites: {
      'Chocolat noir pâtissier': ['200 g', '67 g', '400 g'], 'Beurre doux': ['150 g', '50 g', '300 g'], Sucre: ['100 g', '33 g', '200 g'],
      'Œufs entiers': ['3', '1', '6'], Farine: ['50 g', '17 g', '100 g'], 'Sel fin': ['1 pincée', '1 pincée', '2 pincées'],
      Beurre: ['un peu', 'un peu', 'un peu'], 'Farine (moule)': ['un peu', 'un peu', 'un peu'],
    },
    etapes: [[], [], ['01:00'], [], [], ['20:00'], ['10:00']], facultatifs: [],
    courses: ['Beurre doux 150 g + un peu', 'Œufs 3', 'Farine de blé T45 ou T55 50 g + un peu', 'Sel 1 pincée', 'Sucre 100 g', 'Chocolat noir 200 g'],
    textes: [/Four : 180 °C/, /60 à 70 % de cacao/, /Le sucre varie de 100 à 150 g selon les sources ; 100 g est la valeur retenue ici, pour un chocolat à 64-70 %\./, /3 jours, emballé/],
    sources: ['https://labaiedesgourmandises.fr/fondant-au-chocolat', 'https://gateaux-chocolat.fr/recette/recette-fondant-au-chocolat-facile/'],
  },
  {
    id: 'madeleines', nom: 'Madeleines', categorie: 'Biscuits et petits fours', tailles: [12, 4, 24], temps: '1 h 30 à 1 h 32',
    quantites: {
      Farine: ['150 g', '50 g', '300 g'], Sucre: ['130 g', '43 g', '260 g'], 'Œufs entiers': ['3', '1', '6'], 'Beurre doux': ['125 g', '42 g', '250 g'],
      'Levure chimique': ['5 g', '1,7 g', '9,5 g'], Lait: ['2 c. à soupe', '½ c. à soupe', '4 c. à soupe'], 'Zeste de citron': ['selon le goût', 'selon le goût', 'selon le goût'],
      'Sel fin': ['1 pincée', '1 pincée', '2 pincées'], Beurre: ['un peu', 'un peu', 'un peu'],
    },
    etapes: [[], [], [], ['1:00:00'], [], ['10:00'], []], facultatifs: ['Zeste de citron'],
    courses: ['Citrons facultatif selon le goût', 'Beurre doux 125 g + un peu', 'Lait entier 2 c. à soupe', 'Œufs 3', 'Farine de blé T45 ou T55 150 g', 'Sel 1 pincée', 'Sucre 130 g', 'Levure chimique 5 g'],
    textes: [/Four : 200 °C/, /Meilleures le jour même ; 2 jours en boîte hermétique/, /environ 24 madeleines/],
    sources: ['https://cuginis.fr/madeleines-faciles-bosse-repos-froid-cuisson-deux-temps/', 'https://cuisine-de-chef.fr/madeleines/'],
  },
  {
    id: 'panna-cotta', nom: 'Panna cotta à la vanille', categorie: 'Pâtisserie italienne', tailles: [6, 3, 12], temps: '4 h 25 + tiédissement',
    quantites: {
      'Crème liquide entière': ['500 ml', '250 ml', '1 l'], 'Lait entier': ['100 ml', '50 ml', '200 ml'], Sucre: ['70 g', '35 g', '140 g'],
      'Gélatine en feuilles de 2 g': ['3 feuilles', '1 ½ feuille', '6 feuilles'], 'Gousse de vanille': ['1 gousse', '½ gousse', '2 gousses'],
    },
    etapes: [['10:00'], [], [], [], ['4:00:00']], facultatifs: [], ou: /soit 6 g · ou pour démouler sur assiette, 4 feuilles \(8 g\)/,
    courses: ['Crème liquide entière 500 ml', 'Lait entier 100 ml', 'Sucre 70 g', 'Gélatine 3 feuilles', 'Vanille (gousse ou extrait) 1 gousse'],
    textes: [/30 % de matière grasse au moins/, /ou extrait de vanille, 1 c\. à café/, /Le sucre varie de 60 à 80 g selon les sources ; 70 g est la valeur retenue ici\./, /3 jours, couverte/],
    sources: ['https://jaime-patisser.com/blogs/recette-patisserie/panna-cotta-recette/', 'https://www.stephfeedugateau.fr/panna-cotta-vanille-sauce-fruits-rouges/'],
  },
]
/** Lait + œufs : recettes et manquants, dans l'ordre affiché. */
export const LAIT_ET_OEUFS = [
  ['Génoise nature', []], // beurre facultatif ou pour le moule : signalé à part
  ['Île flottante', ['Vanille']],
  ['Pâte à choux', ['Beurre']],
  ['Pâte sablée', ['Beurre']],
  ['Crème pâtissière à la vanille', ['Maïzena (fécule de maïs)', 'Vanille']],
  ['Madeleines', ['Beurre', 'Levure chimique']],
  ['Fondant au chocolat', ['Chocolat noir', 'Beurre']],
  ['Quatre-quarts', ['Beurre', 'Levure chimique']],
  ['Flan pâtissier à la vanille', ['Beurre', 'Maïzena (fécule de maïs)', 'Vanille']],
  ['Panna cotta à la vanille', ['Crème liquide entière', 'Gélatine', 'Vanille']],
] // choux à la crème : quatre manquants, au-delà de la limite affichée
export const CHOCOLAT_SEUL = [['Fondant au chocolat', ['Beurre', 'Œufs entiers']]]
export const CREME_SEULE = [['Crème chantilly', ['Sucre glace']], ['Panna cotta à la vanille', ['Lait', 'Gélatine', 'Vanille']]]
