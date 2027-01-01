import { sel } from './commun.js'

export default {
  id: 'mousse-au-citron', nom: 'Mousse au citron', statut: 'validee',
  categories: ['cremes-mousses'], etiquettes: ['verrines', 'dessert sans four'], difficulte: 'moyenne',
  temps: { preparation: 25, cuisson: 10, repos: 180, plus: ['tiédissement'] },
  portions: 4, rendement: { nom: 'verrine', pluriel: 'verrines', pas: 1, max: 50, texte: '4 verrines' },
  ustensiles: ['4 verrines', 'Râpe fine', 'Casserole', 'Fouet', 'Batteur électrique', 'Maryse', 'Bol d\'eau froide'],
  ingredients: [
    { id: 'citrons', produit: 'citrons', quantite: 3, unite: 'piece', preparation: 'le jus et le zeste fin' },
    { id: 'oeufs', produit: 'oeufs', quantite: 3, unite: 'piece', preparation: 'blancs et jaunes séparés' },
    { id: 'sucre', produit: 'sucre', quantite: 100, unite: 'g' },
    { id: 'beurre', produit: 'beurre', nom: 'Beurre doux', quantite: 50, unite: 'g' },
    { id: 'gelatine', produit: 'gelatine', nom: 'Gélatine en feuilles de 2 g', quantite: 2, unite: 'feuille', poidsUnite: 2 },
    sel,
  ],
  etapes: [
    {
      titre: 'Tremper la gélatine', phase: 'preparation', ingredients: ['gelatine'], durees: [{ minutes: 10 }],
      texte: 'Plonger les feuilles dans un bol d\'eau froide.',
    },
    {
      titre: 'Cuire la crème au citron', phase: 'cuisson', ingredients: ['citrons', { id: 'oeufs', mention: 'les jaunes' }, 'sucre', 'beurre'],
      texte: 'Réunir dans une casserole le jus et le zeste des citrons, les jaunes, le sucre et le beurre. Chauffer en remuant, sans laisser bouillir.',
      signe: 'la crème a légèrement épaissi.',
    },
    {
      titre: 'Ajouter la gélatine et tiédir', phase: 'repos', ingredients: [{ id: 'gelatine', mention: 'trempée et essorée' }],
      texte: 'Hors du feu, mélanger la gélatine essorée à la crème. Laisser revenir à température ambiante.',
    },
    {
      titre: 'Monter les blancs', phase: 'preparation', ingredients: [{ id: 'oeufs', mention: 'les blancs' }, 'sel'],
      texte: 'Battre les blancs en neige avec le sel.',
      signe: 'la neige est ferme.',
    },
    {
      titre: 'Incorporer les blancs', phase: 'preparation', ingredients: [],
      texte: 'Vérifier que la crème n\'est plus chaude. Y mêler les blancs à la maryse, en soulevant la masse, puis remplir les verrines.',
    },
    {
      titre: 'Prendre au froid', phase: 'repos', ingredients: [], durees: [{ nom: 'Au moins', minutes: 180 }],
      texte: 'Mettre les verrines au réfrigérateur.',
    },
  ],
  vigilance: [
    'La crème au citron doit être tiède, jamais chaude, quand elle reçoit les blancs : sinon ils retombent.',
    'Les blancs restent crus : la mousse se garde peu de temps.',
  ],
  conservation: { refrigerateur: '24 h au plus.' },
  sources: [
    { titre: 'Mousse au citron légère et onctueuse', auteur: 'Graine de Gâteau', url: 'https://www.grainedegateau.com/recette-de-mousse-au-citron-legere-et-onctueuse' },
    { titre: 'Mousse au citron légère et sans gélatine', auteur: 'Table Savoureuse', url: 'https://tablesavoureuse.com/mousse-au-citron-legere-et-sans-gelatine/' },
  ],
}
