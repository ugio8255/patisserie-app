export default {
  id: 'opera', nom: 'Opéra', statut: 'validee',
  categories: ['chocolat'], etiquettes: ['biscuit Joconde', 'café', 'ganache', 'entremets'], difficulte: 'difficile',
  temps: { preparation: 90, cuisson: [8, 10], repos: 150, plus: ['refroidissement'] }, // repos : froid 120 + sortie 30
  portions: 8, rendement: { nom: 'part', pluriel: 'parts', pas: 1, max: 48, texte: '1 cadre de 20 × 20 cm, 8 parts' },
  ustensiles: ['Cadre de 20 × 20 cm', 'Plaque et papier cuisson', 'Batteur électrique', 'Maryse', 'Casserole', 'Pinceau', 'Spatule', 'Grand couteau'],
  moule: { nom: 'Cadre', forme: 'carre', cote: 20, methode: 'surface' },
  ingredients: [
    { id: 'amande', produit: 'poudre-amandes', groupe: 'Biscuit Joconde', quantite: 125, unite: 'g' },
    { id: 'sucre-glace', produit: 'sucre-glace', groupe: 'Biscuit Joconde', quantite: 125, unite: 'g' },
    { id: 'oeufs', produit: 'oeufs', groupe: 'Biscuit Joconde', quantite: 3, unite: 'piece' },
    { id: 'farine', produit: 'farine', nom: 'Farine', groupe: 'Biscuit Joconde', quantite: 35, unite: 'g' },
    { id: 'beurre', produit: 'beurre', nom: 'Beurre', groupe: 'Biscuit Joconde', quantite: 25, unite: 'g', preparation: 'fondu et tiède' },
    { id: 'blancs', produit: 'blancs', groupe: 'Biscuit Joconde', quantite: 3, unite: 'piece' },
    { id: 'sucre', produit: 'sucre', groupe: 'Biscuit Joconde', quantite: 15, unite: 'g' },
    { id: 'cafe-sirop', produit: 'cafe', nom: 'Café fort', groupe: 'Sirop au café', quantite: 150, unite: 'ml' },
    { id: 'sucre-sirop', produit: 'sucre', groupe: 'Sirop au café', quantite: 50, unite: 'g' },
    { id: 'beurre-creme', produit: 'beurre', nom: 'Beurre', groupe: 'Crème au beurre au café', quantite: 200, unite: 'g', preparation: 'mou' },
    { id: 'sucre-glace-creme', produit: 'sucre-glace', groupe: 'Crème au beurre au café', quantite: 150, unite: 'g' },
    { id: 'cafe-creme', produit: 'cafe', nom: 'Café fort', groupe: 'Crème au beurre au café', quantite: 3, unite: 'cas', preparation: 'tiède' },
    { id: 'chocolat', produit: 'chocolat-noir', groupe: 'Ganache', quantite: 150, unite: 'g', preparation: 'haché' },
    { id: 'creme', produit: 'creme-liquide', groupe: 'Ganache', quantite: 150, unite: 'ml' },
    { id: 'chocolat-glacage', produit: 'chocolat-noir', groupe: 'Glaçage', quantite: 100, unite: 'g' },
    { id: 'beurre-glacage', produit: 'beurre', nom: 'Beurre', groupe: 'Glaçage', quantite: 20, unite: 'g' },
  ],
  etapes: [
    {
      titre: 'Joconde : fouetter la base', phase: 'preparation', ingredients: ['amande', 'sucre-glace', 'oeufs'],
      texte: 'Fouetter la poudre d\'amandes, le sucre glace et les œufs entiers.',
      signe: 'le mélange est pâle et mousseux.',
    },
    {
      titre: 'Joconde : farine et beurre', phase: 'preparation', ingredients: ['farine', 'beurre'],
      texte: 'Incorporer la farine, puis le beurre fondu tiède.',
    },
    {
      titre: 'Joconde : ajouter les blancs', phase: 'preparation', ingredients: ['blancs', 'sucre'], temperature: { valeur: 200, lieu: 'Four, à préchauffer' },
      texte: 'Allumer le four. Monter les blancs en neige avec le sucre, puis les mêler à la pâte à la maryse, en soulevant la masse.',
    },
    {
      titre: 'Joconde : cuire', phase: 'cuisson', ingredients: [], durees: [{ minutes: [8, 10] }], temperature: { valeur: 200, lieu: 'Four' },
      texte: 'Étaler la pâte en couche régulière sur une plaque couverte de papier cuisson, jusqu\'aux bords : le biscuit peut rétrécir un peu en cuisant. Enfourner.',
      signe: 'le biscuit est tout juste doré et reste souple.',
    },
    {
      titre: 'Joconde : refroidir et découper', phase: 'preparation', ingredients: [],
      texte: 'Laisser refroidir le biscuit, puis y couper trois rectangles égaux. Avec une plaque de 30 × 40 cm et un cadre de 20 × 20 cm : couper deux carrés de 20 cm de côté, puis deux bandes de 10 × 20 cm dans le reste. Les deux bandes, côte à côte, forment la couche du milieu.',
    },
    {
      titre: 'Préparer le sirop', phase: 'preparation', ingredients: ['cafe-sirop', 'sucre-sirop'],
      texte: 'Chauffer le café et le sucre jusqu\'à ce que le sucre ait fondu. Laisser refroidir.',
    },
    {
      titre: 'Préparer la crème au beurre', phase: 'preparation', ingredients: ['beurre-creme', 'sucre-glace-creme', 'cafe-creme'],
      texte: 'Fouetter le beurre mou et le sucre glace jusqu\'à ce que le mélange pâlisse. Ajouter le café tiède peu à peu. Garder la crème à température ambiante.',
      signe: 'la crème est lisse et souple.',
    },
    {
      titre: 'Préparer la ganache', phase: 'preparation', ingredients: ['creme', 'chocolat'],
      texte: 'Chauffer la crème et la verser sur le chocolat haché. Mélanger, puis laisser tiédir.',
      signe: 'la ganache est lisse et brillante.',
    },
    {
      titre: 'Monter la base', phase: 'preparation', ingredients: [],
      texte: 'Poser un premier biscuit et l\'imbiber de sirop. Le couvrir de la moitié de la crème au beurre. Ajouter le deuxième biscuit, l\'imbiber, puis étaler toute la ganache.',
    },
    {
      titre: 'Finir le montage', phase: 'preparation', ingredients: [],
      texte: 'Poser le dernier biscuit et l\'imbiber. Étaler le reste de crème au beurre et bien lisser le dessus.',
    },
    {
      titre: 'Prendre au froid', phase: 'repos', ingredients: [], durees: [{ nom: 'Au moins', minutes: 120 }],
      texte: 'Mettre l\'opéra au réfrigérateur.',
    },
    {
      titre: 'Glacer', phase: 'preparation', ingredients: ['chocolat-glacage', 'beurre-glacage'],
      texte: 'Faire fondre le chocolat avec le beurre. Verser ce glaçage tiède sur le gâteau froid et le lisser d\'un seul geste. Remettre au froid pour qu\'il prenne.',
    },
    {
      titre: 'Découper', phase: 'preparation', ingredients: [],
      texte: 'Couper les parts avec un couteau trempé dans l\'eau chaude.',
    },
    {
      titre: 'Sortir avant le service', phase: 'repos', ingredients: [], durees: [{ minutes: 30 }],
      texte: 'Laisser les parts à température ambiante avant de servir.',
    },
  ],
  vigilance: [
    'Cuire la Joconde à peine : elle sèche vite.',
    'Étaler des couches fines et régulières : c\'est ce qui fait l\'opéra.',
    'La crème au beurre ne doit jamais être froide au moment du montage.',
  ],
  conservation: { refrigerateur: '3 jours, couvert. Le sortir 30 min avant de servir.' },
  sources: [
    { titre: 'Gâteau opéra', auteur: 'Joconde.net', url: 'https://joconde.net/gateau-opera/' },
    { titre: 'Opéra, recette expliquée pas à pas', auteur: 'Ptitchef', url: 'https://www.ptitchef.com/recettes/dessert/opera-recette-expliquee-pas-a-pas-fid-1571549' },
  ],
}
