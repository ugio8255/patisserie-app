import { sel } from './commun.js'

export default {
  id: 'gateau-basque', nom: 'Gâteau basque à la crème', statut: 'validee',
  categories: ['gateaux'], etiquettes: ['Pays basque', 'crème pâtissière'], difficulte: 'moyenne',
  temps: { preparation: 50, cuisson: [40, 45], repos: 30, plus: ['refroidissement'] }, // cuisson : crème 5 + four
  portions: 8, rendement: { nom: 'part', pluriel: 'parts', pas: 1, max: 48, texte: '8 parts' },
  ustensiles: ['Moule rond de 24 cm', 'Casserole', 'Fouet', 'Saladier', 'Film alimentaire', 'Rouleau', 'Pinceau', 'Fourchette'],
  moule: { nom: 'Moule rond', forme: 'rond', diametre: 24, methode: 'surface' },
  ingredients: [
    { id: 'farine', produit: 'farine', nom: 'Farine', groupe: 'Pâte', quantite: 400, unite: 'g' },
    { id: 'beurre', produit: 'beurre', nom: 'Beurre', groupe: 'Pâte', quantite: 200, unite: 'g', preparation: 'mou' },
    { id: 'sucre', produit: 'sucre', groupe: 'Pâte', quantite: 200, unite: 'g' },
    { id: 'oeufs', produit: 'oeufs', groupe: 'Pâte', quantite: 2, unite: 'piece' },
    { id: 'jaunes', produit: 'jaunes', groupe: 'Pâte', quantite: 4, unite: 'piece' },
    { id: 'levure', produit: 'levure-chimique', groupe: 'Pâte', quantite: 0.5, unite: 'sachet', preparation: 'un demi-sachet pèse environ 5 g' },
    { ...sel, groupe: 'Pâte' },
    { id: 'lait', produit: 'lait', nom: 'Lait entier', groupe: 'Crème', quantite: 500, unite: 'ml' },
    { id: 'jaunes-creme', produit: 'jaunes', groupe: 'Crème', quantite: 2, unite: 'piece' },
    { id: 'oeuf-creme', produit: 'oeufs', nom: 'Œuf entier', groupe: 'Crème', quantite: 1, unite: 'piece' },
    { id: 'sucre-creme', produit: 'sucre', groupe: 'Crème', quantite: 120, unite: 'g' },
    { id: 'farine-creme', produit: 'farine', nom: 'Farine', groupe: 'Crème', quantite: 50, unite: 'g' },
    { id: 'vanille', produit: 'vanille', nom: 'Gousse de vanille', groupe: 'Crème', quantite: 1, unite: 'gousse' },
    { id: 'rhum', produit: 'rhum', nom: 'Rhum ambré', groupe: 'Crème', quantite: 2, unite: 'cas', facultatif: true },
    { id: 'dorure', produit: 'jaunes', nom: 'Jaune d\'œuf', groupe: 'Finition', quantite: 1, unite: 'piece', preparation: 'pour la dorure' },
    { id: 'beurre-moule', pourMoule: true, produit: 'beurre', nom: 'Beurre', groupe: 'Moule', quantite: null, mesure: 'un peu', preparation: 'pour le moule' },
  ],
  etapes: [
    {
      titre: 'Crème : infuser le lait', phase: 'preparation', ingredients: ['lait', 'vanille'],
      texte: 'Fendre et gratter la gousse. Chauffer le lait avec elle et laisser le parfum se diffuser, puis la retirer.',
    },
    {
      titre: 'Crème : mélanger', phase: 'preparation', ingredients: ['jaunes-creme', 'oeuf-creme', 'sucre-creme', 'farine-creme'],
      texte: 'Fouetter les jaunes, l\'œuf et le sucre jusqu\'à ce que le mélange blanchisse. Ajouter la farine, puis verser le lait chaud en fouettant.',
    },
    {
      titre: 'Crème : cuire', phase: 'cuisson', ingredients: [],
      texte: 'Remettre le tout dans la casserole et chauffer en remuant sans arrêt, jusqu\'aux premiers bouillons.',
      signe: 'la crème est épaisse.',
    },
    {
      titre: 'Crème : refroidir', phase: 'repos', ingredients: ['rhum'],
      texte: 'Hors du feu, ajouter le rhum si vous en mettez. Poser un film directement sur la crème et la laisser refroidir complètement.',
    },
    {
      titre: 'Pâte : crémer', phase: 'preparation', ingredients: ['beurre', 'sucre', 'sel', 'oeufs', 'jaunes'],
      texte: 'Travailler le beurre mou avec le sucre et le sel jusqu\'à ce qu\'il soit crémeux. Ajouter les œufs et les jaunes un à un.',
    },
    {
      titre: 'Pâte : ajouter la farine', phase: 'preparation', ingredients: ['farine', 'levure'],
      texte: 'Tamiser la farine et la levure dessus. Mélanger sans trop travailler.',
      signe: 'la pâte est souple.',
    },
    {
      titre: 'Laisser reposer au froid', phase: 'repos', ingredients: [], durees: [{ minutes: 30 }],
      texte: 'Filmer la pâte et la mettre au réfrigérateur.',
    },
    {
      titre: 'Foncer le moule', phase: 'preparation', ingredients: ['beurre-moule'], temperature: { valeur: 180, lieu: 'Four, à préchauffer' },
      texte: 'Allumer le four et beurrer le moule. Étaler les deux tiers de la pâte et en garnir le fond et les bords.',
    },
    {
      titre: 'Garnir et fermer', phase: 'preparation', ingredients: [],
      texte: 'Verser la crème bien froide en laissant 1 cm libre au bord. Étaler le reste de pâte, le poser dessus et souder les bords.',
    },
    {
      titre: 'Dorer et strier', phase: 'preparation', ingredients: ['dorure'],
      texte: 'Passer le jaune d\'œuf au pinceau sur le dessus, puis tracer des stries à la fourchette.',
    },
    {
      titre: 'Cuire', phase: 'cuisson', ingredients: [], durees: [{ minutes: [35, 40] }], temperature: { valeur: 180, lieu: 'Four' },
      texte: 'Enfourner dans le four chaud.',
      signe: 'le dessus est bien doré.',
    },
    {
      titre: 'Refroidir', phase: 'repos', ingredients: [],
      texte: 'Laisser le gâteau refroidir dans son moule avant de le démouler.',
    },
  ],
  vigilance: ['La crème doit être complètement froide au montage : chaude, elle détrempe la pâte et s\'échappe à la cuisson.'],
  conservation: { refrigerateur: '3 jours, couvert. Meilleur le lendemain.' },
  sources: [
    { titre: 'Gâteau basque à la crème', auteur: 'Recettes Grand-Mère', url: 'https://recettesgrandmere.com/gateau-basque-a-la-creme-la-recette-traditionnelle-de-grand-mere-au-co/' },
    { titre: 'Gâteau basque, crème et cerises noires', auteur: 'Belle Recette', url: 'https://bellerecette.com/gateau-basque-creme-cerises-noires/' },
  ],
}
