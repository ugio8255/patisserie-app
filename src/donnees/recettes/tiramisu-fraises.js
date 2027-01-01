import { gousse } from './commun.js'

export default {
  id: 'tiramisu-fraises', nom: 'Tiramisu aux fraises', statut: 'validee',
  categories: ['patisserie-italienne'], etiquettes: ['fraises', 'sans œuf cru', 'sans cuisson', 'printemps'], difficulte: 'facile',
  temps: { preparation: 40, cuisson: 0, repos: [265, 275] }, // repos : macération 15 à 20 + bol au froid 10 à 15 + froid 240
  portions: 6, rendement: { nom: 'part', pluriel: 'parts', pas: 1, max: 48, texte: 'un plat d\'environ 22 cm, 6 parts' },
  ustensiles: ['Plat d\'environ 22 cm', 'Batteur électrique', '2 saladiers', 'Spatule', 'Assiette creuse', 'Film alimentaire'],
  moule: { nom: 'Plat carré', forme: 'carre', cote: 22, methode: 'surface' },
  ingredients: [
    { id: 'fraises', produit: 'fraises', quantite: 500, unite: 'g' },
    { id: 'sucre', produit: 'sucre', groupe: 'Macération', quantite: 30, unite: 'g', facultatif: true },
    { id: 'citron', produit: 'citrons', nom: 'Jus de citron', groupe: 'Macération', quantite: 1, unite: 'cas', achatPieces: 1, facultatif: true },
    { id: 'creme', produit: 'creme-liquide', groupe: 'Crème', quantite: 300, unite: 'ml', preparation: 'bien froide' },
    { id: 'sucre-glace', produit: 'sucre-glace', groupe: 'Crème', quantite: 80, unite: 'g' },
    { ...gousse, groupe: 'Crème', facultatif: true },
    { id: 'mascarpone', produit: 'mascarpone', groupe: 'Crème', quantite: 500, unite: 'g', preparation: 'bien froid' },
    { id: 'biscuits', produit: 'biscuits-cuillere', nom: 'Biscuits à la cuillère ou boudoirs', groupe: 'Montage', quantite: 200, unite: 'g' },
    { id: 'sirop', produit: 'sirop-fraise', groupe: 'Montage', quantite: 3, unite: 'cas', facultatif: true, preparation: 'pour tremper les biscuits' },
    { id: 'menthe', produit: 'menthe', groupe: 'Montage', quantite: null, mesure: 'quelques feuilles', facultatif: true },
  ],
  etapes: [
    {
      titre: 'Préparer les fraises', phase: 'preparation', ingredients: ['fraises'],
      texte: 'Laver les fraises, les équeuter et les couper. En garder quelques belles pour le dessus.',
    },
    {
      titre: 'Faire macérer, si vous le souhaitez', phase: 'repos', ingredients: ['sucre', 'citron'], durees: [{ minutes: [15, 20] }],
      texte: 'Mélanger une partie des fraises coupées avec le sucre et le jus de citron. Égoutter ensuite les fruits et garder le jus.',
    },
    {
      titre: 'Refroidir le matériel', phase: 'repos', ingredients: [], durees: [{ minutes: [10, 15] }],
      texte: 'Mettre le bol et les fouets au froid. Laisser la crème et le mascarpone au réfrigérateur.',
    },
    {
      titre: 'Monter la chantilly', phase: 'preparation', ingredients: ['creme', 'sucre-glace', 'vanille'],
      texte: 'Fouetter la crème froide avec le sucre glace, et la vanille si vous en mettez (les graines de la gousse, ou l\'extrait).',
      signe: 'la chantilly est ferme.',
    },
    {
      titre: 'Ajouter le mascarpone', phase: 'preparation', ingredients: ['mascarpone'],
      texte: 'Assouplir le mascarpone à la spatule. Y ajouter la chantilly peu à peu, en enveloppant la masse de bas en haut.',
    },
    {
      titre: 'Monter le tiramisu', phase: 'preparation', ingredients: ['biscuits', 'sirop'],
      texte: 'Verser dans une assiette creuse le jus des fraises, ou le sirop si vous en mettez. Y passer les biscuits très vite, une à deux secondes par face. Ranger dans le plat une couche de biscuits, une couche de crème et les fraises, puis le reste des biscuits et de la crème. Finir par les fraises fraîches gardées.',
    },
    {
      titre: 'Prendre au froid', phase: 'repos', ingredients: [], durees: [{ nom: 'Au moins', minutes: 240 }],
      texte: 'Filmer le plat et le mettre au réfrigérateur. L\'idéal est de l\'y laisser toute une nuit.',
    },
    {
      titre: 'Décorer et servir', phase: 'preparation', ingredients: ['menthe'],
      texte: 'Ôter le film. Ajouter les feuilles de menthe si vous en mettez.',
    },
  ],
  vigilance: [
    'Cette version ne contient aucun œuf cru.',
    'La crème et le mascarpone doivent être bien froids.',
    'Tremper les biscuits très brièvement : sinon ils se détrempent.',
  ],
  conservation: { refrigerateur: '48 h au plus.', congelation: 'Non : ce tiramisu ne se congèle pas.' },
  notes: ['Le trempage demande le jus des fraises macérées ou le sirop : prévoir au moins l\'un des deux.'],
  sources: [
    { titre: 'Tiramisu aux fraises sans œufs', auteur: 'Délicieux', url: 'https://www.delicieux.fr/wprm_print/tiramisu-aux-fraises-sans-oeufs' },
    { titre: 'Tiramisu aux fraises sans œufs', auteur: 'Top Recettes', url: 'https://www.toprecettes.org/tiramisu-aux-fraises-sans-oeufs-dessert-italien/' },
  ],
}
