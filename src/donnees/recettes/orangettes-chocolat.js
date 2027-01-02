export default {
  id: 'orangettes-chocolat', nom: 'Orangettes au chocolat', statut: 'validee',
  categories: ['chocolat'], etiquettes: ['confiserie', 'écorces confites', 'cadeau gourmand', 'hiver'], difficulte: 'moyenne',
  temps: { preparation: 45, cuisson: [95, 125], repos: 720, plus: ['prise du chocolat'] },
  portions: 1, rendement: { nom: 'fournée', pluriel: 'fournées', pas: 1, max: 10, texte: '1 fournée, avec les écorces de 4 oranges' },
  ustensiles: ['Couteau bien aiguisé', 'Casserole', 'Passoire', 'Bol pour le bain-marie', 'Fourchette', 'Papier sulfurisé'],
  ingredients: [
    { id: 'oranges', produit: 'oranges', nom: 'Oranges non traitées', groupe: 'Écorces confites', quantite: 4, unite: 'piece', preparation: 'à peau épaisse ; seule l\'écorce sert' },
    { id: 'sucre', produit: 'sucre', groupe: 'Écorces confites', quantite: 250, unite: 'g' },
    { id: 'eau', produit: 'eau', nom: 'Eau', groupe: 'Écorces confites', quantite: 500, unite: 'ml' },
    { id: 'chocolat', produit: 'chocolat-noir', groupe: 'Enrobage', quantite: 200, unite: 'g', preparation: 'bien corsé' },
    { id: 'beurre', produit: 'beurre', nom: 'Beurre', groupe: 'Enrobage', quantite: 25, unite: 'g' },
  ],
  etapes: [
    {
      titre: 'Tailler les écorces', phase: 'preparation', ingredients: ['oranges'],
      texte: 'Laver les oranges et les peler en retirant une grande partie du blanc. Couper les écorces en bâtonnets d\'un demi-centimètre de large.',
    },
    {
      titre: 'Blanchir', phase: 'cuisson', ingredients: [], durees: [{ minutes: 5 }],
      texte: 'Plonger les écorces dans une casserole d\'eau bouillante, puis les égoutter.',
    },
    {
      titre: 'Confire', phase: 'cuisson', ingredients: ['eau', 'sucre'], durees: [{ minutes: [90, 120] }],
      texte: 'Porter l\'eau et le sucre à frémissement. Y plonger les écorces et garder un frémissement doux.',
      signe: 'les écorces sont tendres et brillantes, et le sirop a épaissi.',
    },
    {
      titre: 'Laisser reposer dans le sirop', phase: 'repos', ingredients: [], durees: [{ minutes: 720 }],
      texte: 'Couper le feu et laisser refroidir les écorces dans la casserole.',
    },
    {
      titre: 'Égoutter et fondre le chocolat', phase: 'preparation', ingredients: ['chocolat', 'beurre'],
      texte: 'Bien égoutter les écorces. Fondre doucement au bain-marie le chocolat et le beurre en morceaux.',
      signe: 'le chocolat est lisse et fluide, sans être chaud.',
    },
    {
      titre: 'Enrober', phase: 'preparation', ingredients: [],
      texte: 'Tremper les écorces une à une dans le chocolat, les égoutter à la fourchette et les poser sur du papier sulfurisé. Laisser durcir.',
      signe: 'le chocolat est pris et ne colle plus aux doigts.',
    },
  ],
  vigilance: [
    'Erreur fréquente : laisser trop de blanc ou négliger le blanchiment. Les orangettes restent amères.',
    'Erreur fréquente : enrober des écorces encore humides. Le chocolat n\'accroche pas.',
    'Le sirop est brûlant : ne pas le laisser bouillir fort ni attacher.',
  ],
  substitutions: [
    { ingredient: 'oranges', par: 'citrons non traités', limites: 'L\'écorce est plus fine et plus acide : surveiller la cuisson.', allergenes: [] },
  ],
  conservation: { temperatureAmbiante: 'Une semaine en boîte hermétique, à l\'abri de la chaleur et de l\'humidité.' },
  notes: [
    'La source ne donne pas le nombre de bâtonnets obtenus.',
    'Les chocolatiers niçois cités par Allo Docteurs blanchissent les écorces trois fois. Leur sirop contient autant d\'eau que de sucre, et ils l\'amènent trois fois à ébullition. Ils enrobent à 29 °C.',
  ],
  sources: [
    { titre: 'Écorces d\'oranges confites au chocolat', auteur: 'Aleteia, d\'après « Les desserts de nos grands-mères », éditions Rustica', url: 'https://fr.aleteia.org/2017/12/23/recette-ecorces-doranges-confites-au-chocolat/' },
    { titre: 'Orangettes au chocolat : les secrets de la réussite', auteur: 'Allo Docteurs', url: 'https://www.allodocteurs.fr/orangettes-au-chocolat-les-secrets-de-la-reussite-34046.html' },
    { titre: 'Orangettes maison (conservation)', auteur: 'Croq\'Kilos', url: 'https://www.croq-kilos.com/actus/orangettes-maison-plaisir-facile-et-rapide' },
  ],
}
