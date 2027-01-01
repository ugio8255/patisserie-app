export default {
  id: 'tuiles-amandes', nom: 'Tuiles aux amandes', statut: 'validee',
  categories: ['biscuits'], etiquettes: ['petits gâteaux', 'blancs d\'œufs', 'café gourmand'], difficulte: 'facile',
  temps: { preparation: 25, cuisson: [18, 24], repos: 30 }, // cuisson : trois fournées, pour avoir le temps de courber les tuiles
  portions: 20, rendement: { nom: 'tuile', pluriel: 'tuiles', pas: 1, max: 120, texte: 'environ 20 tuiles' },
  ustensiles: ['Saladier', 'Fourchette', 'Casserole', 'Plaque et papier cuisson', 'Cuillère à café', 'Spatule fine', 'Rouleau à pâtisserie ou bouteille'],
  ingredients: [
    { id: 'blancs', produit: 'blancs', quantite: 2, unite: 'piece' },
    { id: 'sucre-glace', produit: 'sucre-glace', quantite: 100, unite: 'g' },
    { id: 'farine', produit: 'farine', nom: 'Farine', quantite: 40, unite: 'g' },
    { id: 'beurre', produit: 'beurre', nom: 'Beurre', quantite: 50, unite: 'g', preparation: 'fondu et tiède' },
    { id: 'amandes', produit: 'amandes-effilees', quantite: 100, unite: 'g' },
    { id: 'vanille', produit: 'vanille', quantite: null, mesure: 'selon le goût', facultatif: true },
    { id: 'orange', produit: 'oranges', nom: 'Zeste d\'orange', quantite: null, mesure: 'selon le goût', facultatif: true, preparation: 'à la place de la vanille' },
  ],
  etapes: [
    {
      titre: 'Mélanger les blancs et le sucre', phase: 'preparation', ingredients: ['blancs', 'sucre-glace'],
      texte: 'Travailler les blancs avec le sucre glace à la fourchette, sans les monter.',
    },
    {
      titre: 'Finir la pâte', phase: 'preparation', ingredients: ['farine', 'beurre', 'amandes', 'vanille', 'orange'],
      texte: 'Incorporer la farine, puis le beurre fondu tiède. Ajouter les amandes, et la vanille ou le zeste d\'orange si vous en mettez. Mélanger sans briser les amandes.',
    },
    {
      titre: 'Laisser reposer au froid', phase: 'repos', ingredients: [], durees: [{ minutes: 30 }],
      texte: 'Couvrir la pâte et la mettre au réfrigérateur.',
    },
    {
      titre: 'Former les tuiles', phase: 'preparation', ingredients: [], temperature: { valeur: 180, lieu: 'Four, à préchauffer' },
      texte: 'Allumer le four. Déposer sur le papier cuisson des petits tas d\'une cuillère à café, bien espacés. Les étaler finement avec le dos de la cuillère.',
    },
    {
      titre: 'Cuire', phase: 'cuisson', ingredients: [], durees: [{ nom: 'Par fournée', minutes: [6, 8] }], temperature: { valeur: 180, lieu: 'Four' },
      texte: 'Enfourner peu de tuiles à la fois : il faut pouvoir toutes les courber avant qu\'elles durcissent.',
      signe: 'les bords sont dorés et le centre est encore blond.',
    },
    {
      titre: 'Courber aussitôt', phase: 'preparation', ingredients: [],
      texte: 'Dès la sortie du four, décoller les tuiles à la spatule et les poser sur un rouleau à pâtisserie ou une bouteille. Elles durcissent en refroidissant.',
    },
  ],
  vigilance: [
    'Courber les tuiles chaudes, dès la sortie du four : sinon elles cassent.',
    'Étaler une couche fine et régulière : sinon le centre reste mou.',
  ],
  conservation: { temperatureAmbiante: 'Quelques jours en boîte hermétique, à l\'abri de l\'humidité.' },
  notes: ['Le temps de cuisson affiché compte trois fournées.'],
  sources: [
    { titre: 'Tuiles aux amandes', auteur: 'L\'atelier des Chefs', url: 'https://www.atelierdeschefs.fr/recettes/5847/tuiles-aux-amandes/' },
    { titre: 'Tuiles aux amandes', auteur: 'Ateliergourmand, sur Paperblog', url: 'https://www.paperblog.fr/3865494/tuiles-aux-amandes-un-grand-classique-indemodable/' },
  ],
}
