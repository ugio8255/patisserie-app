import { sel } from './commun.js'

export default {
  id: 'papassini', nom: 'Papassini', statut: 'validee',
  categories: ['patisserie-italienne'], etiquettes: ['Sardaigne', 'pabassinas', 'biscuits', 'Toussaint', 'Noël', 'raisins secs'], difficulte: 'facile',
  temps: { preparation: 15, cuisson: [13, 15], repos: [430, 490], plus: ['refroidissement'] }, // repos : trempage 10 + séchage du glaçage 7 à 8 h
  portions: 90, rendement: { nom: 'biscuit', pluriel: 'biscuits', pas: 10, max: 360, texte: '90 biscuits de 3 × 5 cm' },
  ustensiles: ['Petit bol', 'Grand saladier', 'Couteau', 'Râpe fine', 'Rouleau', 'Emporte-pièce en losange de 3 × 5 cm, ou couteau', 'Plaques et papier cuisson', 'Fouet', 'Grille', 'Boîte en métal'],
  ingredients: [
    { id: 'farine', produit: 'farine', nom: 'Farine 00 ou T45', groupe: 'Pâte', quantite: 1000, unite: 'g' },
    { id: 'saindoux', produit: 'saindoux', groupe: 'Pâte', quantite: 300, unite: 'g' },
    { id: 'sucre', produit: 'sucre', groupe: 'Pâte', quantite: 250, unite: 'g' },
    { id: 'levure', produit: 'levure-chimique', groupe: 'Pâte', quantite: 20, unite: 'g' },
    { ...sel, groupe: 'Pâte', quantite: 10, unite: 'g' },
    { id: 'oeufs', produit: 'oeufs', groupe: 'Pâte', quantite: [5, 6], unite: 'piece' },
    { id: 'zeste', produit: 'oranges', nom: 'Orange non traitée', groupe: 'Pâte', quantite: 1, unite: 'piece', preparation: 'le zeste râpé' },
    { id: 'raisins', produit: 'raisins-secs', groupe: 'Garniture', quantite: 200, unite: 'g' },
    { id: 'vin', produit: 'vernaccia', groupe: 'Garniture', quantite: 20, unite: 'g', preparation: 'pour tremper les raisins' },
    { id: 'amandes', produit: 'amandes', groupe: 'Garniture', quantite: 200, unite: 'g', preparation: 'déjà grillées' },
    { id: 'noix', produit: 'noix', nom: 'Cerneaux de noix', groupe: 'Garniture', quantite: 100, unite: 'g', preparation: 'déjà grillés' },
    { id: 'blanc', produit: 'blancs', nom: 'Blanc d\'œuf pasteurisé', groupe: 'Glaçage', quantite: 20, unite: 'g' },
    { id: 'sucre-glace', produit: 'sucre-glace', groupe: 'Glaçage', quantite: 120, unite: 'g' },
    { id: 'perles', produit: 'perles-sucre', groupe: 'Glaçage', quantite: 100, unite: 'g' },
  ],
  etapes: [
    {
      titre: 'Tremper les raisins', phase: 'repos', ingredients: ['raisins', 'vin'], durees: [{ nom: 'Environ', minutes: 10 }],
      texte: 'Verser le vin sur les raisins secs dans un petit bol et les laisser gonfler.',
    },
    {
      titre: 'Casser les fruits secs', phase: 'preparation', ingredients: ['amandes', 'noix'],
      texte: 'Couper les amandes et les noix grillées en gros éclats.',
    },
    {
      titre: 'Faire la pâte', phase: 'preparation', ingredients: ['farine', 'saindoux', 'sucre', 'levure', 'sel', 'zeste', 'oeufs', { id: 'raisins', mention: 'trempés' }, { id: 'amandes', mention: 'en éclats' }, { id: 'noix', mention: 'en éclats' }],
      texte: 'Réunir la farine, le saindoux, le sucre, la levure, le sel, le zeste, les fruits secs et les raisins. Ajouter les œufs sans les monter. Pétrir doucement, à la main de préférence, pour ne pas écraser les raisins.',
      signe: 'la pâte est souple, mais ferme et sèche au toucher.',
    },
    {
      titre: 'Étaler et découper', phase: 'preparation', ingredients: [], temperature: { valeur: 185, lieu: 'Four, chaleur statique, à préchauffer' },
      texte: 'Allumer le four. Étaler la pâte au rouleau à 1 cm d\'épaisseur. Découper des losanges de 3 × 5 cm, à l\'emporte-pièce ou au couteau, et les poser sur les plaques.',
    },
    {
      titre: 'Cuire', phase: 'cuisson', ingredients: [], durees: [{ nom: 'Par plaque', minutes: [13, 15] }], temperature: { valeur: 185, lieu: 'Four, chaleur statique' },
      texte: 'Enfourner dans le four chaud. En chaleur tournante, régler le four à 175 °C.',
      signe: 'les biscuits vont du blond doré au brun ambré.',
    },
    {
      titre: 'Refroidir', phase: 'repos', ingredients: [],
      texte: 'Laisser refroidir complètement les biscuits, sans les manipuler : chauds, ils se cassent.',
    },
    {
      titre: 'Faire le glaçage', phase: 'preparation', ingredients: ['blanc', 'sucre-glace'],
      texte: 'Fouetter le blanc d\'œuf et le sucre glace.',
      signe: 'le glaçage est lisse et assez épais pour ne pas couler des biscuits.',
    },
    {
      titre: 'Glacer et décorer', phase: 'repos', ingredients: ['perles'], durees: [{ nom: 'Séchage', minutes: [420, 480] }],
      texte: 'Étaler le glaçage sur les biscuits froids et parsemer aussitôt de perles colorées, avant qu\'il sèche. Laisser sécher sur une grille.',
      signe: 'le glaçage est dur et ne colle plus.',
    },
  ],
  vigilance: [
    'Erreur fréquente : glacer des biscuits encore chauds. Le glaçage coule et les biscuits se cassent.',
    'Erreur fréquente : attendre pour mettre les perles. Sur un glaçage sec, elles ne tiennent pas.',
    'Erreur fréquente : ajouter du liquide trop vite. Si la pâte reste vraiment trop sèche, la source ajoute un œuf de plus.',
    'Le glaçage n\'est pas cuit : prendre du blanc d\'œuf pasteurisé, comme la source.',
  ],
  substitutions: [
    { ingredient: 'saindoux', par: 'beurre', limites: 'Admis par les deux recettes de GialloZafferano. Le goût change et les biscuits contiennent alors du lait.', allergenes: ['lait'] },
    { ingredient: 'vin', par: 'eau tiède', limites: 'Égoutter et presser les raisins. Le parfum du vin disparaît.', allergenes: [] },
  ],
  conservation: {
    temperatureAmbiante: 'Une semaine en boîte en métal, une fois le glaçage bien sec.',
    congelation: 'Possible une fois les biscuits refroidis. La source ne donne pas de durée.',
  },
  notes: [
    'C\'est la version « classique » de la pâtisserie Tesi, à Macomer : les œufs y remplacent l\'eau et il n\'y a pas d\'anis. Sa version « traditionnelle » est sans œuf, avec environ 280 g d\'eau et 25 graines d\'anis.',
    'La préparation de 15 min est celle de la source, pour sa version traditionnelle. Compter nettement plus pour façonner et glacer 90 biscuits, et plusieurs plaques à cuire.',
    'La source ne dit pas comment griller les fruits secs. Une recette de GialloZafferano passe ses amandes 5 min au four à 180 °C.',
    'Le temps de séchage et la conservation en boîte viennent d\'une autre recette de GialloZafferano. Elle étale la pâte à 6 ou 7 mm et cuit 20 min à 170 °C.',
    'La fiche officielle de la Région Sardaigne cite aussi du vin cuit (sapa), du lait et de la margarine, sans quantités, et cuit 15 min à 200 °C.',
    'Le losange est la forme typique ; il en existe aussi d\'ovales et de rectangulaires.',
  ],
  sources: [
    { titre: 'Papassini in Sardegna, recettes de la Pasticceria Tesi de Macomer (en italien)', auteur: 'Scatti di Gusto', url: 'https://www.scattidigusto.it/papassini-ricetta-tradizionale-del-dolce-della-sardegna' },
    { titre: 'Papassìnos, fiche des produits traditionnels, page 107 (PDF, en italien)', auteur: 'Région autonome de Sardaigne', url: 'https://files.regione.sardegna.it/squidex/api/assets/redazionaleras/118166ef-15a1-4eba-969d-cf1c87123b8f/7.-schede-categoria-paste-fresche-e-prodotti-della-panetteria-della-pasticceria-della-biscotteria-e-della-confetteria.pdf' },
    { titre: 'Papassini sardi, séchage et conservation (en italien)', auteur: 'Il chicco di mais, blog GialloZafferano', url: 'https://blog.giallozafferano.it/ilchiccodimais/papassini-o-pabassinos-ricetta-sarda/' },
    { titre: 'Papassini sardi, amandes grillées (en italien)', auteur: 'Cuochi in progress, blog GialloZafferano', url: 'https://blog.giallozafferano.it/cuochinprogress/ricetta-papassini-sardi/' },
  ],
}
