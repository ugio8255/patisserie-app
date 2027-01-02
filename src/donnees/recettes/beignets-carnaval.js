import { sel } from './commun.js'

export default {
  id: 'beignets-carnaval', nom: 'Beignets de carnaval', statut: 'validee',
  categories: ['fetes'], etiquettes: ['Alsace', 'Fasnachtskiechle', 'Mardi gras', 'pâte levée', 'friture'], difficulte: 'facile',
  temps: { preparation: 20, cuisson: 6, repos: [30, 45] }, // cuisson : valeur de la source
  portions: 20, rendement: { nom: 'beignet', pluriel: 'beignets', pas: 1, max: 120, texte: 'une vingtaine de beignets de 6 cm' },
  ustensiles: ['Grand saladier', 'Cuillère en bois', 'Rouleau', 'Emporte-pièce ou verre de 6 cm', 'Plaque et papier sulfurisé', 'Casserole profonde ou friteuse', 'Thermomètre de cuisson', 'Écumoire', 'Papier absorbant'],
  ingredients: [
    { id: 'lait', produit: 'lait', groupe: 'Pâte', quantite: 200, unite: 'ml', preparation: 'tiède, 37 °C au plus' },
    { id: 'levure', produit: 'levure-boulangere', nom: 'Levure boulangère fraîche', groupe: 'Pâte', quantite: 21, unite: 'g', preparation: 'un demi-cube de 42 g pour 20 beignets' },
    { id: 'farine', produit: 'farine', nom: 'Farine', groupe: 'Pâte', quantite: 500, unite: 'g' },
    { ...sel, groupe: 'Pâte', quantite: 1, unite: 'cac' },
    { id: 'sucre', produit: 'sucre', groupe: 'Pâte', quantite: 40, unite: 'g' },
    { id: 'oeuf', produit: 'oeufs', nom: 'Œuf entier', groupe: 'Pâte', quantite: 1, unite: 'piece' },
    { id: 'beurre', produit: 'beurre', nom: 'Beurre', groupe: 'Pâte', quantite: 100, unite: 'g', preparation: 'mou, non fondu' },
    { id: 'kirsch', produit: 'kirsch', groupe: 'Pâte', quantite: 1, unite: 'cas', facultatif: true },
    { id: 'farine-plan', produit: 'farine', nom: 'Farine', groupe: 'Façonnage et cuisson', quantite: null, mesure: 'un peu', preparation: 'pour le plan de travail' },
    { id: 'huile', produit: 'huile-friture', groupe: 'Façonnage et cuisson', quantite: 1, unite: 'l' },
    { id: 'sucre-glace', produit: 'sucre-glace', groupe: 'Façonnage et cuisson', quantite: null, mesure: 'un peu', preparation: 'ou un mélange de sucre et de cannelle' },
  ],
  etapes: [
    {
      titre: 'Délayer la levure', phase: 'preparation', ingredients: ['lait', 'levure'],
      texte: 'Délayer la levure dans le lait à peine tiède, jamais chaud.',
    },
    {
      titre: 'Pétrir', phase: 'preparation', ingredients: ['farine', 'sel', 'sucre', 'oeuf', 'kirsch', 'beurre'],
      texte: 'Creuser la farine en fontaine. Y mettre le sel, le sucre, l\'œuf, le lait à la levure et le beurre, avec le kirsch si vous en mettez. Mélanger à la cuillère, puis pétrir quelques minutes.',
      signe: 'la pâte est souple et homogène.',
    },
    {
      titre: 'Étaler et découper', phase: 'preparation', ingredients: ['farine-plan'],
      texte: 'Étaler la pâte à 5 mm environ sur un plan fariné. Découper des cercles de 6 cm et les poser sur des plaques couvertes de papier sulfurisé.',
    },
    {
      titre: 'Laisser lever', phase: 'repos', ingredients: [], durees: [{ minutes: [30, 45] }], temperature: { valeur: 35, lieu: 'Four tiède, ou près d\'une source de chaleur' },
      texte: 'Laisser lever les beignets dans un endroit tiède.',
      signe: 'les beignets sont bien gonflés.',
    },
    {
      titre: 'Frire', phase: 'cuisson', ingredients: ['huile'], temperature: { valeur: 170, lieu: 'Huile' },
      texte: 'Plonger quelques beignets à la fois dans l\'huile chaude. Les retourner à mi-cuisson et les sortir dès qu\'ils sont dorés.',
      signe: 'les beignets sont gonflés et dorés des deux côtés.',
    },
    {
      titre: 'Égoutter et sucrer', phase: 'preparation', ingredients: ['sucre-glace'],
      texte: 'Poser les beignets sur du papier absorbant, puis les poudrer de sucre glace ou les rouler dans le sucre à la cannelle.',
    },
  ],
  vigilance: [
    'L\'huile est très chaude : ne jamais la quitter des yeux et frire par petites fournées. En cas de feu, couvrir et ne jamais verser d\'eau.',
    'Erreur fréquente : un lait trop chaud, qui tue la levure. Les beignets ne gonflent pas.',
    'Erreur fréquente : frire dans une huile tiède. Un bout de pâte jeté dedans doit aussitôt crépiter.',
    'Si la pâte colle trop, ajouter un peu de farine, sans la rendre ferme.',
  ],
  substitutions: [
    { ingredient: 'kirsch', par: 'une cuillère à café d\'extrait de vanille', limites: 'Le parfum change, pas la levée.', allergenes: [] },
  ],
  conservation: { temperatureAmbiante: 'Les sources ne donnent pas de durée : les manger de préférence le jour même.' },
  notes: [
    'La source des quantités ne donne ni la température de l\'huile, ni le temps de friture par fournée. Les 170 °C viennent de 750g ; le temps reste à juger à la couleur.',
    '750g prend 530 g de farine, 250 ml de lait, 2 œufs, 75 g de beurre et 20 g de levure, pour 40 beignets.',
  ],
  sources: [
    { titre: 'Beignets de carnaval alsaciens (Fàsnàchtskiechle)', auteur: 'Je vais vous cuisiner', url: 'https://jevaisvouscuisiner.com/beignets-de-carnaval-alsaciens-fasnachtskiechle/01/2020/' },
    { titre: 'Beignets de carnaval d\'Alsace, les Fasenachtskiechle', auteur: '750g', url: 'https://www.750g.com/beignets-de-carnaval-dalsace-les-fasenachtskiechle-r41886.htm' },
  ],
}
