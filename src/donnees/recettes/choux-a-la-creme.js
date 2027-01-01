export default {
  id: 'choux-a-la-creme', nom: 'Choux à la crème', statut: 'validee',
  categories: ['choux-eclairs'], etiquettes: ['choux garnis', 'crème pâtissière'], difficulte: 'moyenne',
  temps: { preparation: 55, cuisson: [30, 35], repos: 10, plus: ['refroidissement'] }, // pâte 30 + crème 10 + garnissage 15
  portions: 20, rendement: { nom: 'chou garni', pluriel: 'choux garnis', pas: 5, max: 120, texte: 'environ 20 choux garnis' },
  ustensiles: ['Matériel de la pâte à choux et de la crème pâtissière', 'Fouet', 'Poche à douille', 'Petit tamis'],
  inclut: [{ recette: 'pate-a-choux', etapes: 7 }, { recette: 'creme-patissiere', etapes: 5 }], // les deux recettes entières
  ingredients: [
    { id: 'sucre-glace', produit: 'sucre-glace', groupe: 'Finition', quantite: null, mesure: 'un peu', preparation: 'pour saupoudrer' },
  ],
  etapes: [
    {
      titre: 'Détendre la crème', phase: 'preparation', ingredients: [],
      texte: 'Vérifier que les choux et la crème sont bien froids. Fouetter la crème pour l\'assouplir.',
      signe: 'la crème est de nouveau lisse.',
    },
    {
      titre: 'Garnir les choux', phase: 'preparation', ingredients: [],
      texte: 'Remplir les choux à la poche, par un petit trou percé dessous ou après les avoir coupés en deux. Le faire le plus tard possible avant le service, pour qu\'ils restent croustillants.',
    },
    {
      titre: 'Saupoudrer et garder au frais', phase: 'preparation', ingredients: ['sucre-glace'],
      texte: 'Poudrer les choux de sucre glace, puis les laisser au réfrigérateur jusqu\'au service.',
    },
  ],
  vigilance: ['Choux et crème doivent être bien froids avant de garnir.', 'La crème pâtissière se garde 48 h au plus au réfrigérateur.'],
  conservation: { refrigerateur: 'Choux garnis : le jour même.' },
  notes: ['La pâte est celle de la recette entière, prévue pour environ 30 petits choux. Pour une vingtaine, les former un peu plus gros et se fier au signe de réussite, ou garder les choux en plus.'],
  sources: [
    { titre: 'Choux à la crème pâtissière à la vanille', auteur: 'Mr Recette', url: 'https://mrrecette.com/recipes/choux-creme-maison-facile/print' },
    { titre: 'La pâte à choux', auteur: 'Connaissance', url: 'https://connaissance.org/gastronomie/pate-a-choux/' },
  ],
}
