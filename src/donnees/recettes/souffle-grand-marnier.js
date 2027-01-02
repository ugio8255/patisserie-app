export default {
  id: 'souffle-grand-marnier', nom: 'Soufflé au Grand Marnier', statut: 'validee',
  categories: ['patisserie-francaise'], etiquettes: ['orange', 'dessert chaud', 'crème pâtissière', 'blancs montés'], difficulte: 'difficile',
  temps: { preparation: 20, cuisson: 15, repos: 0, plus: ['refroidissement'] },
  portions: 6, rendement: { nom: 'soufflé', pluriel: 'soufflés', pas: 1, max: 24, texte: '6 soufflés individuels' },
  ustensiles: ['6 ramequins à bord droit, diamètre non donné par la source', 'Pinceau', 'Casserole', 'Fouet', 'Batteur électrique', 'Grand saladier', 'Maryse', 'Louche'],
  ingredients: [
    { id: 'lait', produit: 'lait', groupe: 'Crème pâtissière', quantite: 500, unite: 'ml' },
    { id: 'jaunes', produit: 'jaunes', groupe: 'Crème pâtissière', quantite: 5, unite: 'piece' },
    { id: 'fecule', produit: 'fecule-pomme-de-terre', groupe: 'Crème pâtissière', quantite: 40, unite: 'g' },
    { id: 'sucre', produit: 'sucre', groupe: 'Crème pâtissière', quantite: 90, unite: 'g' },
    { id: 'grand-marnier', produit: 'grand-marnier', groupe: 'Crème pâtissière', quantite: 60, unite: 'ml' },
    { id: 'blancs', produit: 'blancs', groupe: 'Soufflé', quantite: 8, unite: 'piece' },
    { id: 'sucre-blancs', produit: 'sucre', groupe: 'Soufflé', quantite: 50, unite: 'g', preparation: 'pour serrer les blancs' },
    { id: 'beurre', pourMoule: true, produit: 'beurre', nom: 'Beurre', groupe: 'Ramequins', quantite: null, mesure: 'un peu', preparation: 'pommade' },
    { id: 'sucre-ramequins', produit: 'sucre', groupe: 'Ramequins', quantite: 20, unite: 'g' },
    { id: 'sucre-glace', produit: 'sucre-glace', groupe: 'Service', quantite: null, mesure: 'un peu' },
    { id: 'grand-marnier-service', produit: 'grand-marnier', groupe: 'Service', quantite: null, mesure: 'selon le goût', facultatif: true },
  ],
  etapes: [
    {
      titre: 'Mélanger les jaunes', phase: 'preparation', ingredients: ['jaunes', 'sucre', 'fecule'],
      texte: 'Battre les jaunes avec le sucre et la fécule.', signe: 'le mélange est lisse, sans grumeaux.',
    },
    {
      titre: 'Cuire la crème pâtissière', phase: 'cuisson', ingredients: ['lait'], durees: [{ nom: 'Dès l\'ébullition, en remuant', minutes: 2 }],
      texte: 'Faire bouillir le lait et le verser sur les jaunes en fouettant. Remettre le tout dans la casserole et cuire sans cesser de mélanger.',
      signe: 'la crème est épaisse et lisse.',
    },
    {
      titre: 'Refroidir et parfumer', phase: 'repos', ingredients: ['grand-marnier'],
      texte: 'Laisser refroidir la crème, puis y incorporer le Grand Marnier.',
    },
    {
      titre: 'Préparer les ramequins', phase: 'preparation', ingredients: ['beurre', 'sucre-ramequins'], temperature: { valeur: 190, lieu: 'Four, à préchauffer' },
      texte: 'Beurrer les ramequins au pinceau, de bas en haut. Les tapisser de sucre et retirer l\'excédent. Allumer le four.',
    },
    {
      titre: 'Monter les blancs', phase: 'preparation', ingredients: ['blancs', 'sucre-blancs'],
      texte: 'Monter les blancs au batteur, puis ajouter le sucre pour les serrer.', signe: 'les blancs sont fermes et brillants.',
    },
    {
      titre: 'Mélanger et remplir', phase: 'preparation', ingredients: [],
      texte: 'Assouplir la crème avec une petite part des blancs, puis incorporer le reste en soulevant la masse. Remplir les ramequins à la louche et essuyer le bord avec le pouce.',
      signe: 'l\'appareil est lisse et onctueux, sans grumeaux.',
    },
    {
      titre: 'Cuire et servir aussitôt', phase: 'cuisson', ingredients: ['sucre-glace', 'grand-marnier-service'], durees: [{ nom: 'Environ', minutes: 10 }], temperature: { valeur: 190, lieu: 'Four' },
      texte: 'Enfourner sans ouvrir la porte pendant la cuisson. À la sortie, poudrer de sucre glace, ajouter un peu de Grand Marnier si on le souhaite, et servir immédiatement.',
      signe: 'les soufflés ont bien monté et le dessus est doré.',
    },
  ],
  vigilance: [
    'Un soufflé n\'attend pas : il retombe en quelques instants. Le cuire au dernier moment.',
    'Erreur fréquente : ouvrir le four pendant la cuisson. Les soufflés retombent.',
    'Erreur fréquente : laisser du beurre ou de l\'appareil sur le bord. Le soufflé monte de travers.',
    'Erreur fréquente : incorporer les blancs à une crème chaude ou en les écrasant. Ils perdent leur air.',
    'L\'alcool ne s\'évapore pas entièrement à la cuisson.',
  ],
  substitutions: [
    { ingredient: 'fecule', par: 'maïzena, à poids égal', limites: 'La tenue est proche : la seconde source l\'utilise.', allergenes: [] },
  ],
  conservation: { refrigerateur: 'Le soufflé cuit ne se garde pas. La crème pâtissière seule : 24 h, avant d\'ajouter les blancs.' },
  notes: [
    'La source ne donne pas la taille des ramequins. À titre de repère, Meilleur du Chef en prend de 11 cm de diamètre et 7 cm de haut, pour une recette sans crème pâtissière.',
    'L\'école Cours de cuisine Paris cuit 8 min à 180 °C. Pour 4 personnes, elle met 350 g de lait, 80 g de jaunes, 200 g de blancs, 130 g de sucre, 40 g de maïzena, 5 cl de Grand Marnier et un zeste d\'orange.',
  ],
  sources: [
    { titre: 'Soufflé au Grand Marnier, recette du chef Émeric Corbon', auteur: 'Gault&Millau', url: 'https://fr.gaultmillau.com/fr/news/109-la-recette-d-emeric-corbon-le-jas' },
    { titre: 'Soufflé au Grand Marnier', auteur: 'Cours de cuisine Paris', url: 'https://www.cours-de-cuisine-paris.fr/recettes/souffle-grand-marnier-orange' },
    { titre: 'Soufflé à l\'orange et Grand-Marnier (ramequins)', auteur: 'Meilleur du Chef', url: 'https://www.meilleurduchef.com/fr/recette/souffle-grand-marnier.html' },
  ],
}
