import { gousse } from './commun.js'

export default {
  id: 'fraisier', nom: 'Fraisier', statut: 'validee',
  categories: ['gateaux'], etiquettes: ['fraises', 'génoise', 'crème mousseline', 'printemps'], difficulte: 'difficile',
  temps: { preparation: 90, cuisson: [30, 35], repos: 310, plus: ['refroidissement'] }, // génoise 30 + crème 10 + mousseline et montage 50 ; cuisson : génoise + crème 5 ; repos : génoise 60 + infusion 10 + froid 240
  portions: 8, rendement: { nom: 'part', pluriel: 'parts', pas: 1, max: 48, texte: 'un cercle de 20 cm, 8 parts' },
  ustensiles: ['Cercle de 20 cm', 'Matériel de la génoise', 'Casserole', 'Fouet', 'Film alimentaire', 'Batteur électrique', 'Poche à douille', 'Pinceau', 'Couteau-scie', 'Spatule'],
  moule: { nom: 'Cercle', forme: 'rond', diametre: 20, methode: 'surface' },
  inclut: { recette: 'genoise', etapes: 6 },
  ingredients: [
    { id: 'eau', produit: 'eau', groupe: 'Sirop', quantite: 100, unite: 'ml' },
    { id: 'sucre-sirop', produit: 'sucre', groupe: 'Sirop', quantite: 50, unite: 'g' },
    { id: 'kirsch', produit: 'kirsch', groupe: 'Sirop', quantite: 1, unite: 'cas', facultatif: true },
    { id: 'lait', produit: 'lait', nom: 'Lait entier', groupe: 'Crème mousseline', quantite: 500, unite: 'ml' },
    { id: 'jaunes', produit: 'jaunes', groupe: 'Crème mousseline', quantite: 4, unite: 'piece' },
    { id: 'sucre', produit: 'sucre', groupe: 'Crème mousseline', quantite: 100, unite: 'g' },
    { id: 'maizena', produit: 'fecule', nom: 'Maïzena', groupe: 'Crème mousseline', quantite: 40, unite: 'g' },
    { ...gousse, groupe: 'Crème mousseline' },
    { id: 'beurre', produit: 'beurre', nom: 'Beurre', groupe: 'Crème mousseline', quantite: 150, unite: 'g', preparation: 'mou' },
    { id: 'fraises', produit: 'fraises', groupe: 'Montage', quantite: 500, unite: 'g' },
    { id: 'dessus', produit: 'pate-amande', nom: 'Pâte d\'amande ou sucre glace', groupe: 'Montage', quantite: null, mesure: 'un peu', facultatif: true, preparation: 'pour le dessus' },
  ],
  etapes: [
    {
      titre: 'Crème : infuser la vanille', phase: 'repos', ingredients: ['lait', 'vanille'], durees: [{ minutes: 10 }],
      texte: 'Chauffer le lait avec la vanille jusqu\'aux premiers frémissements. Couper le feu et laisser le parfum se diffuser, puis retirer la gousse.',
    },
    {
      titre: 'Crème : fouetter les jaunes et le sucre', phase: 'preparation', ingredients: ['jaunes', 'sucre', 'maizena'], durees: [{ minutes: [1, 2] }],
      texte: 'Battre les jaunes avec le sucre, puis tamiser la maïzena dessus et mélanger pour effacer les grumeaux.',
    },
    {
      titre: 'Crème : tempérer', phase: 'preparation', ingredients: [],
      texte: 'Verser un tiers du lait chaud sur les jaunes en fouettant, ajouter le reste en filet, puis remettre le tout dans la casserole.',
    },
    {
      titre: 'Crème : cuire', phase: 'cuisson', ingredients: [], durees: [{ nom: 'Après les premiers bouillons', minutes: 1 }],
      texte: 'Chauffer à feu moyen en fouettant sans pause, fond et angles compris. Lancer le minuteur aux premiers bouillons.',
      signe: 'la crème est épaisse et lisse.',
    },
    {
      titre: 'Crème : refroidir', phase: 'repos', ingredients: [],
      texte: 'Poser un film directement sur la crème et la laisser refroidir complètement.',
    },
    {
      titre: 'Préparer le sirop', phase: 'preparation', ingredients: ['eau', 'sucre-sirop', 'kirsch'],
      texte: 'Chauffer l\'eau et le sucre jusqu\'à ce que le sucre ait fondu. Hors du feu, ajouter le kirsch si vous en mettez. Laisser refroidir.',
    },
    {
      titre: 'Monter la mousseline', phase: 'preparation', ingredients: ['beurre'],
      texte: 'Fouetter la crème refroidie pour la lisser. Y incorporer le beurre mou peu à peu, sans arrêter de fouetter. Les deux doivent être à la même température ambiante.',
      signe: 'la crème est légère.',
    },
    {
      titre: 'Préparer le cercle', phase: 'preparation', ingredients: [],
      texte: 'Couper la génoise en deux dans l\'épaisseur, puis y tailler deux disques à la taille du cercle. Poser le cercle sur le plat, y mettre un disque et l\'imbiber de sirop.',
    },
    {
      titre: 'Ranger les fraises', phase: 'preparation', ingredients: ['fraises'],
      texte: 'Laver les fraises, bien les sécher et les équeuter. En garder quelques-unes pour le décor. En couper assez en deux pour faire le tour, face coupée contre le cercle. Tailler les autres en dés.',
    },
    {
      titre: 'Garnir', phase: 'preparation', ingredients: [],
      texte: 'Pocher la mousseline entre les fraises et au centre. Mettre les dés de fraises au milieu, puis recouvrir de mousseline et lisser. En garder un peu pour le dessus.',
    },
    {
      titre: 'Fermer', phase: 'preparation', ingredients: ['dessus'],
      texte: 'Imbiber le second disque et le poser sur la crème. Finir par une fine couche de mousseline, ou par la pâte d\'amande si vous en mettez.',
    },
    {
      titre: 'Prendre au froid', phase: 'repos', ingredients: [], durees: [{ nom: 'Au moins', minutes: 240 }],
      texte: 'Mettre le fraisier au réfrigérateur. L\'idéal est de l\'y laisser toute une nuit.',
    },
    {
      titre: 'Décercler et décorer', phase: 'preparation', ingredients: [],
      texte: 'Passer la lame d\'un couteau tiède le long du cercle et le retirer. Décorer avec les fraises gardées.',
    },
  ],
  vigilance: [
    'Le beurre et la crème pâtissière doivent être à la même température ambiante : sinon la mousseline tranche.',
    'Les fraises doivent être bien sèches : sinon elles rendent leur eau dans la crème.',
  ],
  conservation: { refrigerateur: '24 h au plus : le fraisier est fragile.' },
  notes: ['La génoise est celle de la recette entière, cuite dans son moule de 24 cm puis recoupée au cercle : il reste des chutes.'],
  sources: [
    { titre: 'Fraisier classique maison', auteur: 'Délicieux', url: 'https://www.delicieux.fr/recettes/fraisier-maison-recette/' },
    { titre: 'Le fraisier', auteur: 'Chov\'Délices', url: 'https://chovdelices.com/recette-le-fraisier/' },
  ],
}
