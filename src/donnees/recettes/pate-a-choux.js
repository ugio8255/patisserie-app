import { sel } from './commun.js'

export default {
  id: 'pate-a-choux', nom: 'Pâte à choux', statut: 'validee',
  categories: ['pates-base'], etiquettes: ['base', 'choux', 'éclairs', 'profiteroles'], difficulte: 'moyenne',
  temps: { preparation: 30, cuisson: [25, 30], repos: 0, plus: ['refroidissement'] },
  portions: 30, rendement: { nom: 'petit chou', pluriel: 'petits choux', pas: 5, max: 180, texte: 'environ 30 petits choux ou 12 éclairs' },
  ustensiles: ['Casserole', 'Spatule', 'Tamis', 'Poche à douille', 'Plaque et papier cuisson', 'Grille'],
  ingredients: [
    { id: 'eau', produit: 'eau', quantite: 250, unite: 'ml' },
    { id: 'beurre', produit: 'beurre', nom: 'Beurre doux', quantite: 100, unite: 'g', preparation: 'en dés' },
    { id: 'farine', produit: 'farine', nom: 'Farine T55', quantite: 150, unite: 'g', preparation: 'tamisée' },
    { id: 'oeufs', produit: 'oeufs', quantite: [4, 5], unite: 'piece', preparation: 'commencer par le plus petit nombre, aller au-delà seulement si la pâte reste trop épaisse' },
    { ...sel, quantite: 5, unite: 'g' },
    { id: 'sucre', produit: 'sucre', quantite: 10, unite: 'g', facultatif: true, preparation: 'pour des choux sucrés' },
  ],
  etapes: [
    {
      titre: 'Faire bouillir l\'eau et le beurre', phase: 'preparation', ingredients: ['eau', 'beurre', 'sel', 'sucre'],
      texte: 'Chauffer l\'eau avec le beurre, le sel et le sucre si vous en mettez. Le beurre doit avoir fini de fondre quand l\'eau se met à bouillir.',
    },
    {
      titre: 'Ajouter la farine', phase: 'preparation', ingredients: ['farine'],
      texte: 'Retirer la casserole du feu. Verser toute la farine en une fois et remuer avec énergie, jusqu\'à obtenir une boule.',
    },
    {
      titre: 'Dessécher la pâte', phase: 'preparation', ingredients: [], durees: [{ minutes: [1, 2] }],
      texte: 'Remettre sur feu moyen et remuer sans arrêt pour faire partir l\'humidité.',
      signe: 'la pâte n\'accroche plus aux parois et un voile fin reste au fond de la casserole.',
    },
    {
      titre: 'Incorporer les œufs', phase: 'preparation', ingredients: ['oeufs'],
      texte: 'Laisser tiédir la pâte hors du feu. Ajouter les œufs un à un : chacun doit être absorbé avant le suivant. Juger la texture avant d\'ajouter le dernier.',
      signe: 'la pâte est lisse, brillante, et retombe en ruban épais.',
    },
    {
      titre: 'Pocher', phase: 'preparation', ingredients: [], temperature: { valeur: 180, lieu: 'Four, à préchauffer' },
      texte: 'Allumer le four. Dresser la pâte à la poche sur la plaque, en laissant de la place entre les choux.',
    },
    {
      titre: 'Cuire', phase: 'cuisson', ingredients: [], temperature: { valeur: 180, lieu: 'Four' },
      durees: [{ nom: 'Cuisson', minutes: [25, 30] }, { nom: 'Sans ouvrir le four, dès le début', minutes: 20, inclus: true }],
      texte: 'Enfourner et garder la porte fermée au début de la cuisson.',
      signe: 'les choux sont bien dorés et secs.',
    },
    {
      titre: 'Refroidir', phase: 'repos', ingredients: [],
      texte: 'Poser les choux sur une grille et attendre qu\'ils soient froids.',
    },
  ],
  vigilance: [
    'Le nombre d\'œufs n\'est jamais fixe : il dépend du desséchage de la pâte.',
    'Un four ouvert trop tôt fait retomber les choux.',
  ],
  conservation: { temperatureAmbiante: 'Choux cuits non garnis : 1 jour, au sec.', congelation: 'Possible, choux cuits non garnis.' },
  sources: [
    { titre: 'La pâte à choux', auteur: 'Connaissance', url: 'https://connaissance.org/gastronomie/pate-a-choux/' },
    { titre: 'Pâte à choux et éclairs faciles', auteur: 'ScrapCooking', url: 'https://www.scrapcooking.fr/fr/blog/recette-pate-a-choux-et-eclairs-faciles-n433' },
  ],
}
