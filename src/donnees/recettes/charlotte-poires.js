import { gousse } from './commun.js'

export default {
  id: 'charlotte-poires', nom: 'Charlotte aux poires', statut: 'validee',
  categories: ['gateaux'], etiquettes: ['poires', 'mascarpone', 'sans cuisson', 'sans gélatine'], difficulte: 'moyenne',
  temps: { preparation: 45, cuisson: 0, repos: 265 }, // repos : bol au froid 15 + égouttage 10 + froid 240
  portions: 8, rendement: { nom: 'part', pluriel: 'parts', pas: 1, max: 48, texte: 'un moule à charlotte de 18 cm, 8 parts' },
  ustensiles: ['Moule à charlotte de 18 cm, environ 1,5 litre', 'Film alimentaire', 'Passoire', 'Papier absorbant', 'Assiette creuse', 'Batteur électrique', 'Spatule'],
  moule: { nom: 'Moule à charlotte', forme: 'rond', diametre: 18, volume: 1500, methode: 'volume' },
  ingredients: [
    { id: 'poires', produit: 'poires-sirop', nom: 'Grande boîte de poires au sirop', groupe: 'Poires', quantite: 1, unite: 'piece', preparation: 'de 820 à 850 g, soit environ 460 g de fruits égouttés' },
    { id: 'sirop', produit: 'sirop-poires', groupe: 'Poires', quantite: 250, unite: 'ml', preparation: 'celui de la boîte' },
    { id: 'citron', produit: 'citrons', nom: 'Jus de citron', groupe: 'Poires', quantite: 1, unite: 'cas', achatPieces: 1, facultatif: true },
    { id: 'mascarpone', produit: 'mascarpone', groupe: 'Crème', quantite: 250, unite: 'g', preparation: 'froid' },
    { id: 'sucre-glace', produit: 'sucre-glace', groupe: 'Crème', quantite: 60, unite: 'g' },
    { ...gousse, groupe: 'Crème', facultatif: true },
    { id: 'creme', produit: 'creme-liquide', groupe: 'Crème', quantite: 300, unite: 'ml', preparation: 'bien froide' },
    { id: 'biscuits', produit: 'biscuits-cuillere', groupe: 'Montage', quantite: [28, 32], unite: 'piece', preparation: 'selon leur largeur' },
  ],
  etapes: [
    {
      titre: 'Refroidir le matériel', phase: 'repos', ingredients: [], durees: [{ minutes: 15 }],
      texte: 'Mettre le bol et les fouets au réfrigérateur. Y laisser la crème et le mascarpone.',
    },
    {
      titre: 'Chemiser le moule', phase: 'preparation', ingredients: [],
      texte: 'Tapisser le moule de film alimentaire, en le laissant largement dépasser.',
    },
    {
      titre: 'Égoutter les poires', phase: 'repos', ingredients: ['poires'], durees: [{ minutes: 10 }],
      texte: 'Verser les poires dans une passoire posée sur un saladier, pour garder le sirop.',
      signe: 'les poires ne gouttent plus.',
    },
    {
      titre: 'Couper les poires et préparer le liquide', phase: 'preparation', ingredients: ['sirop', 'citron'],
      texte: 'Éponger doucement les poires et les couper en dés. Verser {sirop} du sirop gardé dans une assiette creuse, avec le jus de citron si vous en mettez.',
    },
    {
      titre: 'Monter la crème', phase: 'preparation', ingredients: ['mascarpone', 'sucre-glace', 'vanille', 'creme'],
      texte: 'Assouplir le mascarpone avec le sucre glace, et la vanille si vous en mettez (les graines de la gousse, ou l\'extrait). Ajouter la crème liquide et fouetter.',
      signe: 'la crème garde une pointe souple.',
    },
    {
      titre: 'Ranger les biscuits', phase: 'preparation', ingredients: ['biscuits'],
      texte: 'Tremper les biscuits dans le liquide, une seconde par face. Les dresser contre la paroi et en couvrir le fond. En garder assez pour fermer la charlotte.',
    },
    {
      titre: 'Garnir et fermer', phase: 'preparation', ingredients: [],
      texte: 'Étaler un tiers de la crème, puis la moitié des dés de poire, à 1 cm du bord. Ajouter le deuxième tiers de crème, le reste des poires et le reste de crème. Fermer avec les derniers biscuits, trempés de la même façon.',
    },
    {
      titre: 'Prendre au froid', phase: 'repos', ingredients: [], durees: [{ nom: 'Au moins', minutes: 240 }],
      texte: 'Rabattre le film et mettre la charlotte au réfrigérateur. L\'idéal est de l\'y laisser toute une nuit.',
    },
    {
      titre: 'Démouler', phase: 'preparation', ingredients: [],
      texte: 'Ouvrir le film, retourner le moule sur un plat, le soulever, puis retirer le film.',
    },
  ],
  vigilance: [
    'Égoutter les poires jusqu\'à ce qu\'elles ne gouttent plus : sinon la charlotte s\'affaisse.',
    'Tremper les biscuits une seconde par face : ils ne doivent pas être imbibés à cœur.',
    'Arrêter de fouetter la crème dès qu\'elle garde une pointe souple.',
  ],
  conservation: { refrigerateur: '24 à 48 h.' },
  sources: [
    { titre: 'Charlotte aux poires sans cuisson', auteur: 'À Table Amiens', url: 'https://atableamiens.fr/charlotte-aux-poires.html' },
    { titre: 'Charlotte aux poires', auteur: 'Bistrot Jean-Baptiste', url: 'https://bistrot-jean-baptiste.fr/comptoir-dresse/charlotte-aux-poires-un-dessert-frais-a-preparer-la-veille.md' },
  ],
}
