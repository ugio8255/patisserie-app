import { gousse, sel } from './commun.js'

export default {
  id: 'ile-flottante', nom: 'Île flottante', statut: 'validee',
  categories: ['cremes-mousses'], etiquettes: ['œufs à la neige', 'crème anglaise', 'dessert'], difficulte: 'moyenne',
  temps: { preparation: 20, cuisson: 10, repos: 120 },
  portions: 4, rendement: { nom: 'personne', pluriel: 'personnes', pas: 1, max: 50, texte: '4 personnes' },
  ustensiles: ['2 casseroles', 'Saladier', 'Batteur électrique', 'Cuillère en bois', 'Écumoire', 'Linge propre', 'Thermomètre, si vous en avez un'],
  ingredients: [
    { id: 'lait', produit: 'lait', nom: 'Lait entier', groupe: 'Crème anglaise', quantite: 500, unite: 'ml' },
    { id: 'jaunes', produit: 'jaunes', groupe: 'Crème anglaise', quantite: 4, unite: 'piece' },
    { id: 'sucre-creme', produit: 'sucre', groupe: 'Crème anglaise', quantite: 80, unite: 'g' },
    { ...gousse, groupe: 'Crème anglaise' },
    { id: 'blancs', produit: 'blancs', groupe: 'Blancs', quantite: 4, unite: 'piece' },
    { id: 'sucre-blancs', produit: 'sucre', groupe: 'Blancs', quantite: 60, unite: 'g' },
    { ...sel, groupe: 'Blancs' },
    { id: 'sucre-caramel', produit: 'sucre', groupe: 'Caramel', quantite: 60, unite: 'g', facultatif: true },
    { id: 'eau', produit: 'eau', groupe: 'Caramel', quantite: 2, unite: 'cas', facultatif: true },
  ],
  etapes: [
    {
      titre: 'Infuser la vanille', phase: 'preparation', ingredients: ['lait', 'vanille'],
      texte: 'Chauffer le lait avec la vanille et la laisser infuser. Retirer la gousse.',
    },
    {
      titre: 'Mélanger la crème anglaise', phase: 'preparation', ingredients: ['jaunes', 'sucre-creme'],
      texte: 'Fouetter les jaunes avec le sucre, puis verser le lait chaud en filet.',
    },
    {
      titre: 'Cuire la crème anglaise', phase: 'cuisson', ingredients: [], temperature: { valeur: [82, 84], lieu: 'Crème, environ' },
      texte: 'Remettre en casserole à feu doux et remuer sans arrêt, sans laisser bouillir. La verser aussitôt dans un récipient froid.',
      signe: 'la crème nappe la cuillère.',
    },
    {
      titre: 'Refroidir la crème anglaise', phase: 'repos', ingredients: [], durees: [{ minutes: 120 }],
      texte: 'Mettre la crème au réfrigérateur. Elle doit être bien froide au moment de dresser.',
    },
    {
      titre: 'Monter les blancs', phase: 'preparation', ingredients: ['blancs', 'sel', 'sucre-blancs'],
      texte: 'Monter les blancs avec le sel, puis les serrer avec le sucre.',
      signe: 'les pics sont fermes et brillants.',
    },
    {
      titre: 'Pocher les blancs', phase: 'cuisson', ingredients: [], durees: [{ nom: 'Première face', minutes: 1 }, { nom: 'Seconde face', minutes: 1 }],
      texte: 'Former des quenelles et les déposer dans du lait ou de l\'eau qui frémit à peine. Les retourner à mi-cuisson, puis les égoutter sur un linge propre.',
    },
    {
      titre: 'Dresser', phase: 'preparation', ingredients: ['sucre-caramel', 'eau'],
      texte: 'Poser les blancs sur la crème anglaise froide. Pour le caramel, si vous en faites, cuire le sucre et l\'eau jusqu\'à une couleur ambrée, puis en napper les blancs.',
    },
  ],
  vigilance: ['La crème anglaise ne doit jamais bouillir : elle trancherait.', 'Pocher les blancs à frémissement, pas à gros bouillons.'],
  conservation: { refrigerateur: 'Crème anglaise : 48 h. Blancs pochés : le jour même.' },
  notes: [
    'Le lait de la liste sert à la crème anglaise. Pour pocher dans du lait, en prévoir en plus ; l\'eau convient aussi.',
    'Les durées de pochage valent pour une tournée de quenelles. Relancer les minuteurs à chaque tournée.',
  ],
  sources: [
    { titre: 'Île flottante maison', auteur: 'L\'Ustensile', url: 'https://lustensile.fr/recette/recette-ile-flottante-ile-flottante-maison-facile/' },
    { titre: 'Île flottante', auteur: 'Pâtisseries Maison', url: 'https://patisseries-maison.com/recette/ile-flottante/' },
  ],
}
