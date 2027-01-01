import { sel } from './commun.js'

export default {
  id: 'flan-patissier', nom: 'Flan pâtissier à la vanille', statut: 'validee',
  categories: ['gateaux'], etiquettes: ['flan parisien', 'flan boulanger'], difficulte: 'moyenne',
  temps: { preparation: 45, cuisson: [50, 55], repos: [75, 90], plus: ['refroidissement'] }, // pâte sablée comprise
  portions: 8,
  ustensiles: ['Cercle ou moule de 22 à 24 cm, hauteur 4,5 à 5 cm', 'Rouleau', 'Casserole', 'Saladier', 'Fouet'],
  moule: { nom: 'Cercle ou moule de 22 à 24 cm', forme: 'rond', diametre: 24, hauteur: 5, methode: 'volume' },
  inclut: { recette: 'pate-sablee', etapes: 4 }, // jusqu'au fonçage, sans la cuisson à blanc
  ingredients: [
    { id: 'lait', produit: 'lait', nom: 'Lait entier', groupe: 'Crème à flan', quantite: 1, unite: 'l' },
    { id: 'oeufs', produit: 'oeufs', groupe: 'Crème à flan', quantite: 4, unite: 'piece' },
    { id: 'sucre', produit: 'sucre', groupe: 'Crème à flan', quantite: 170, unite: 'g' },
    { id: 'maizena', produit: 'fecule', nom: 'Maïzena', groupe: 'Crème à flan', quantite: 100, unite: 'g' },
    { id: 'vanille', produit: 'vanille', nom: 'Gousse de vanille', groupe: 'Crème à flan', quantite: [1, 2], unite: 'gousse', preparation: 'ou extrait équivalent' },
    { ...sel, groupe: 'Crème à flan' },
  ],
  etapes: [
    {
      titre: 'Placer le fond au froid', phase: 'preparation', ingredients: [],
      texte: 'Mettre le moule foncé au réfrigérateur. Le fond doit être bien froid quand la crème chaude arrive.',
    },
    {
      titre: 'Infuser la vanille', phase: 'repos', ingredients: ['lait', 'vanille'], durees: [{ minutes: [15, 30] }],
      texte: 'Chauffer le lait et la vanille jusqu\'aux frémissements. Laisser infuser hors du feu, puis retirer la vanille.',
    },
    {
      titre: 'Mélanger œufs, sucre et maïzena', phase: 'preparation', ingredients: ['oeufs', 'sucre', 'sel', 'maizena'],
      texte: 'Fouetter les œufs avec le sucre et le sel, puis ajouter la maïzena.',
    },
    {
      titre: 'Tempérer', phase: 'preparation', ingredients: [],
      texte: 'Verser le lait chaud sur les œufs en fouettant, puis remettre le tout dans la casserole.',
    },
    {
      titre: 'Épaissir la crème', phase: 'cuisson', ingredients: [], durees: [{ nom: 'Après les premiers bouillons', minutes: [0.5, 1] }],
      texte: 'Chauffer en fouettant jusqu\'aux bouillons. Lancer alors le minuteur et continuer à fouetter.',
    },
    {
      titre: 'Garnir et cuire au four', phase: 'cuisson', ingredients: [], durees: [{ minutes: [45, 50] }], temperature: { valeur: [170, 180], lieu: 'Four' },
      texte: 'Couler la crème chaude dans le fond bien froid et enfourner dans le four chaud.',
      signe: 'le dessus est doré par endroits et le centre tremble encore un peu.',
    },
    {
      titre: 'Refroidir', phase: 'repos', ingredients: [], attente: 'une nuit au réfrigérateur',
      texte: 'Laisser refroidir, puis garder au réfrigérateur toute la nuit avant de couper.',
    },
  ],
  vigilance: ['Un fond bien froid évite que la crème détrempe la pâte.', 'La coupe n\'est nette qu\'après le repos au froid complet.'],
  conservation: { refrigerateur: '3 jours.' },
  notes: [
    'Le sucre varie de 140 à 200 g selon les sources ; 170 g est la valeur boulangère retenue ici.',
    'Le recalcul part d\'un moule de 24 cm sur 5 cm. La pâte suit le même coefficient que la crème : il peut en rester un peu, ou en manquer, dans un moule très différent.',
  ],
  sources: [
    { titre: 'Flan pâtissier à la vanille, pesées par moule', auteur: 'Le Comptoir de Toamasina', url: 'https://lecomptoirdetoamasina.fr/fr/content/171-flan-patissier-a-la-vanille-recette-cremeuse-et-pesees-par-moule' },
    { titre: 'Flan parisien traditionnel', auteur: 'Harmonye', url: 'https://harmonye.fr/nos-regions/ile-de-france/desserts-ile-de-france/flan-parisien-traditionnel' },
  ],
}
