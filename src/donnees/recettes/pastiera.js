import { gousse, sel } from './commun.js'

export default {
  id: 'pastiera', nom: 'Pastiera napolitaine', statut: 'validee',
  categories: ['patisserie-italienne'], etiquettes: ['Naples', 'Pâques', 'ricotta', 'fleur d\'oranger'], difficulte: 'moyenne',
  temps: { preparation: 60, cuisson: [70, 85], repos: 330, plus: ['refroidissement'] }, // cuisson : crème de blé 10 à 15 + four ; repos : égouttage 240 + pâte 60 + sortie 30
  portions: 8, rendement: { nom: 'part', pluriel: 'parts', pas: 1, max: 48, texte: 'un moule de 24 à 26 cm, 8 à 10 parts' },
  ustensiles: ['Moule de 24 à 26 cm', 'Passoire', 'Tamis fin', 'Casserole', '2 saladiers', 'Râpe fine', 'Rouleau', 'Film alimentaire'],
  moule: { nom: 'Moule rond', forme: 'rond', diametre: 24, methode: 'surface' },
  ingredients: [
    { id: 'farine', produit: 'farine', nom: 'Farine', groupe: 'Pâte', quantite: 300, unite: 'g' },
    { id: 'beurre', produit: 'beurre', nom: 'Beurre', groupe: 'Pâte', quantite: 150, unite: 'g', preparation: 'froid, en dés' },
    { id: 'sucre', produit: 'sucre', groupe: 'Pâte', quantite: 120, unite: 'g' },
    { id: 'oeufs', produit: 'oeufs', groupe: 'Pâte', quantite: 2, unite: 'piece' },
    { id: 'citron', produit: 'citrons', nom: 'Citron', groupe: 'Pâte', quantite: 1, unite: 'piece', preparation: 'le zeste fin' },
    { ...sel, groupe: 'Pâte' },
    { id: 'ble', produit: 'ble-cuit', groupe: 'Crème de blé', quantite: 250, unite: 'g', preparation: 'vendu sous le nom de grano cotto' },
    { id: 'lait', produit: 'lait', nom: 'Lait entier', groupe: 'Crème de blé', quantite: 200, unite: 'ml' },
    { id: 'beurre-ble', produit: 'beurre', nom: 'Beurre', groupe: 'Crème de blé', quantite: 30, unite: 'g' },
    { id: 'orange', produit: 'oranges', nom: 'Orange', groupe: 'Crème de blé', quantite: 1, unite: 'piece', preparation: 'le zeste' },
    { id: 'ricotta', produit: 'ricotta', groupe: 'Garniture', quantite: 350, unite: 'g', preparation: 'bien égouttée' },
    { id: 'sucre-garniture', produit: 'sucre', groupe: 'Garniture', quantite: 250, unite: 'g' },
    { id: 'oeufs-garniture', produit: 'oeufs', groupe: 'Garniture', quantite: 3, unite: 'piece' },
    { id: 'jaune', produit: 'jaunes', nom: 'Jaune d\'œuf', groupe: 'Garniture', quantite: 1, unite: 'piece' },
    { id: 'fleur', produit: 'fleur-oranger', groupe: 'Garniture', quantite: 1, unite: 'cas' },
    { ...gousse, groupe: 'Garniture' },
    { id: 'confits', produit: 'orange-confite', nom: 'Orange ou cédrat confits', groupe: 'Garniture', quantite: 80, unite: 'g', preparation: 'en dés' },
    { id: 'cannelle', produit: 'cannelle', groupe: 'Garniture', quantite: 1, unite: 'pincee', facultatif: true },
    { id: 'sucre-glace', produit: 'sucre-glace', groupe: 'Finition', quantite: null, mesure: 'un peu', preparation: 'pour saupoudrer' },
    { id: 'beurre-moule', pourMoule: true, produit: 'beurre', nom: 'Beurre', groupe: 'Moule', quantite: null, mesure: 'un peu', preparation: 'pour le moule' },
  ],
  etapes: [
    {
      titre: 'Égoutter la ricotta', phase: 'repos', ingredients: ['ricotta'], durees: [{ nom: 'Au moins', minutes: 240 }],
      texte: 'Mettre la ricotta dans une passoire posée sur un bol, au réfrigérateur. L\'idéal est de l\'y laisser toute une nuit.',
    },
    {
      titre: 'Pâte : sabler', phase: 'preparation', ingredients: ['farine', 'beurre', 'sucre', 'sel', 'citron'],
      texte: 'Frotter du bout des doigts la farine, le beurre froid, le sucre, le sel et le zeste de citron.',
      signe: 'le mélange a l\'aspect du sable.',
    },
    {
      titre: 'Pâte : ramasser', phase: 'preparation', ingredients: ['oeufs'],
      texte: 'Ajouter les œufs et rassembler la pâte en boule, sans pétrir.',
    },
    {
      titre: 'Pâte : reposer au froid', phase: 'repos', ingredients: [], durees: [{ minutes: 60 }],
      texte: 'Filmer la pâte et la mettre au réfrigérateur.',
    },
    {
      titre: 'Cuire la crème de blé', phase: 'cuisson', ingredients: ['ble', 'lait', 'beurre-ble', 'orange'], durees: [{ nom: 'À feu doux', minutes: [10, 15] }],
      texte: 'Réunir dans une casserole le blé cuit, le lait, le beurre et le zeste d\'orange. Laisser mijoter en remuant.',
      signe: 'la crème est épaisse.',
    },
    {
      titre: 'Refroidir la crème de blé', phase: 'repos', ingredients: [],
      texte: 'La verser dans un plat et la laisser refroidir.',
    },
    {
      titre: 'Garniture : lisser la ricotta', phase: 'preparation', ingredients: ['sucre-garniture'],
      texte: 'Passer la ricotta égouttée au tamis fin, puis la mélanger au sucre.',
      signe: 'la masse est lisse.',
    },
    {
      titre: 'Garniture : tout réunir', phase: 'preparation', ingredients: ['oeufs-garniture', 'jaune', 'fleur', 'vanille', 'confits', 'cannelle'],
      texte: 'Incorporer les œufs et le jaune. Ajouter la crème de blé froide, la fleur d\'oranger, la vanille (les graines de la gousse, ou l\'extrait), les fruits confits, et la cannelle si vous en mettez.',
    },
    {
      titre: 'Foncer et garnir', phase: 'preparation', ingredients: ['beurre-moule'], temperature: { valeur: 170, lieu: 'Four, à préchauffer' },
      texte: 'Allumer le four et beurrer le moule. Étaler les deux tiers de la pâte, en garnir le moule et verser la garniture, sans dépasser le bord.',
    },
    {
      titre: 'Former le treillis', phase: 'preparation', ingredients: [],
      texte: 'Étaler le reste de pâte, le couper en bandes et les croiser sur la garniture.',
    },
    {
      titre: 'Cuire', phase: 'cuisson', ingredients: [], durees: [{ minutes: [60, 70] }], temperature: { valeur: 170, lieu: 'Four' },
      texte: 'Enfourner dans le four chaud.',
      signe: 'le dessus est doré et le cœur est pris.',
    },
    {
      titre: 'Refroidir', phase: 'repos', ingredients: [],
      texte: 'Laisser refroidir complètement. La pastiera est meilleure le lendemain : la garder alors au réfrigérateur, couverte.',
    },
    {
      titre: 'Sortir et poudrer', phase: 'repos', ingredients: ['sucre-glace'], durees: [{ nom: 'Avant le service', minutes: 30 }],
      texte: 'La sortir du réfrigérateur et la laisser à température ambiante. Poudrer de sucre glace au moment de servir.',
    },
  ],
  vigilance: [
    'Bien égoutter la ricotta : sinon la garniture reste liquide.',
    'Prendre du blé déjà cuit, en bocal, jamais des grains secs.',
    'Doser la fleur d\'oranger avec prudence : elle domine vite.',
  ],
  conservation: { refrigerateur: '3 jours, couverte. La sortir 30 min avant de servir.' },
  notes: [
    'Selon les sources, la garniture prend de 200 à 300 g de sucre ; 250 g sont retenus ici.',
    'La référence donne 8 à 10 parts. Le recalcul part de 8.',
  ],
  sources: [
    { titre: 'Pastiera napoletana', auteur: 'Fine Dining Lovers', url: 'https://www.finedininglovers.com/explore/recipes/pastiera-napoletana' },
    { titre: 'Pastiera napoletana à la ricotta', auteur: 'Galbani', url: 'https://www.galbani.ch/fr/recettes/desserts/pastiera-napoletana-a-la-ricotta-gateau-de-paques' },
  ],
}
