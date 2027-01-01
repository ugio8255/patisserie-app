export default {
  id: 'bavarois-fruits-rouges', nom: 'Bavarois aux fruits rouges', statut: 'validee',
  categories: ['cremes-mousses'], etiquettes: ['entremets', 'mousse', 'gélatine'], difficulte: 'moyenne',
  temps: { preparation: 60, cuisson: [30, 35], repos: 315, plus: ['refroidissement'] }, // génoise 30 + mousse 30 ; cuisson : génoise + coulis 5 ; repos : génoise 60 + bol 15 + froid 240
  portions: 8, rendement: { nom: 'part', pluriel: 'parts', pas: 1, max: 48, texte: 'un cercle de 20 cm, 8 parts' },
  ustensiles: ['Cercle ou moule de 20 cm', 'Mixeur', 'Casserole', 'Bol d\'eau froide', 'Batteur électrique', 'Maryse', 'Matériel de la génoise, si vous en faites une'],
  moule: { nom: 'Cercle ou moule', forme: 'rond', diametre: 20, methode: 'surface' },
  inclut: { recette: 'genoise', etapes: 6, facultatif: true },
  ingredients: [
    { id: 'coulis', produit: 'fruits-rouges', nom: 'Coulis de fruits rouges', groupe: 'Mousse', quantite: 400, unite: 'g', preparation: 'fruits frais, ou surgelés et décongelés, mixés' },
    { id: 'sucre', produit: 'sucre', groupe: 'Mousse', quantite: 80, unite: 'g' },
    { id: 'gelatine', produit: 'gelatine', nom: 'Gélatine en feuilles de 2 g', groupe: 'Mousse', quantite: 4, unite: 'feuille', poidsUnite: 2 },
    { id: 'creme', produit: 'creme-liquide', groupe: 'Mousse', quantite: 400, unite: 'ml', preparation: 'bien froide' },
    { id: 'decor', produit: 'fruits-rouges', nom: 'Fruits rouges frais', groupe: 'Décor', quantite: null, mesure: 'un peu', facultatif: true },
  ],
  etapes: [
    {
      titre: 'Tremper la gélatine', phase: 'preparation', ingredients: ['gelatine'], durees: [{ minutes: 10 }],
      texte: 'Plonger les feuilles dans un bol d\'eau froide.',
    },
    {
      titre: 'Chauffer le coulis', phase: 'cuisson', ingredients: ['coulis', 'sucre', { id: 'gelatine', mention: 'trempée et essorée' }],
      texte: 'Chauffer le coulis avec le sucre jusqu\'aux frémissements. Hors du feu, y faire fondre la gélatine essorée.',
      signe: 'la gélatine a entièrement disparu.',
    },
    {
      titre: 'Refroidir le coulis', phase: 'repos', ingredients: [],
      texte: 'Le laisser à température ambiante et le remuer de temps en temps.',
      signe: 'il est tiède et commence à épaissir, sans prendre.',
    },
    {
      titre: 'Refroidir le matériel', phase: 'repos', ingredients: [], durees: [{ minutes: 15 }],
      texte: 'Pendant que le coulis refroidit, mettre le bol et le fouet au froid. Laisser la crème au réfrigérateur.',
    },
    {
      titre: 'Monter la crème', phase: 'preparation', ingredients: ['creme'],
      texte: 'Fouetter la crème froide à vitesse moyenne, puis rapide.',
      signe: 'elle est ferme mais encore souple.',
    },
    {
      titre: 'Réunir', phase: 'preparation', ingredients: [],
      texte: 'Ajouter le coulis tiède à la crème en trois fois, à la maryse, en soulevant la masse.',
    },
    {
      titre: 'Remplir le cercle', phase: 'preparation', ingredients: [],
      texte: 'Poser le cercle sur un plat. Si vous faites le fond, couper la génoise dans l\'épaisseur et en tailler un disque à la taille du cercle. Verser la mousse et lisser.',
    },
    {
      titre: 'Prendre au froid', phase: 'repos', ingredients: [], durees: [{ nom: 'Au moins', minutes: 240 }],
      texte: 'Mettre le bavarois au réfrigérateur. L\'idéal est de l\'y laisser toute une nuit.',
    },
    {
      titre: 'Décercler et décorer', phase: 'preparation', ingredients: ['decor'],
      texte: 'Passer la lame d\'un couteau tiède le long du cercle et le retirer. Décorer de fruits frais si vous en mettez.',
    },
  ],
  vigilance: [
    'Le coulis doit être tiède, jamais chaud : sinon la crème fouettée fond.',
    'Il ne doit pas non plus être trop froid : la gélatine prendrait en filaments.',
  ],
  conservation: { refrigerateur: '48 h au plus.' },
  notes: [
    'Les temps comptent le fond de génoise. Sans lui, passer directement à la gélatine et compter environ 2 h de moins.',
    'Un seul disque de génoise suffit : la recette entière en donne deux, le second se congèle.',
  ],
  sources: [
    { titre: 'Bavarois aux fruits rouges', auteur: 'Vanille Noisette', url: 'https://vanille-noisette.blogspot.com/2020/03/bavarois-aux-fruits-rouges.html' },
    { titre: 'Bavarois aux fruits rouges', auteur: 'Les Foodies', url: 'https://www.lesfoodies.com/mimi1983/recette/bavarois-aux-fruits-rouges-4' },
  ],
}
