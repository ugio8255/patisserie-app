import { etapesCreme } from './commun.js'

export default {
  id: 'eclair-au-chocolat', nom: 'Éclair au chocolat', statut: 'validee',
  categories: ['choux-eclairs'], etiquettes: ['éclairs', 'pâte à choux', 'crème pâtissière'], difficulte: 'moyenne',
  temps: { preparation: 60, cuisson: [30, 35], repos: 0, plus: ['refroidissement'] }, // pâte 30 + crème 10 + garnissage et glaçage 20
  portions: 12, rendement: { nom: 'éclair', pluriel: 'éclairs', pas: 1, max: 72, texte: 'environ 12 éclairs' },
  ustensiles: ['Matériel de la pâte à choux', 'Casserole', 'Fouet', 'Film alimentaire', 'Poche à douille', 'Grille'],
  inclut: { recette: 'pate-a-choux', etapes: 4 }, // jusqu'aux œufs : le pochage est propre aux éclairs
  ingredients: [
    { id: 'lait', produit: 'lait', nom: 'Lait entier', groupe: 'Crème pâtissière au chocolat', quantite: 500, unite: 'ml' },
    { id: 'jaunes', produit: 'jaunes', groupe: 'Crème pâtissière au chocolat', quantite: 4, unite: 'piece' },
    { id: 'sucre', produit: 'sucre', groupe: 'Crème pâtissière au chocolat', quantite: 100, unite: 'g' },
    { id: 'maizena', produit: 'fecule', nom: 'Maïzena', groupe: 'Crème pâtissière au chocolat', quantite: 40, unite: 'g' },
    { id: 'chocolat', produit: 'chocolat-noir', groupe: 'Crème pâtissière au chocolat', quantite: 100, unite: 'g', preparation: 'fondu' },
    { id: 'chocolat-glacage', produit: 'chocolat-noir', groupe: 'Glaçage', quantite: 100, unite: 'g' },
    { id: 'creme', produit: 'creme-liquide', nom: 'Crème liquide', groupe: 'Glaçage', quantite: 80, unite: 'ml' },
  ],
  etapes: [
    {
      titre: 'Pocher les éclairs', phase: 'preparation', ingredients: [], temperature: { valeur: 180, lieu: 'Four, à préchauffer' },
      texte: 'Allumer le four. Dresser à la poche des bâtonnets de 12 cm, tous de la même épaisseur, en les espaçant.',
    },
    {
      titre: 'Cuire les éclairs', phase: 'cuisson', ingredients: [], temperature: { valeur: 180, lieu: 'Four' },
      durees: [{ nom: 'Cuisson', minutes: [25, 30] }, { nom: 'Sans ouvrir le four, dès le début', minutes: 20, inclus: true }],
      texte: 'Enfourner et garder la porte fermée au début de la cuisson.',
      signe: 'les éclairs sont bien dorés et secs.',
    },
    {
      titre: 'Refroidir les éclairs', phase: 'repos', ingredients: [],
      texte: 'Les poser sur une grille jusqu\'à ce qu\'ils soient complètement froids.',
    },
    ...etapesCreme({
      lait: 'lait', jaunes: 'jaunes', sucre: 'sucre', fecule: 'maizena',
      finir: { titre: 'Crème : ajouter le chocolat et refroidir', ingredients: ['chocolat'], texte: 'Mélanger le chocolat fondu à la crème encore chaude. Poser un film directement dessus et laisser refroidir complètement.' },
    }),
    {
      titre: 'Garnir', phase: 'preparation', ingredients: [],
      texte: 'Fouetter la crème froide pour l\'assouplir. Percer deux petits trous sous chaque éclair et le remplir à la poche.',
      signe: 'l\'éclair est plein et lourd dans la main.',
    },
    {
      titre: 'Glacer', phase: 'preparation', ingredients: ['chocolat-glacage', 'creme'],
      texte: 'Faire fondre le chocolat avec la crème liquide. En couvrir le dessus des éclairs et lisser.',
    },
    {
      titre: 'Garder au frais', phase: 'repos', ingredients: [],
      texte: 'Laisser les éclairs au réfrigérateur jusqu\'au service. Les garnir le plus tard possible.',
    },
  ],
  vigilance: [
    'Un éclair réussi est bien plein, sans poche d\'air.',
    'La crème doit être bien froide avant de garnir.',
    'La crème au chocolat se garde 48 h au plus au réfrigérateur.',
  ],
  substitutions: [{ ingredient: 'creme', par: 'fondant pâtissier du commerce', limites: 'Il remplace tout le glaçage, chocolat compris. Suivre le mode d\'emploi du paquet.', allergenes: [] }],
  conservation: { refrigerateur: 'Le jour même.' },
  sources: [
    { titre: 'Éclairs au chocolat', auteur: 'Cuisinons Ensemble', url: 'https://cuisinonsensemble.fr/eclairs-au-chocolat/' },
    { titre: 'Éclair au chocolat', auteur: 'Pâtisseries Maison', url: 'https://patisseries-maison.com/recette/eclair-chocolat/' },
  ],
}
