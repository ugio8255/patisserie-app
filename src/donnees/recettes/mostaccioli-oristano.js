export default {
  id: 'mostaccioli-oristano', nom: 'Mostaccioli d\'Oristano', statut: 'validee',
  categories: ['patisserie-italienne'], etiquettes: ['Sardaigne', 'mostaccoli', 'mustazzolos', 'biscuits', 'citron', 'cannelle', 'Noël', 'sans œufs'], difficulte: 'moyenne',
  temps: { preparation: 45, cuisson: 15, repos: 2880, plus: ['refroidissement', 'séchage du glaçage'] }, // repos : levée 48 h
  portions: 2, rendement: { nom: 'demi-fournée', pluriel: 'demi-fournées', pas: 1, max: 8, texte: '2 demi-fournées, soit 500 g de farine en tout' },
  ustensiles: ['Grand saladier', 'Petit bol', 'Râpe fine', 'Linge humide', 'Rouleau', 'Roulette à pizza, ou emporte-pièce en losange', 'Plaques et papier cuisson', 'Petite casserole', 'Fouet', 'Pinceau', 'Boîte hermétique'],
  ingredients: [
    { id: 'farine', produit: 'farine', nom: 'Farine 00 ou T45', groupe: 'Pâte', quantite: 500, unite: 'g' },
    { id: 'sucre', produit: 'sucre', groupe: 'Pâte', quantite: 500, unite: 'g' },
    { id: 'levure', produit: 'levure-boulangere', nom: 'Levure boulangère fraîche', groupe: 'Pâte', quantite: 20, unite: 'g' },
    { id: 'eau', produit: 'eau', nom: 'Eau tiède', groupe: 'Pâte', quantite: null, mesure: 'quantité non donnée', preparation: 'à verser peu à peu' },
    { id: 'citron', produit: 'citrons', nom: 'Citron non traité', groupe: 'Pâte', quantite: 1, unite: 'piece', preparation: 'le zeste râpé' },
    { id: 'bicarbonate', produit: 'bicarbonate', groupe: 'Pâte', quantite: 1, unite: 'cac' },
    { id: 'cannelle', produit: 'cannelle', nom: 'Cannelle en poudre', groupe: 'Pâte', quantite: 1, unite: 'cac' },
    { id: 'farine-plan', produit: 'farine', nom: 'Farine', groupe: 'Pâte', quantite: null, mesure: 'un peu', preparation: 'pour le plan de travail' },
    { id: 'sucre-glace', produit: 'sucre-glace', groupe: 'Glaçage', quantite: 250, unite: 'g' },
    { id: 'eau-glacage', produit: 'eau', nom: 'Eau', groupe: 'Glaçage', quantite: 40, unite: 'ml' },
  ],
  etapes: [
    {
      titre: 'Mélanger les poudres', phase: 'preparation', ingredients: ['farine', 'sucre', 'bicarbonate', 'cannelle', 'citron'],
      texte: 'Réunir dans un grand saladier la farine, le sucre, le bicarbonate, la cannelle et le zeste râpé.',
    },
    {
      titre: 'Faire la pâte', phase: 'preparation', ingredients: ['levure', 'eau'],
      texte: 'Délayer la levure dans un peu d\'eau tiède et la verser dans le saladier. Pétrir à la main en ajoutant l\'eau peu à peu, juste assez pour lier la pâte.',
      signe: 'la pâte est homogène et un peu collante.',
    },
    {
      titre: 'Laisser lever au frais', phase: 'repos', ingredients: [], durees: [{ minutes: 2880 }],
      texte: 'Couvrir d\'un linge humide et laisser lever dans un endroit frais. Humidifier de nouveau le linge s\'il sèche.',
      signe: 'des bulles apparaissent dans la pâte. Elle ne double pas forcément.',
    },
    {
      titre: 'Étaler et découper', phase: 'preparation', ingredients: ['farine-plan'], temperature: { valeur: 180, lieu: 'Four, à préchauffer' },
      texte: 'Allumer le four. Étaler la pâte au rouleau à un demi-centimètre d\'épaisseur, sur un plan fariné. Découper des losanges à la roulette et les poser, espacés, sur du papier cuisson.',
    },
    {
      titre: 'Cuire', phase: 'cuisson', ingredients: [], durees: [{ nom: 'Par plaque', minutes: 15 }], temperature: { valeur: 180, lieu: 'Four' },
      texte: 'Enfourner dans le four chaud.',
      signe: 'les biscuits sont légèrement dorés, et encore tendres.',
    },
    {
      titre: 'Refroidir', phase: 'repos', ingredients: [],
      texte: 'Laisser refroidir les biscuits, puis enlever au pinceau la farine qui reste dessus.',
    },
    {
      titre: 'Faire le glaçage', phase: 'preparation', ingredients: ['eau-glacage', 'sucre-glace'],
      texte: 'Chauffer l\'eau presque jusqu\'à ébullition. La verser sur le sucre glace et fouetter.',
      signe: 'le glaçage est lisse, sans grumeaux, et ne coule pas des biscuits.',
    },
    {
      titre: 'Glacer', phase: 'repos', ingredients: [],
      texte: 'Passer le glaçage au pinceau sur les biscuits froids, en couche fine. Laisser sécher.',
      signe: 'le glaçage est blanc, sec au toucher.',
    },
  ],
  vigilance: [
    'Erreur fréquente : verser trop d\'eau dans la pâte. Le sucre la ramollit encore pendant la levée, et elle devient impossible à étaler.',
    'Erreur fréquente : une eau trop chaude, qui tue la levure.',
    'Erreur fréquente : écourter la levée. C\'est elle qui donne le moelleux et le parfum.',
    'Erreur fréquente : trop cuire. Les biscuits durcissent en refroidissant.',
  ],
  substitutions: [
    { ingredient: 'levure', par: 'levain frais, 30 g pour 500 g de farine', limites: 'Méthode longue donnée par Oubliette Magazine : deux pâtes successives, puis 15 à 30 jours de repos.', allergenes: ['gluten'] },
    { ingredient: 'eau-glacage', par: 'blanc d\'œuf pasteurisé', limites: 'Glaçage blanc classique, cité sans quantités par une autre recette. Les biscuits contiennent alors de l\'œuf.', allergenes: ['oeufs'] },
  ],
  conservation: { temperatureAmbiante: 'Plusieurs jours en boîte hermétique, à l\'abri de l\'humidité. Aucune source ne donne de durée précise pour une fabrication maison.' },
  notes: [
    'Pas de miel, d\'amandes ni d\'orange : la fiche officielle de la Région Sardaigne décrit un biscuit au citron et à la cannelle, et les recettes d\'Oristano retenues la confirment.',
    'La recette des quantités ne donne ni l\'eau de la pâte, ni l\'épaisseur, ni le nombre de biscuits. Le demi-centimètre vient de Sapere + Sapori. La fiche de la Région parle de losanges d\'environ 25 g.',
    'La préparation de 45 min vient de L\'Unione Sarda ; la recette des quantités annonce 10 min.',
    'Sapere + Sapori prend aussi 500 g de farine et 500 g de sucre, mais une demi-cuillère à soupe de bicarbonate, 150 g de sucre glace, et cuit 20 min à 160 °C.',
    'À l\'origine, la pâte repose de 15 à 30 jours et le glaçage est un sirop cuit, passé bouillant au pinceau.',
    'Une version ancienne aux amandes, noisettes, raisins secs et orange existe aussi. C\'est une autre recette, proche des papassini.',
  ],
  sources: [
    { titre: 'Mostaccioli oristanesi (en italien)', auteur: 'In Cucina con Ramy, blog Cookaround', url: 'https://blog.cookaround.com/ilmondodiramyfood/ricetta-mostaccioli-oristanesi/' },
    { titre: 'I dolci di Natale sardi (en italien)', auteur: 'L\'Unione Sarda', url: 'https://www.unionesarda.it/bella-sardegna/ricette-sarde/i-dolci-di-natale-sardi-ecco-quelli-piu-famosi-e-gustosi-r3d21vzg' },
    { titre: 'Mostaccioli, fiche des produits traditionnels, page 78 (PDF, en italien)', auteur: 'Région autonome de Sardaigne', url: 'https://files.regione.sardegna.it/squidex/api/assets/redazionaleras/118166ef-15a1-4eba-969d-cf1c87123b8f/7.-schede-categoria-paste-fresche-e-prodotti-della-panetteria-della-pasticceria-della-biscotteria-e-della-confetteria.pdf' },
    { titre: 'I mostaccioli di Oristano (en italien)', auteur: 'Sapere + Sapori', url: 'https://saperesapori.substack.com/p/i-mostaccioli-di-oristano' },
    { titre: 'Mostaccioli : storia, curiosità e ricetta (méthode longue, en italien)', auteur: 'Oubliette Magazine', url: 'https://oubliettemagazine.com/2026/02/23/mostaccioli-storia-curiosita-e-ricetta-degli-antichi-dolci-della-vendemmia/' },
  ],
}
