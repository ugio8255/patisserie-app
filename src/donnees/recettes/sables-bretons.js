export default {
  id: 'sables-bretons', nom: 'Sablés bretons', statut: 'validee',
  categories: ['biscuits'], etiquettes: ['Bretagne', 'goûter', 'beurre demi-sel'], difficulte: 'facile',
  temps: { preparation: 30, cuisson: [15, 18], repos: [90, 105], plus: ['refroidissement'] }, // repos : beurre 30 à 45 + pâte 60
  portions: 18, rendement: { nom: 'sablé', pluriel: 'sablés', pas: 1, max: 108, texte: 'environ 18 sablés de 6 cm' },
  ustensiles: ['Saladier', 'Fouet ou batteur électrique', 'Tamis', 'Film alimentaire', 'Rouleau', 'Papier cuisson', 'Emporte-pièce de 6 cm', 'Plaque', 'Grille'],
  ingredients: [
    { id: 'farine', produit: 'farine', nom: 'Farine T45 ou T55', groupe: 'Pâte', quantite: 250, unite: 'g' },
    { id: 'beurre', produit: 'beurre-demi-sel', groupe: 'Pâte', quantite: 150, unite: 'g', preparation: 'mou' },
    { id: 'sucre', produit: 'sucre', groupe: 'Pâte', quantite: 100, unite: 'g' },
    { id: 'jaunes', produit: 'jaunes', groupe: 'Pâte', quantite: 3, unite: 'piece' },
    { id: 'levure', produit: 'levure-chimique', groupe: 'Pâte', quantite: 6, unite: 'g' },
    { id: 'dorure', produit: 'jaunes', nom: 'Jaune d\'œuf', groupe: 'Dorure', quantite: 1, unite: 'piece', facultatif: true },
    { id: 'lait', produit: 'lait', groupe: 'Dorure', quantite: 1, unite: 'cac', facultatif: true },
  ],
  etapes: [
    {
      titre: 'Sortir le beurre', phase: 'repos', ingredients: ['beurre'], durees: [{ minutes: [30, 45] }],
      texte: 'Laisser le beurre à température ambiante. Il doit devenir mou, sans fondre.',
    },
    {
      titre: 'Crémer', phase: 'preparation', ingredients: ['sucre'], durees: [{ minutes: 2 }],
      texte: 'Travailler le beurre mou avec le sucre, sans chercher à le faire blanchir.',
      signe: 'le mélange est crémeux.',
    },
    {
      titre: 'Ajouter les jaunes', phase: 'preparation', ingredients: ['jaunes'],
      texte: 'Les incorporer un à un.',
    },
    {
      titre: 'Ajouter la farine et la levure', phase: 'preparation', ingredients: ['farine', 'levure'], durees: [{ minutes: [1, 2] }],
      texte: 'Les tamiser sur le mélange et les incorporer, sans pétrir.',
    },
    {
      titre: 'Laisser reposer au froid', phase: 'repos', ingredients: [], durees: [{ minutes: 60 }],
      texte: 'Aplatir la pâte en disque, la filmer et la mettre au réfrigérateur.',
    },
    {
      titre: 'Étaler et découper', phase: 'preparation', ingredients: ['dorure', 'lait'], temperature: { valeur: 170, lieu: 'Four, à préchauffer' },
      texte: 'Allumer le four. Étaler la pâte froide entre deux feuilles de papier cuisson, sur 8 à 10 mm. Découper les sablés à l\'emporte-pièce. Si vous les dorez, mélanger le jaune et le lait, en badigeonner le dessus et le strier à la fourchette.',
    },
    {
      titre: 'Cuire', phase: 'cuisson', ingredients: [], durees: [{ minutes: [15, 18] }], temperature: { valeur: 170, lieu: 'Four' },
      texte: 'Enfourner dans le four chaud. Si tout ne tient pas sur une plaque, compter ce temps pour chaque fournée.',
      signe: 'les sablés sont blonds et leurs bords dorés.',
    },
    {
      titre: 'Refroidir', phase: 'repos', ingredients: [],
      texte: 'Poser les sablés sur une grille : ils durcissent en refroidissant.',
    },
  ],
  vigilance: [
    'Le beurre doit être mou, jamais fondu.',
    'Travailler la pâte sans l\'échauffer.',
    'Le beurre est demi-sel : ne pas ajouter de sel.',
  ],
  conservation: { temperatureAmbiante: '1 semaine en boîte hermétique.' },
  notes: ['Selon les sources, il faut de 100 à 120 g de sucre ; 100 g sont retenus ici.'],
  sources: [
    { titre: 'Sablés bretons maison', auteur: 'Bon Sens', url: 'https://www.bs2013.fr/comment-reussir-des-sables-bretons-maison.php' },
    { titre: 'Sablés bretons au beurre demi-sel', auteur: 'Level Up Toulouse', url: 'https://www.leveluptoulouse.fr/carnet-fourneaux/sables-bretons-au-beurre-des-biscuits-friables-a-garder-en-boite/' },
  ],
}
