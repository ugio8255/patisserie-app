import { sel } from './commun.js'

export default {
  id: 'cannoli', nom: 'Cannoli siciliens', statut: 'validee',
  categories: ['patisserie-italienne'], etiquettes: ['Sicile', 'ricotta', 'friture'], difficulte: 'difficile',
  temps: { preparation: 75, cuisson: 15, repos: [300, 360] }, // cuisson : friture en plusieurs fois ; repos : égouttage 240 + pâte 60 à 120
  portions: 12, rendement: { nom: 'cannolo', pluriel: 'cannoli', pas: 1, max: 96, texte: '12 cannoli' },
  ustensiles: ['Passoire', 'Tubes à cannoli', 'Rouleau', 'Emporte-pièce de 10 cm', 'Casserole profonde', 'Thermomètre de cuisson', 'Tamis fin', 'Poche à douille'],
  ingredients: [
    { id: 'farine', produit: 'farine', nom: 'Farine', groupe: 'Coques', quantite: 250, unite: 'g' },
    { id: 'sucre', produit: 'sucre', groupe: 'Coques', quantite: 25, unite: 'g' },
    { id: 'saindoux', produit: 'saindoux', groupe: 'Coques', quantite: 25, unite: 'g', ou: { nom: 'beurre mou', quantite: 25, unite: 'g' } },
    { id: 'oeuf', produit: 'oeufs', nom: 'Œuf entier', groupe: 'Coques', quantite: 1, unite: 'piece' },
    { id: 'marsala', produit: 'marsala', groupe: 'Coques', quantite: 60, unite: 'ml', ou: { nom: 'vin blanc sec', quantite: 60, unite: 'ml' } },
    { id: 'cacao', produit: 'cacao', groupe: 'Coques', quantite: 5, unite: 'g', facultatif: true },
    { ...sel, groupe: 'Coques' },
    { id: 'blanc', produit: 'blancs', nom: 'Blanc d\'œuf', groupe: 'Coques', quantite: 1, unite: 'piece', preparation: 'pour souder' },
    { id: 'huile', produit: 'huile-friture', groupe: 'Coques', quantite: 1, unite: 'l' },
    { id: 'ricotta', produit: 'ricotta', nom: 'Ricotta de brebis', groupe: 'Garniture', quantite: 500, unite: 'g', preparation: 'bien égouttée' },
    { id: 'sucre-glace', produit: 'sucre-glace', groupe: 'Garniture', quantite: 150, unite: 'g' },
    { id: 'pepites', produit: 'pepites-chocolat', groupe: 'Garniture', quantite: 80, unite: 'g' },
    { id: 'pistaches', produit: 'pistaches', groupe: 'Finition', quantite: 40, unite: 'g', facultatif: true, preparation: 'concassées' },
    { id: 'orange', produit: 'orange-confite', groupe: 'Finition', quantite: 30, unite: 'g', facultatif: true, preparation: 'hachées' },
    { id: 'sucre-finition', produit: 'sucre-glace', groupe: 'Finition', quantite: null, mesure: 'un peu', preparation: 'pour saupoudrer' },
  ],
  etapes: [
    {
      titre: 'Égoutter la ricotta', phase: 'repos', ingredients: ['ricotta'], durees: [{ nom: 'Au moins', minutes: 240 }],
      texte: 'Mettre la ricotta dans une passoire posée sur un bol, au réfrigérateur. L\'idéal est de l\'y laisser toute une nuit.',
    },
    {
      titre: 'Sabler la pâte', phase: 'preparation', ingredients: ['farine', 'sucre', 'sel', 'cacao', 'saindoux'],
      texte: 'Mélanger la farine, le sucre et le sel, avec le cacao si vous en mettez. Y frotter le saindoux du bout des doigts.',
    },
    {
      titre: 'Pétrir', phase: 'preparation', ingredients: ['oeuf', 'marsala'],
      texte: 'Ajouter l\'œuf et le marsala, puis pétrir.',
      signe: 'la pâte est lisse, ferme et élastique.',
    },
    {
      titre: 'Laisser reposer au froid', phase: 'repos', ingredients: [], durees: [{ minutes: [60, 120] }],
      texte: 'Filmer la pâte et la mettre au réfrigérateur.',
    },
    {
      titre: 'Façonner', phase: 'preparation', ingredients: ['blanc'],
      texte: 'Étaler la pâte à 2 mm et y couper des disques de 10 cm. Enrouler chaque disque autour d\'un tube et souder le bord avec un peu de blanc d\'œuf.',
    },
    {
      titre: 'Frire les coques', phase: 'cuisson', ingredients: ['huile'], durees: [{ nom: 'Par fournée', minutes: [1, 2] }], temperature: { valeur: [175, 180], lieu: 'Huile' },
      texte: 'Chauffer l\'huile et y plonger quelques tubes à la fois. Égoutter les coques et retirer les tubes quand ils sont tièdes.',
      signe: 'les coques sont dorées et pleines de bulles.',
    },
    {
      titre: 'Préparer la garniture', phase: 'preparation', ingredients: ['sucre-glace', 'pepites'],
      texte: 'Passer la ricotta égouttée au tamis fin. La mélanger au sucre glace sans fouetter fort, puis ajouter les pépites.',
    },
    {
      titre: 'Garnir au dernier moment', phase: 'preparation', ingredients: ['pistaches', 'orange', 'sucre-finition'],
      texte: 'Juste avant de servir, remplir les coques froides à la poche, par les deux bouts. Passer les extrémités dans les pistaches et l\'orange confite si vous en mettez, puis poudrer de sucre glace.',
    },
  ],
  vigilance: [
    'Une ricotta trop humide est la première cause de cannoli mous : bien l\'égoutter.',
    'Ne jamais garnir à l\'avance : les coques ramollissent au contact de la crème.',
    'Garder l\'huile entre 175 et 180 °C, au thermomètre.',
  ],
  conservation: {
    temperatureAmbiante: 'Coques vides : 3 jours en boîte hermétique. Cannoli garnis : à manger aussitôt.',
    refrigerateur: 'Crème de ricotta seule : 48 h au plus.',
  },
  notes: ['Selon les sources, la crème prend de 150 à 200 g de sucre ; 150 g sont retenus ici.'],
  sources: [
    { titre: 'Cannoli siciliani', auteur: 'Tabelia', url: 'https://tabelia.app/fr/recettes/cannoli-siciliani/' },
    { titre: 'Cannoli siciliani', auteur: 'Eataly', url: 'https://www.eataly.com/recipes/cannoli-siciliani.html' },
  ],
}
