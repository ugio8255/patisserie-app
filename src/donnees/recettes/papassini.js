export default {
  id: 'papassini', nom: 'Papassini', statut: 'validee',
  categories: ['patisserie-italienne'], etiquettes: ['Sardaigne', 'pabassinas', 'biscuits', 'Toussaint', 'Noël', 'recette familiale'], difficulte: 'facile',
  temps: { preparation: 15, cuisson: 20, repos: 180, plus: ['refroidissement'] }, // repos : froid 2 h + séchage du glaçage 1 h
  portions: 2, rendement: { nom: 'demi-fournée', pluriel: 'demi-fournées', pas: 1, max: 8, texte: '2 demi-fournées, soit 1 kg de farine en tout' },
  ustensiles: ['Poêle', 'Petite casserole', 'Très grand saladier', 'Fouet', 'Verre', 'Tamis', 'Rouleau', 'Emporte-pièce en losange, ou couteau', 'Plaques et papier cuisson', 'Bol', 'Petite cuillère ou couteau à beurre', 'Boîte en métal'],
  ingredients: [
    { id: 'farine', produit: 'farine', nom: 'Farine', groupe: 'Pâte', quantite: 1000, unite: 'g' },
    { id: 'oeufs', produit: 'oeufs', groupe: 'Pâte', quantite: 4, unite: 'piece' },
    { id: 'sucre', produit: 'sucre', groupe: 'Pâte', quantite: 400, unite: 'g' },
    { id: 'saindoux', produit: 'saindoux', groupe: 'Pâte', quantite: 400, unite: 'g', preparation: 'fondu' },
    { id: 'raisins', produit: 'raisins-secs', nom: 'Raisins secs sultanines', groupe: 'Pâte', quantite: 300, unite: 'g' },
    { id: 'noix', produit: 'noix', groupe: 'Pâte', quantite: 300, unite: 'g', preparation: 'hachées' },
    { id: 'amandes', produit: 'amandes', nom: 'Amandes douces', groupe: 'Pâte', quantite: 300, unite: 'g', preparation: 'hachées et grillées à la poêle' },
    { id: 'vin', produit: 'vin-blanc', groupe: 'Pâte', quantite: 1, unite: 'verre', preparation: 'contenance du verre non donnée' },
    { id: 'liqueur', produit: 'liqueur-anis', groupe: 'Pâte', quantite: 1, unite: 'verre', preparation: 'contenance du verre non donnée' },
    { id: 'graines', produit: 'graines-anis', groupe: 'Pâte', quantite: 25, unite: 'graine', preparation: 'non chiffré dans la vidéo : quantité de la pâtisserie Tesi' },
    { id: 'levure', produit: 'levure-chimique', groupe: 'Pâte', quantite: 1, unite: 'sachet', preparation: 'poids du sachet non donné' },
    { id: 'farine-plan', produit: 'farine', nom: 'Farine', groupe: 'Pâte', quantite: null, mesure: 'un peu', preparation: 'pour le plan de travail' },
    { id: 'sucre-glace', produit: 'sucre-glace', groupe: 'Glaçage', quantite: 120, unite: 'g', preparation: 'non chiffré dans la vidéo : quantité de la pâtisserie Tesi' },
    { id: 'sambuca', produit: 'sambuca', groupe: 'Glaçage', quantite: null, mesure: 'quantité non donnée', preparation: 'à verser en filet' },
    { id: 'perles', produit: 'perles-sucre', nom: 'Perles de sucre argentées ou colorées', groupe: 'Glaçage', quantite: 100, unite: 'g', preparation: 'non chiffré dans la vidéo : quantité de la pâtisserie Tesi' },
  ],
  etapes: [
    {
      titre: 'Griller les amandes', phase: 'cuisson', ingredients: ['amandes'],
      texte: 'Griller les amandes hachées à la poêle, en remuant, puis les mettre de côté.',
      signe: 'les amandes sont blondes et parfumées.',
    },
    {
      titre: 'Battre les œufs et le sucre', phase: 'preparation', ingredients: ['oeufs', 'sucre'],
      texte: 'Dans un très grand saladier, mélanger au fouet les œufs et le sucre, sans s\'arrêter.',
    },
    {
      titre: 'Ajouter le saindoux et les fruits secs', phase: 'preparation', ingredients: ['saindoux', 'noix', { id: 'amandes', mention: 'grillées' }, 'raisins'],
      texte: 'Verser le saindoux fondu en mélangeant. Ajouter les noix, puis les amandes, puis les raisins, en mélangeant chaque fois.',
    },
    {
      titre: 'Ajouter le vin et l\'anis', phase: 'preparation', ingredients: ['vin', 'liqueur', 'graines'],
      texte: 'Verser le vin blanc et la liqueur d\'anis, puis les graines d\'anis. Mélanger encore.',
    },
    {
      titre: 'Ajouter la farine et la levure', phase: 'preparation', ingredients: ['farine', 'levure'],
      texte: 'Tamiser la farine peu à peu sur la pâte en mélangeant, puis ajouter la levure.',
      signe: 'la pâte est compacte.',
    },
    {
      titre: 'Laisser reposer au froid', phase: 'repos', ingredients: [], durees: [{ nom: 'Environ', minutes: 120 }],
      texte: 'Mettre la pâte au réfrigérateur.',
      signe: 'la pâte est assez ferme pour s\'étaler.',
    },
    {
      titre: 'Étaler et découper', phase: 'preparation', ingredients: ['farine-plan'], temperature: { valeur: 180, lieu: 'Four, à préchauffer' },
      texte: 'Allumer le four. Travailler la pâte à la main sur un plan fariné, puis l\'étaler au rouleau à 1 ou 2 cm d\'épaisseur. Découper des losanges et les poser sur les plaques.',
    },
    {
      titre: 'Cuire', phase: 'cuisson', ingredients: [], durees: [{ nom: 'Par plaque', minutes: 20 }], temperature: { valeur: 180, lieu: 'Four' },
      texte: 'Enfourner les biscuits.',
      signe: 'les biscuits vont du blond doré au brun ambré.',
    },
    {
      titre: 'Refroidir', phase: 'repos', ingredients: [],
      texte: 'Laisser refroidir complètement les biscuits, sans les manipuler : chauds, ils se cassent.',
    },
    {
      titre: 'Faire le glaçage', phase: 'preparation', ingredients: ['sucre-glace', 'sambuca'],
      texte: 'Mélanger le sucre glace en versant la sambuca en filet, peu à la fois. S\'arrêter dès que la texture convient.',
      signe: 'le glaçage est homogène et assez épais pour ne pas couler.',
    },
    {
      titre: 'Glacer et décorer', phase: 'repos', ingredients: ['perles'], durees: [{ nom: 'Séchage, environ', minutes: 60 }],
      texte: 'Étaler le glaçage sur les biscuits froids, à la petite cuillère ou au couteau à beurre. Parsemer de perles avant qu\'il durcisse, puis laisser sécher.',
      signe: 'le glaçage est dur et ne colle plus.',
    },
  ],
  vigilance: [
    'Erreur fréquente : glacer des biscuits encore chauds. Le glaçage coule et les biscuits se cassent.',
    'Erreur fréquente : attendre pour mettre les perles. Sur un glaçage sec, elles ne tiennent pas.',
    'Erreur fréquente : verser trop de sambuca d\'un coup. Le glaçage devient liquide ; rajouter alors du sucre glace.',
    'Le glaçage contient de l\'alcool qui n\'est pas cuit : ne pas en donner aux enfants.',
  ],
  substitutions: [
    { ingredient: 'saindoux', par: 'beurre', limites: 'Proposé par Il chicco di mais. Le goût change et les biscuits contiennent alors du lait.', allergenes: ['lait'] },
    { ingredient: 'sambuca', par: 'blanc d\'œuf pasteurisé', limites: 'Glaçage de la pâtisserie Tesi, sans alcool : 20 g de blanc pour 120 g de sucre glace.', allergenes: ['oeufs'] },
  ],
  conservation: {
    temperatureAmbiante: 'Une semaine en boîte en métal, une fois le glaçage bien sec.',
    congelation: 'Possible une fois les biscuits refroidis. Aucune durée n\'est donnée.',
  },
  notes: [
    'Les quantités et la méthode viennent de la vidéo. Elle ne donne ni le nombre de biscuits, ni leur taille, ni le temps pour griller les amandes, ni le mode du four.',
    'La vidéo ne chiffre ni les graines d\'anis ni le glaçage. Les 25 graines, 120 g de sucre glace et 100 g de perles sont ceux de la pâtisserie Tesi, à Macomer, aussi pour 1 kg de farine.',
    'Le verre et le sachet ne sont convertis par aucune source. Pour 1 kg de farine, la pâtisserie Tesi met 20 g de levure chimique.',
    'Le temps de préparation de 15 min vient de la pâtisserie Tesi. Compter nettement plus pour façonner et glacer toute la fournée, et plusieurs plaques à cuire.',
    'La pâtisserie Tesi fait des losanges de 3 × 5 cm sur 1 cm d\'épaisseur, cuits 13 à 15 min à 185 °C, ou à 175 °C en chaleur tournante. Elle trempe les raisins 10 min dans du vin ; la vidéo ne les trempe pas.',
    'La fiche officielle de la Région Sardaigne cuit 15 min à 200 °C. Elle ne donne pas de quantités.',
    'Le losange est la forme typique ; il en existe aussi d\'ovales et de rectangulaires.',
  ],
  sources: [
    { titre: 'Pabassinas sarde fatte in casa (vidéo, en italien)', auteur: 'D22 Football & Gaming, YouTube', url: 'https://www.youtube.com/watch?v=-ofutBD2XhA' },
    { titre: 'Papassini in Sardegna, recettes de la Pasticceria Tesi de Macomer (en italien)', auteur: 'Scatti di Gusto', url: 'https://www.scattidigusto.it/papassini-ricetta-tradizionale-del-dolce-della-sardegna' },
    { titre: 'Papassìnos, fiche des produits traditionnels, page 107 (PDF, en italien)', auteur: 'Région autonome de Sardaigne', url: 'https://files.regione.sardegna.it/squidex/api/assets/redazionaleras/118166ef-15a1-4eba-969d-cf1c87123b8f/7.-schede-categoria-paste-fresche-e-prodotti-della-panetteria-della-pasticceria-della-biscotteria-e-della-confetteria.pdf' },
    { titre: 'Papassini sardi, conservation et formes (en italien)', auteur: 'Il chicco di mais, blog GialloZafferano', url: 'https://blog.giallozafferano.it/ilchiccodimais/papassini-o-pabassinos-ricetta-sarda/' },
  ],
}
