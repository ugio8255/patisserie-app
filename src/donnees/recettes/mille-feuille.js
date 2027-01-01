export default {
  id: 'mille-feuille', nom: 'Mille-feuille', statut: 'validee',
  categories: ['patisserie-francaise'], etiquettes: ['pâte feuilletée', 'crème pâtissière', 'glaçage marbré'], difficulte: 'moyenne',
  temps: { preparation: 45, cuisson: [25, 30], repos: 130, plus: ['refroidissement'] }, // crème 10 + montage 35 ; cuisson : crème 5 + four ; repos : infusion 10 + froid 120
  portions: 6, rendement: { nom: 'part', pluriel: 'parts', pas: 3, max: 36, texte: '6 parts' }, // par rouleau entier
  ustensiles: ['2 plaques et papier cuisson', 'Rouleau', 'Fourchette', 'Poche à douille', 'Couteau-scie', 'Cure-dent', 'Matériel de la crème pâtissière'],
  inclut: { recette: 'creme-patissiere', etapes: 5 },
  ingredients: [
    { id: 'pate', produit: 'pate-feuilletee', nom: 'Rouleaux de pâte feuilletée pur beurre', groupe: 'Feuilletage', quantite: 2, unite: 'piece', preparation: 'du commerce, environ 230 g chacun' },
    { id: 'sucre-glace', produit: 'sucre-glace', groupe: 'Glaçage', quantite: 150, unite: 'g' },
    { id: 'blanc', produit: 'blancs', nom: 'Blanc d\'œuf', groupe: 'Glaçage', quantite: 1, unite: 'piece' },
    { id: 'citron', produit: 'citrons', nom: 'Jus de citron', groupe: 'Glaçage', quantite: 1, unite: 'cac', achatPieces: 1 },
    { id: 'chocolat', produit: 'chocolat-noir', groupe: 'Glaçage', quantite: 30, unite: 'g', facultatif: true, preparation: 'fondu, pour les traits' },
  ],
  etapes: [
    {
      titre: 'Étaler et piquer la pâte', phase: 'preparation', ingredients: ['pate'], temperature: { valeur: 200, lieu: 'Four, à préchauffer' },
      texte: 'Allumer le four. Étaler chaque pâte en rectangle et la piquer partout à la fourchette. La glisser entre deux plaques, avec du papier cuisson, pour qu\'elle reste plate.',
    },
    {
      titre: 'Cuire le feuilletage', phase: 'cuisson', ingredients: [], durees: [{ minutes: [20, 25] }], temperature: { valeur: 200, lieu: 'Four' },
      texte: 'Enfourner les pâtes, toujours entre les deux plaques.',
      signe: 'le feuilletage est doré et croustillant.',
    },
    {
      titre: 'Refroidir et découper', phase: 'preparation', ingredients: [],
      texte: 'Attendre que le feuilletage soit froid. Y tailler trois rectangles égaux, aux bords nets, au couteau-scie.',
    },
    {
      titre: 'Monter', phase: 'preparation', ingredients: [],
      texte: 'Fouetter la crème pâtissière bien froide pour l\'assouplir. Poser un rectangle, le couvrir d\'une couche épaisse de crème à la poche, recommencer, puis finir par le dernier rectangle.',
    },
    {
      titre: 'Glacer', phase: 'preparation', ingredients: ['sucre-glace', 'blanc', 'citron', 'chocolat'],
      texte: 'Mélanger le sucre glace, le blanc d\'œuf et le jus de citron, puis étaler ce glaçage sur le dessus. Si vous mettez du chocolat, tracer des traits et les tirer au cure-dent pour marbrer.',
    },
    {
      titre: 'Prendre au froid', phase: 'repos', ingredients: [], durees: [{ nom: 'Au moins', minutes: 120 }],
      texte: 'Mettre le mille-feuille au réfrigérateur avant de le couper.',
    },
    {
      titre: 'Couper les parts', phase: 'preparation', ingredients: [],
      texte: 'Scier doucement avec le couteau-scie, sans appuyer.',
    },
  ],
  vigilance: [
    'Œuf cru : le blanc du glaçage ne cuit pas ; à éviter pour les jeunes enfants, les femmes enceintes, les personnes âgées ou immunodéprimées.',
    'Le feuilletage cuit entre deux plaques, sinon il gonfle.',
    'Monter le plus tard possible avant le service : le mille-feuille ramollit vite.',
    'La crème pâtissière se garde 48 h au plus au réfrigérateur.',
  ],
  conservation: { refrigerateur: 'Le jour même.' },
  notes: ['Le recalcul avance de 3 parts en 3 parts, soit un rouleau de pâte entier à chaque fois.'],
  sources: [
    { titre: 'Mille-feuille français', auteur: 'Bonnes Recettes du Monde', url: 'https://bonnesrecettesdumonde.com/mille-feuille-francais/' },
    { titre: 'Millefeuille maison', auteur: 'Recettes.com', url: 'https://www.recettes.com/recettes/millefeuille-maison/' },
  ],
}
