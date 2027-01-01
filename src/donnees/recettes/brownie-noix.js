import { sel } from './commun.js'

export default {
  id: 'brownie-noix', nom: 'Brownie aux noix', statut: 'validee',
  categories: ['chocolat'], etiquettes: ['goûter', 'gâteau au chocolat', 'États-Unis'], difficulte: 'facile',
  temps: { preparation: 25, cuisson: [20, 25], repos: 0, plus: ['refroidissement'] },
  portions: 9, rendement: { nom: 'part', pluriel: 'parts', pas: 1, max: 72, texte: 'un moule de 20 × 20 cm, 9 à 12 parts' },
  ustensiles: ['Moule carré de 20 cm', 'Papier cuisson', 'Casserole et bol pour le bain-marie', 'Saladier', 'Fouet', 'Tamis', 'Maryse'],
  moule: { nom: 'Moule carré', forme: 'carre', cote: 20, methode: 'surface' },
  ingredients: [
    { id: 'chocolat', produit: 'chocolat-noir', nom: 'Chocolat noir pâtissier', quantite: 200, unite: 'g', preparation: '55 à 70 % de cacao' },
    { id: 'beurre', produit: 'beurre', nom: 'Beurre', quantite: 150, unite: 'g' },
    { id: 'oeufs', produit: 'oeufs', quantite: 3, unite: 'piece', preparation: 'à température ambiante' },
    { id: 'sucre', produit: 'sucre', quantite: 150, unite: 'g', preparation: 'une partie peut être de la cassonade' },
    { id: 'vanille', produit: 'vanille', nom: 'Extrait de vanille', quantite: 1, unite: 'cac', facultatif: true },
    { id: 'farine', produit: 'farine', nom: 'Farine', quantite: 80, unite: 'g' },
    sel,
    { id: 'noix', produit: 'noix', nom: 'Cerneaux de noix', quantite: [80, 100], unite: 'g', preparation: 'concassés grossièrement' },
  ],
  etapes: [
    {
      titre: 'Préparer le four et le moule', phase: 'preparation', ingredients: [], temperature: { valeur: 180, lieu: 'Four, à préchauffer' },
      texte: 'Allumer le four. Tapisser le moule de papier cuisson.',
    },
    {
      titre: 'Fondre le chocolat et le beurre', phase: 'preparation', ingredients: ['chocolat', 'beurre'],
      texte: 'Les faire fondre ensemble au bain-marie ou au micro-ondes, puis laisser tiédir.',
      signe: 'le mélange est lisse.',
    },
    {
      titre: 'Fouetter les œufs et le sucre', phase: 'preparation', ingredients: ['oeufs', 'sucre', 'vanille'],
      texte: 'Battre les œufs avec le sucre. Ajouter la vanille si vous en mettez.',
      signe: 'le mélange est mousseux.',
    },
    {
      titre: 'Réunir', phase: 'preparation', ingredients: [],
      texte: 'Verser dessus le chocolat fondu tiède et mélanger.',
    },
    {
      titre: 'Ajouter la farine et les noix', phase: 'preparation', ingredients: ['farine', 'sel', 'noix'],
      texte: 'Tamiser la farine, l\'incorporer avec le sel sans trop mélanger, puis ajouter les noix. Verser la pâte dans le moule.',
    },
    {
      titre: 'Cuire', phase: 'cuisson', ingredients: [], durees: [{ minutes: [20, 25] }], temperature: { valeur: 180, lieu: 'Four' },
      texte: 'Enfourner dans le four chaud.',
      signe: 'le centre tremble encore un peu et la lame d\'un couteau ressort légèrement humide.',
    },
    {
      titre: 'Refroidir et découper', phase: 'repos', ingredients: [],
      texte: 'Laisser refroidir le brownie dans le moule, puis le couper en carrés.',
    },
  ],
  vigilance: [
    'Ne pas trop cuire : le brownie deviendrait un gâteau au chocolat sec.',
    'Choisir un chocolat de 55 à 70 % de cacao, pas plus : au-delà, le brownie est amer et sec.',
  ],
  conservation: { temperatureAmbiante: '3 à 4 jours en boîte hermétique.' },
  notes: ['La référence donne 9 à 12 parts. Le recalcul part de 9.'],
  sources: [
    { titre: 'Brownie au chocolat', auteur: 'Ce qu\'on mange ce soir', url: 'https://cequonmangecesoir.fr/recettes/brownie/' },
    { titre: 'Brownie tout chocolat', auteur: 'Du bocal à l\'assiette', url: 'https://dubocalalassiette.fr/blog/brownie-tout-chocolat/' },
  ],
}
