import { sel } from './commun.js'

export default {
  id: 'quatre-quarts', nom: 'Quatre-quarts', statut: 'validee',
  categories: ['gateaux'], etiquettes: ['cake', 'goûter', 'gâteau de voyage'], difficulte: 'facile',
  temps: { preparation: 20, cuisson: [50, 60], repos: 10, plus: ['refroidissement'] },
  portions: 8, rendement: { nom: 'part', pluriel: 'parts', pas: 1, max: 50, texte: '8 parts' },
  ustensiles: ['Moule à cake de 25 cm', 'Saladier', 'Fouet ou batteur électrique', 'Tamis', 'Grille'],
  moule: { nom: 'Moule à cake de 25 cm', forme: 'rectangle', longueur: 25, largeur: 8, hauteur: 8, methode: 'volume' }, // largeur et hauteur : Cuisine de chef
  ingredients: [
    { id: 'farine', produit: 'farine', nom: 'Farine T45 ou T55', groupe: 'Pâte', quantite: 250, unite: 'g', preparation: 'tamisée' },
    { id: 'beurre', produit: 'beurre', nom: 'Beurre doux ou demi-sel', groupe: 'Pâte', quantite: 250, unite: 'g', preparation: 'mou' },
    { id: 'sucre', produit: 'sucre', groupe: 'Pâte', quantite: 250, unite: 'g' },
    { id: 'oeufs', produit: 'oeufs', groupe: 'Pâte', quantite: 4, unite: 'piece', preparation: 'environ 250 g sans coquille pour 4 œufs' },
    { id: 'levure', produit: 'levure-chimique', groupe: 'Pâte', quantite: 8, unite: 'g' },
    { ...sel, groupe: 'Pâte', preparation: 'seulement si le beurre est doux' },
    { id: 'vanille', produit: 'vanille', groupe: 'Pâte', quantite: null, mesure: 'selon le goût', facultatif: true },
    { id: 'beurre-moule', pourMoule: true, produit: 'beurre', nom: 'Beurre', groupe: 'Moule', quantite: null, mesure: 'un peu', preparation: 'pour le moule' },
    { id: 'farine-moule', pourMoule: true, produit: 'farine', nom: 'Farine', groupe: 'Moule', quantite: null, mesure: 'un peu', preparation: 'pour le moule' },
  ],
  etapes: [
    {
      titre: 'Préparer le four et le moule', phase: 'preparation', ingredients: ['beurre-moule', 'farine-moule'], temperature: { valeur: [160, 170], lieu: 'Four, à préchauffer' },
      texte: 'Allumer le four. Beurrer le moule à cake, puis le fariner.',
    },
    {
      titre: 'Crémer le beurre et le sucre', phase: 'preparation', ingredients: ['beurre', 'sucre'],
      texte: 'Battre le beurre mou avec le sucre.',
      signe: 'le mélange a la texture d\'une crème.',
    },
    {
      titre: 'Ajouter les œufs', phase: 'preparation', ingredients: ['oeufs', 'vanille'],
      texte: 'Incorporer les œufs un à un, en mélangeant bien à chaque fois. La vanille, si vous en mettez, va avec eux.',
    },
    {
      titre: 'Incorporer les poudres', phase: 'preparation', ingredients: ['farine', 'levure', 'sel'],
      texte: 'Tamiser ensemble la farine, la levure et le sel au-dessus du saladier. Mélanger juste assez pour que la farine disparaisse, puis verser dans le moule.',
    },
    {
      titre: 'Cuire', phase: 'cuisson', ingredients: [], durees: [{ minutes: [50, 60] }], temperature: { valeur: 160, lieu: 'Four' },
      texte: 'Enfourner et vérifier la cuisson avec une lame plantée au centre.',
      signe: 'la lame ressort sèche.',
    },
    {
      titre: 'Démouler', phase: 'repos', ingredients: [], durees: [{ nom: 'Avant de démouler', minutes: 10 }],
      texte: 'Laisser le gâteau dans son moule le temps du minuteur, puis le démouler et le refroidir sur une grille.',
    },
  ],
  vigilance: [
    'Le principe : le même poids pour les quatre ingrédients. On peut peser les œufs sans coquille, puis prendre autant de farine, de beurre et de sucre.',
    'Le beurre doit être mou, pas fondu : la mie est plus régulière.',
  ],
  conservation: { temperatureAmbiante: '4 à 5 jours, bien emballé.', congelation: 'Possible, en tranches.' },
  sources: [
    { titre: 'Quatre-quarts au beurre salé', auteur: 'Cuisine de chef', url: 'https://cuisine-de-chef.fr/quatre-quarts/' },
    { titre: 'Recette du quatre-quarts', auteur: 'maPatisserie.fr', url: 'https://mapatisserie.fr/recette/classiques-faciles/recette-quatre-quarts/' },
  ],
}
