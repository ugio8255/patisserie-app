export default {
  id: 'panna-cotta-agrumes', nom: 'Panna cotta aux agrumes', statut: 'validee',
  categories: ['patisserie-italienne'], etiquettes: ['orange', 'citron', 'citron vert', 'dessert sans four', 'hiver'], difficulte: 'facile',
  temps: { preparation: 30, cuisson: 20, repos: 240 }, // repos : infusion 60 + prise 180
  portions: 4, rendement: { nom: 'portion', pluriel: 'portions', pas: 1, max: 50, texte: '4 portions' },
  ustensiles: ['4 petits moules individuels', 'Économe', 'Bol d\'eau froide', 'Casserole', 'Passoire fine', 'Petite casserole pour la sauce'],
  ingredients: [
    { id: 'creme', produit: 'creme-liquide', groupe: 'Panna cotta', quantite: 500, unite: 'ml' },
    { id: 'lait', produit: 'lait', nom: 'Lait entier', groupe: 'Panna cotta', quantite: 100, unite: 'ml' },
    { id: 'sucre-glace', produit: 'sucre-glace', groupe: 'Panna cotta', quantite: 120, unite: 'g' },
    { id: 'gelatine', produit: 'gelatine', nom: 'Gélatine en feuilles', groupe: 'Panna cotta', quantite: 8, unite: 'g', preparation: '4 feuilles de 2 g pour 4 portions' },
    { id: 'vanille', produit: 'vanille', nom: 'Gousse de vanille', groupe: 'Panna cotta', quantite: 1, unite: 'gousse' },
    { id: 'oranges', produit: 'oranges', groupe: 'Agrumes', quantite: 2, unite: 'piece', preparation: 'non traitées : zeste, jus et tranches' },
    { id: 'citrons-verts', produit: 'citrons-verts', groupe: 'Agrumes', quantite: 2, unite: 'piece', preparation: 'non traités : zeste et jus' },
    { id: 'citrons', produit: 'citrons', groupe: 'Agrumes', quantite: 2, unite: 'piece', preparation: 'non traités : zeste et jus' },
    { id: 'sucre-canne', produit: 'cassonade', nom: 'Sucre de canne', groupe: 'Sauce et décor', quantite: 150, unite: 'g' },
    { id: 'menthe', produit: 'menthe', groupe: 'Sauce et décor', quantite: null, mesure: 'quelques feuilles' },
  ],
  etapes: [
    {
      titre: 'Infuser les zestes à froid', phase: 'repos', ingredients: ['oranges', 'citrons-verts', 'citrons', 'creme', 'lait', 'vanille'], durees: [{ minutes: 60 }],
      texte: 'Prélever l\'écorce des agrumes sans le blanc, qui est amer. La mettre dans la crème et le lait, avec la gousse de vanille fendue. Laisser infuser au réfrigérateur.',
    },
    {
      titre: 'Tremper la gélatine', phase: 'preparation', ingredients: ['gelatine'], durees: [{ nom: 'Au moins', minutes: 10 }],
      texte: 'Plonger la gélatine dans un bol d\'eau froide.', signe: 'elle est toute molle.',
    },
    {
      titre: 'Chauffer la crème', phase: 'cuisson', ingredients: ['sucre-glace', { id: 'gelatine', mention: 'trempée et essorée' }],
      texte: 'Porter la crème à ébullition, ajouter le sucre glace et couper le feu. Incorporer la gélatine essorée et bien mélanger.',
      signe: 'la gélatine a entièrement disparu.',
    },
    {
      titre: 'Filtrer et prendre au froid', phase: 'repos', ingredients: [], durees: [{ nom: 'Au moins', minutes: 180 }],
      texte: 'Verser la crème dans les moules à travers une passoire fine, puis les mettre au réfrigérateur.',
      signe: 'la crème est prise mais encore tremblotante.',
    },
    {
      titre: 'Réduire la sauce', phase: 'cuisson', ingredients: [{ id: 'oranges', mention: 'le jus' }, { id: 'citrons-verts', mention: 'le jus' }, { id: 'citrons', mention: 'le jus' }, 'sucre-canne'],
      texte: 'Garder quelques tranches d\'orange pelées à vif pour le décor. Presser le reste des agrumes et faire bouillir leur jus avec le sucre de canne.',
      signe: 'la sauce devient sirupeuse.',
    },
    {
      titre: 'Démouler et servir', phase: 'preparation', ingredients: ['menthe'],
      texte: 'Démouler les panna cotta sur les assiettes. Napper chacune d\'une cuillère de sauce refroidie, puis décorer de tranches d\'orange et de menthe.',
    },
  ],
  vigilance: [
    'Erreur fréquente : faire bouillir la crème après avoir ajouté la gélatine. Elle prend mal.',
    'Erreur fréquente : ajouter du jus d\'agrumes dans la crème. Son acidité la fait cailler ; ici, seul le zeste y va.',
    'Pour démouler, tremper un instant le fond du moule dans l\'eau chaude.',
  ],
  substitutions: [
    { ingredient: 'citrons-verts', par: 'pamplemousse', limites: 'Le zeste est plus amer : en mettre peu.', allergenes: [] },
  ],
  conservation: { refrigerateur: 'Les sources ne donnent pas de durée. Repère de la panna cotta à la vanille : 3 jours, couverte, sauce à part.' },
  notes: [
    'La source ne dit pas combien de temps réduire la sauce : se fier à sa texture.',
    'La seconde source est plus légère en sucre : 60 g, avec 3 g de gélatine, pour 300 g de crème sans lait. Elle parfume aussi au zeste de pamplemousse.',
  ],
  sources: [
    { titre: 'Panna cotta agli agrumi (en italien)', auteur: 'Parmalat Chef', url: 'https://www.parmalat.it/chef/ricette/panna-cotta-agli-agrumi' },
    { titre: 'Panna cotta agli agrumi (en italien)', auteur: 'GialloZafferano, Alice Martini', url: 'https://www.giallozafferano.it/creators/panna-cotta-agli-agrumi-ecco-il-dolce-fresco-e-veloce-dell-estate' },
  ],
}
