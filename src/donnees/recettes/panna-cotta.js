import { gousse } from './commun.js'

export default {
  id: 'panna-cotta', nom: 'Panna cotta à la vanille', statut: 'validee',
  categories: ['patisserie-italienne'], etiquettes: ['verrines', 'dessert sans four'], difficulte: 'facile',
  temps: { preparation: 15, cuisson: 10, repos: 240, plus: ['tiédissement'] },
  portions: 6, rendement: { nom: 'verrine', pluriel: 'verrines', pas: 1, max: 50, texte: '6 verrines' },
  ustensiles: ['6 verrines', 'Casserole', 'Bol d\'eau froide', 'Fouet ou spatule'],
  ingredients: [
    { id: 'creme', produit: 'creme-liquide', quantite: 500, unite: 'ml', preparation: '30 % de matière grasse au moins' },
    { id: 'lait', produit: 'lait', nom: 'Lait entier', quantite: 100, unite: 'ml' },
    { id: 'sucre', produit: 'sucre', quantite: 70, unite: 'g' },
    { id: 'gelatine', produit: 'gelatine', nom: 'Gélatine en feuilles de 2 g', quantite: 3, unite: 'feuille', poidsUnite: 2, ou: { nom: 'pour démouler sur assiette', quantite: 4, unite: 'feuille' } },
    gousse,
  ],
  etapes: [
    {
      titre: 'Tremper la gélatine', phase: 'preparation', ingredients: ['gelatine'], durees: [{ minutes: 10 }],
      texte: 'Plonger les feuilles dans un bol d\'eau bien froide.',
    },
    {
      titre: 'Chauffer la crème', phase: 'cuisson', ingredients: ['creme', 'lait', 'sucre', 'vanille'],
      texte: 'Fendre et gratter la gousse. Chauffer doucement la crème, le lait, le sucre et la vanille, et couper le feu dès les frémissements, avant l\'ébullition.',
    },
    {
      titre: 'Dissoudre la gélatine', phase: 'preparation', ingredients: [{ id: 'gelatine', mention: 'trempée et essorée' }],
      texte: 'Hors du feu, retirer la gousse. Essorer la gélatine, l\'ajouter et remuer.',
      signe: 'la gélatine a entièrement disparu.',
    },
    {
      titre: 'Verser en verrines', phase: 'preparation', ingredients: [],
      texte: 'Répartir la crème dans les verrines et la laisser tiédir.',
    },
    {
      titre: 'Prendre au froid', phase: 'repos', ingredients: [], durees: [{ nom: 'Au moins', minutes: 240 }],
      texte: 'Mettre les verrines au réfrigérateur. L\'idéal est de les y laisser toute une nuit.',
      signe: 'la crème est prise mais encore tremblotante.',
    },
  ],
  vigilance: [
    'La crème ne doit jamais bouillir.',
    'Pour la recette de référence : 6 g de gélatine donnent une prise souple, en verrine ; 8 g permettent de démouler.',
  ],
  conservation: { refrigerateur: '3 jours, couverte.' },
  notes: [
    'Le sucre varie de 60 à 80 g selon les sources ; 70 g est la valeur retenue ici.',
    'Un coulis ou un caramel peut l\'accompagner : il ne fait pas partie de la recette de base.',
  ],
  sources: [
    { titre: 'Panna cotta à la vanille', auteur: 'J\'aime pâtisser', url: 'https://jaime-patisser.com/blogs/recette-patisserie/panna-cotta-recette/' },
    { titre: 'Panna cotta vanille, sauce fruits rouges', auteur: 'Steph Fée du Gâteau', url: 'https://www.stephfeedugateau.fr/panna-cotta-vanille-sauce-fruits-rouges/' },
  ],
}
