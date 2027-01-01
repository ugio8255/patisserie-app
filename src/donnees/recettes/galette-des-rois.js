import { etapesCreme } from './commun.js'

export default {
  id: 'galette-des-rois', nom: 'Galette des rois à la frangipane', statut: 'validee',
  categories: ['fetes'], etiquettes: ['Épiphanie', 'pâte feuilletée', 'crème d\'amande'], difficulte: 'moyenne',
  temps: { preparation: 55, cuisson: [40, 45], repos: 90, plus: ['refroidissement'] }, // cuisson : crème 5 + four ; repos : frangipane 30 + galette 60
  portions: 8, rendement: { nom: 'part', pluriel: 'parts', pas: 8, max: 48, texte: '1 galette de 26 à 28 cm, 8 parts' }, // par galette entière
  ustensiles: ['Plaque et papier cuisson', 'Casserole', 'Fouet', 'Saladier', 'Spatule', 'Film alimentaire', 'Pinceau', 'Couteau pointu'],
  ingredients: [
    { id: 'lait', produit: 'lait', nom: 'Lait entier', groupe: 'Crème pâtissière', quantite: 125, unite: 'ml' },
    { id: 'jaune', produit: 'jaunes', nom: 'Jaune d\'œuf', groupe: 'Crème pâtissière', quantite: 1, unite: 'piece' },
    { id: 'sucre-creme', produit: 'sucre', groupe: 'Crème pâtissière', quantite: 25, unite: 'g' },
    { id: 'maizena', produit: 'fecule', nom: 'Maïzena', groupe: 'Crème pâtissière', quantite: 10, unite: 'g' },
    { id: 'beurre', produit: 'beurre', nom: 'Beurre', groupe: 'Crème d\'amande', quantite: 100, unite: 'g', preparation: 'mou' },
    { id: 'sucre', produit: 'sucre', groupe: 'Crème d\'amande', quantite: 100, unite: 'g' },
    { id: 'amande', produit: 'poudre-amandes', groupe: 'Crème d\'amande', quantite: 100, unite: 'g' },
    { id: 'oeufs', produit: 'oeufs', groupe: 'Crème d\'amande', quantite: 2, unite: 'piece' },
    { id: 'rhum', produit: 'rhum', groupe: 'Crème d\'amande', quantite: null, mesure: 'selon le goût', facultatif: true, preparation: 'ou amande amère' },
    { id: 'amande-amere', produit: 'amande-amere', groupe: 'Crème d\'amande', quantite: null, mesure: 'selon le goût', facultatif: true, preparation: 'ou rhum' },
    { id: 'pate', produit: 'pate-feuilletee', nom: 'Disques de pâte feuilletée pur beurre', groupe: 'Montage', quantite: 2, unite: 'piece', preparation: 'du commerce, environ 230 g chacun' },
    { id: 'feve', produit: 'feve', groupe: 'Montage', quantite: 1, unite: 'piece', facultatif: true },
    { id: 'dorure', produit: 'jaunes', nom: 'Jaune d\'œuf', groupe: 'Montage', quantite: 1, unite: 'piece', preparation: 'pour la dorure' },
  ],
  etapes: [
    ...etapesCreme({ lait: 'lait', jaunes: 'jaune', sucre: 'sucre-creme', fecule: 'maizena' }),
    {
      titre: 'Préparer la crème d\'amande', phase: 'preparation', ingredients: ['beurre', 'sucre', 'amande', 'oeufs', 'rhum', 'amande-amere'],
      texte: 'Travailler le beurre mou et le sucre à la spatule, sans fouetter, jusqu\'à obtenir une pommade. Ajouter la poudre d\'amandes, puis les œufs un à un. Parfumer si vous le souhaitez.',
    },
    {
      titre: 'Réunir la frangipane', phase: 'repos', ingredients: [], durees: [{ nom: 'Au frais', minutes: 30 }],
      texte: 'Mélanger la crème pâtissière froide à la crème d\'amande, puis mettre au réfrigérateur.',
    },
    {
      titre: 'Garnir le premier disque', phase: 'preparation', ingredients: [{ id: 'pate', quantite: 1 }, 'feve'],
      texte: 'Poser un disque de pâte sur la plaque couverte de papier cuisson. Étaler la frangipane en gardant 2 cm de bord libre. Glisser la fève près du bord, si vous en mettez une.',
    },
    {
      titre: 'Fermer la galette', phase: 'preparation', ingredients: [{ id: 'pate', quantite: 1 }],
      texte: 'Humidifier le bord à l\'eau, jamais à l\'œuf. Poser le second disque et appuyer tout autour pour souder.',
    },
    {
      titre: 'Chiqueter et dorer', phase: 'preparation', ingredients: ['dorure'],
      texte: 'Marquer le tour avec le dos d\'un couteau. Dorer le dessus au jaune d\'œuf sans en laisser couler sur la tranche. Tracer un motif à la pointe du couteau et percer quelques petits trous.',
    },
    {
      titre: 'Passer au froid', phase: 'repos', ingredients: [], durees: [{ minutes: 60 }], temperature: { valeur: 180, lieu: 'Four, à préchauffer avant la fin' },
      texte: 'Mettre la galette au réfrigérateur : c\'est ce qui l\'empêche de s\'ouvrir au four.',
    },
    {
      titre: 'Cuire', phase: 'cuisson', ingredients: [], durees: [{ minutes: [35, 40] }], temperature: { valeur: 180, lieu: 'Four' },
      texte: 'Enfourner la galette bien froide.',
      signe: 'le dessus et le dessous sont bien dorés.',
    },
    {
      titre: 'Tiédir', phase: 'repos', ingredients: [],
      texte: 'Laisser tiédir avant de couper, et prévenir les convives s\'il y a une fève.',
    },
  ],
  vigilance: [
    'Une dorure qui coule sur la tranche colle les feuillets : la galette ne monte plus.',
    'Le passage au froid avant la cuisson évite que la galette s\'ouvre.',
    'Prévenir les convives de la présence d\'une fève.',
  ],
  conservation: { temperatureAmbiante: '2 jours. Réchauffer 10 min à 150 °C.' },
  notes: ['Le recalcul se fait par galette entière de 8 parts : deux disques de pâte à chaque fois.'],
  sources: [
    { titre: 'Galette des rois à la frangipane', auteur: 'Les plateaux du dimanche', url: 'https://www.lesplateauxdudimanche.fr/galette-des-rois-a-la-frangipane.html' },
    { titre: 'Galette des rois à la frangipane : recette et proportions', auteur: 'Theme.fm', url: 'https://theme.fm/galette-des-rois-frangipane/' },
  ],
}
