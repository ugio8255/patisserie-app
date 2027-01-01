import { gousse, sel } from './commun.js'

export default {
  id: 'creme-patissiere', nom: 'Crème pâtissière à la vanille', statut: 'validee',
  categories: ['cremes-mousses'], etiquettes: ['base', 'choux', 'tartes'], difficulte: 'moyenne',
  temps: { preparation: 10, cuisson: 5, repos: 10, plus: ['refroidissement'] },
  portions: 550, rendement: { nom: 'g de crème', pluriel: 'g de crème', pas: 50, max: 3300, texte: 'environ 550 g de crème' },
  ustensiles: ['Casserole', 'Saladier', 'Fouet', 'Tamis', 'Film alimentaire'],
  ingredients: [
    { id: 'lait', produit: 'lait', nom: 'Lait entier', quantite: 500, unite: 'ml' },
    { id: 'jaunes', produit: 'jaunes', quantite: 4, unite: 'piece' },
    { id: 'sucre', produit: 'sucre', quantite: 100, unite: 'g' },
    { id: 'maizena', produit: 'fecule', nom: 'Maïzena', quantite: 40, unite: 'g' },
    gousse,
    { id: 'beurre', produit: 'beurre', nom: 'Beurre doux', quantite: 20, unite: 'g', facultatif: true },
    sel,
  ],
  etapes: [
    {
      titre: 'Infuser la vanille', phase: 'repos', ingredients: ['lait', 'vanille', 'sel'], durees: [{ minutes: 10 }],
      texte: 'Chauffer le lait avec la vanille et le sel jusqu\'aux premiers frémissements. Couper le feu et laisser le parfum se diffuser, puis retirer la gousse.',
    },
    {
      titre: 'Fouetter les jaunes et le sucre', phase: 'preparation', ingredients: ['jaunes', 'sucre', 'maizena'], durees: [{ minutes: [1, 2] }],
      texte: 'Battre les jaunes avec le sucre. Tamiser ensuite la maïzena dessus et mélanger pour effacer les grumeaux.',
    },
    {
      titre: 'Tempérer', phase: 'preparation', ingredients: [],
      texte: 'Verser un tiers du lait chaud sur les jaunes sans cesser de fouetter. Ajouter le reste en filet, puis remettre le tout dans la casserole.',
    },
    {
      titre: 'Cuire la crème', phase: 'cuisson', ingredients: [], durees: [{ nom: 'Après les premiers bouillons', minutes: 1 }],
      texte: 'Chauffer à feu moyen en fouettant sans pause, fond et angles compris. Lancer le minuteur aux premiers bouillons : ce temps en plus cuit l\'amidon.',
      signe: 'la crème est épaisse et lisse.',
    },
    {
      titre: 'Finir et refroidir', phase: 'preparation', ingredients: ['beurre'],
      texte: 'Hors du feu, incorporer le beurre si vous en mettez. Poser un film directement sur la crème, la refroidir vite, puis la ranger au réfrigérateur.',
    },
  ],
  vigilance: [
    'Le fouet doit racler le fond et les angles de la casserole : c\'est là que la crème accroche.',
    'Pour 500 ml de lait, 40 g de maïzena donnent une crème ferme, pour choux et tartes. Aller à 45 g si elle doit tenir longtemps en poche.',
  ],
  conservation: { refrigerateur: '48 h au plus, filmée au contact.' },
  sources: [
    { titre: 'Crème pâtissière, recette inratable', auteur: 'Camille Pâtisserie', url: 'https://www.camille-patisserie.com/fr/creme-patissiere-recette-inratable/' },
    { titre: 'Crème pâtissière maison', auteur: 'St-Marcellin', url: 'https://st-marcellin.fr/creme-patissiere-maison-la-methode-pour-une-texture-onctueuse' },
  ],
}
