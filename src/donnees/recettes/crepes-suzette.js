import { sel } from './commun.js'

export default {
  id: 'crepes-suzette', nom: 'Crêpes Suzette', statut: 'validee',
  categories: ['patisserie-francaise'], etiquettes: ['Chandeleur', 'orange', 'flambage facultatif', 'hiver'], difficulte: 'moyenne',
  temps: { preparation: 20, cuisson: 35, repos: 60 }, // cuisson : 12 crêpes de 2 min, puis le sirop et le flambage
  portions: 4, rendement: { nom: 'personne', pluriel: 'personnes', pas: 1, max: 24, texte: '4 personnes, environ 12 crêpes' },
  ustensiles: ['Saladier', 'Fouet', 'Torchon', 'Poêle à crêpes', 'Louche', 'Râpe fine', 'Petite casserole', 'Longue allumette, pour flamber'],
  ingredients: [
    { id: 'farine', produit: 'farine', nom: 'Farine', groupe: 'Pâte à crêpes', quantite: 125, unite: 'g' },
    { id: 'oeufs', produit: 'oeufs', groupe: 'Pâte à crêpes', quantite: 2, unite: 'piece' },
    { id: 'sucre', produit: 'sucre', groupe: 'Pâte à crêpes', quantite: 1, unite: 'cac' },
    { ...sel, groupe: 'Pâte à crêpes' },
    { id: 'lait', produit: 'lait', groupe: 'Pâte à crêpes', quantite: 250, unite: 'ml' },
    { id: 'beurre', produit: 'beurre', nom: 'Beurre', groupe: 'Pâte à crêpes', quantite: 25, unite: 'g', preparation: 'fondu' },
    { id: 'beurre-poele', pourMoule: true, produit: 'beurre', nom: 'Beurre', groupe: 'Pâte à crêpes', quantite: null, mesure: 'un peu', preparation: 'pour la poêle' },
    { id: 'orange', produit: 'oranges', nom: 'Orange non traitée', groupe: 'Sirop à l\'orange', quantite: 1, unite: 'piece', preparation: 'le zeste et le jus' },
    { id: 'beurre-sirop', produit: 'beurre', nom: 'Beurre', groupe: 'Sirop à l\'orange', quantite: 125, unite: 'g' },
    { id: 'sucre-sirop', produit: 'sucre', groupe: 'Sirop à l\'orange', quantite: 75, unite: 'g' },
    { id: 'grand-marnier', produit: 'grand-marnier', groupe: 'Flambage', quantite: 4, unite: 'cas', facultatif: true },
  ],
  etapes: [
    {
      titre: 'Faire la pâte', phase: 'preparation', ingredients: ['farine', 'oeufs', 'sucre', 'sel', 'lait', 'beurre'],
      texte: 'Tamiser la farine dans un saladier. Ajouter au centre les œufs, le sucre et le sel. Verser le lait peu à peu en remuant, puis le beurre fondu.',
      signe: 'la pâte est lisse, sans grumeaux.',
    },
    {
      titre: 'Laisser reposer', phase: 'repos', ingredients: [], durees: [{ minutes: 60 }],
      texte: 'Couvrir d\'un torchon et laisser à température ambiante.',
    },
    {
      titre: 'Cuire les crêpes', phase: 'cuisson', ingredients: ['beurre-poele'], durees: [{ nom: 'Par crêpe, les deux faces', minutes: 2 }],
      texte: 'Beurrer légèrement la poêle bien chaude. Y verser une louche de pâte en couche fine, et retourner la crêpe à mi-cuisson. Recommencer jusqu\'à la fin de la pâte.',
      signe: 'les crêpes sont fines, souples et blondes.',
    },
    {
      titre: 'Faire le sirop à l\'orange', phase: 'cuisson', ingredients: ['orange', 'beurre-sirop', 'sucre-sirop'],
      texte: 'Râper le zeste dans une petite casserole et y fondre le beurre. Quand il commence à colorer, verser le sucre en pluie, puis le jus de l\'orange. Remuer.',
      signe: 'le beurre sent la noisette et le sucre est fondu.',
    },
    {
      titre: 'Flamber, si on le souhaite', phase: 'cuisson', ingredients: ['grand-marnier'],
      texte: 'Flambage facultatif : sans lui, passer cette étape. Plier les crêpes dans un plat résistant à la chaleur. Hotte éteinte, loin de tout ce qui brûle, porter le Grand Marnier à ébullition et le verser sur les crêpes. L\'enflammer avec une longue allumette, et laisser la flamme s\'éteindre seule.',
    },
    {
      titre: 'Servir', phase: 'preparation', ingredients: [],
      texte: 'Répartir les crêpes pliées dans les assiettes et les arroser de sirop chaud. Servir aussitôt.',
    },
  ],
  vigilance: [
    'Flambage : éteindre la hotte, éloigner les enfants, ne jamais verser l\'alcool depuis la bouteille près d\'une flamme, et garder un couvercle à portée.',
    'Erreur fréquente : flamber des crêpes ou un alcool froids. La flamme ne prend pas.',
    'Erreur fréquente : laisser brûler le beurre. Verser le sucre dès qu\'il blondit.',
  ],
  substitutions: [
    { ingredient: 'grand-marnier', par: 'rien : servir sans flamber', limites: 'Le dessert est alors sans alcool, avec un goût d\'orange plus doux.', allergenes: [] },
  ],
  conservation: { refrigerateur: 'Crêpes Suzette : à servir aussitôt, elles ne se gardent pas.' },
  notes: [
    'La recette d\'origine flambe les crêpes. Le Grand Marnier est noté facultatif ici pour permettre de s\'en passer.',
    'Meilleur du Chef part d\'un caramel : pour 6 crêpes, 2 oranges, 2 citrons, 50 g de sucre, 125 g de beurre et 15 cl de Grand Marnier.',
  ],
  sources: [
    { titre: 'Crêpes Suzette flambées au Grand Marnier', auteur: 'Guide Hachette des Vins, recette d\'Eva Harlé', url: 'https://www.hachette-vins.com/cuisine-vins/860/crepes-suzette-flambees-au-grand-marnier/' },
    { titre: 'Crêpe Suzette', auteur: 'Meilleur du Chef', url: 'https://www.meilleurduchef.com/fr/recette/crepe-suzette.html' },
    { titre: 'Crêpes Suzette (flambage, hotte éteinte)', auteur: 'Zwilling', url: 'https://www.zwilling.com/be-fr/culinary-world-recipes/crepes-suzette.html' },
  ],
}
