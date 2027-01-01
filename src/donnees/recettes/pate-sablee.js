import { sel } from './commun.js'

export default {
  id: 'pate-sablee', nom: 'Pâte sablée', statut: 'validee',
  categories: ['pates-base'], etiquettes: ['base', 'tarte', 'sablés'], difficulte: 'facile',
  temps: { preparation: 15, cuisson: [20, 25], repos: 60 },
  portions: 1, rendement: { nom: 'fond de 24 cm', pluriel: 'fonds de 24 cm', pas: 1, max: 10, texte: '1 fond de tarte de 24 cm, ou environ 30 sablés' },
  ustensiles: ['Saladier', 'Film alimentaire', 'Rouleau', 'Moule à tarte de 24 cm', 'Fourchette'],
  moule: { nom: 'Moule à tarte', forme: 'rond', diametre: 24, methode: 'surface', unParPortion: true },
  ingredients: [
    { id: 'farine', produit: 'farine', nom: 'Farine T45 ou T55', quantite: 250, unite: 'g' },
    { id: 'beurre', produit: 'beurre', nom: 'Beurre doux', quantite: 125, unite: 'g', preparation: 'froid, en dés' },
    { id: 'sucre', produit: 'sucre', quantite: 100, unite: 'g' },
    { id: 'oeuf', produit: 'oeufs', nom: 'Œuf entier', quantite: 1, unite: 'piece' },
    sel,
    { id: 'eau', produit: 'eau', nom: 'Eau froide', quantite: 1, unite: 'cas', facultatif: true, preparation: 'seulement si la pâte ne se ramasse pas' },
  ],
  etapes: [
    {
      titre: 'Sabler', phase: 'preparation', ingredients: ['farine', 'sucre', 'sel', 'beurre'], durees: [{ minutes: [2, 3] }],
      texte: 'Réunir la farine, le sucre et le sel. Y frotter les dés de beurre froid du bout des doigts.',
      signe: 'le mélange a l\'aspect du sable.',
    },
    {
      titre: 'Ramasser la pâte', phase: 'preparation', ingredients: ['oeuf', 'eau'],
      texte: 'Ajouter l\'œuf et rassembler en boule, sans pétrir. N\'ajouter l\'eau que si la pâte refuse de se tenir.',
    },
    {
      titre: 'Laisser reposer au froid', phase: 'repos', ingredients: [], durees: [{ minutes: 60 }],
      texte: 'Aplatir la pâte en disque, la filmer et la mettre au réfrigérateur.',
    },
    {
      titre: 'Étaler et foncer', phase: 'preparation', ingredients: [],
      texte: 'Étaler la pâte à 3 mm. La déposer dans le moule sans tirer dessus, puis piquer le fond.',
    },
    {
      titre: 'Cuire à blanc', phase: 'cuisson', ingredients: [], durees: [{ minutes: [20, 25] }], temperature: { valeur: 170, lieu: 'Four' },
      texte: 'Cuire le fond sans garniture. S\'il doit cuire avec sa garniture, suivre plutôt le temps de cette recette.',
      signe: 'le fond est doré et sec.',
    },
  ],
  vigilance: ['Le beurre reste froid, jamais fondu.', 'Une pâte pétrie devient dure et se rétracte à la cuisson.'],
  conservation: { temperatureAmbiante: 'Fond cuit : 2 jours au sec.', refrigerateur: 'Pâte crue filmée : 2 jours.', congelation: 'Possible pour la pâte crue.' },
  sources: [
    { titre: 'Pâte sablée : proportions, méthode et cuisson', auteur: 'Boulangerie Poncet', url: 'https://boulangerie-poncet.fr/pate-sablee-reussie-proportions-methode-et-cuisson' },
    { titre: 'Pâte sablée', auteur: 'La Cave La Régnère', url: 'https://cavelaregnere.com/blogs/recettes-de-cuisine/pate-sablee-recette' },
  ],
}
