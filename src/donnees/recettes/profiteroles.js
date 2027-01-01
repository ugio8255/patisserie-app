export default {
  id: 'profiteroles', nom: 'Profiteroles au chocolat', statut: 'validee',
  categories: ['choux-eclairs'], etiquettes: ['pâte à choux', 'glace à la vanille', 'sauce au chocolat'], difficulte: 'moyenne',
  temps: { preparation: 50, cuisson: [30, 35], repos: 30 }, // pâte et dressage 30 + glace, sauce et service 20 ; cuisson : choux + crème 5
  portions: 6, rendement: { nom: 'part', pluriel: 'parts', pas: 1, max: 48, texte: 'environ 18 choux, 6 parts' },
  ustensiles: ['Matériel de la pâte à choux', 'Cuillère à glace', 'Plateau allant au congélateur', 'Casserole', 'Bol', 'Spatule', 'Couteau-scie'],
  inclut: { recette: 'pate-a-choux', etapes: 4 }, // jusqu'aux œufs : la taille des choux est propre aux profiteroles
  ingredients: [
    { id: 'glace', produit: 'glace-vanille', groupe: 'Garniture', quantite: 750, unite: 'ml' },
    { id: 'chocolat', produit: 'chocolat-noir', groupe: 'Sauce', quantite: 200, unite: 'g' },
    { id: 'creme', produit: 'creme-liquide', groupe: 'Sauce', quantite: 200, unite: 'ml' },
    { id: 'beurre', produit: 'beurre', nom: 'Beurre', groupe: 'Sauce', quantite: 30, unite: 'g' },
  ],
  etapes: [
    {
      titre: 'Dresser les choux', phase: 'preparation', ingredients: [], temperature: { valeur: 180, lieu: 'Four, à préchauffer' },
      texte: 'Allumer le four. Dresser à la poche des choux d\'environ 4 cm, en les espaçant.',
    },
    {
      titre: 'Cuire les choux', phase: 'cuisson', ingredients: [], temperature: { valeur: 180, lieu: 'Four' },
      durees: [{ nom: 'Cuisson', minutes: [25, 30] }, { nom: 'Sans ouvrir le four, dès le début', minutes: 20, inclus: true }],
      texte: 'Enfourner et garder la porte fermée au début de la cuisson.',
      signe: 'les choux sont bien dorés et secs.',
    },
    {
      titre: 'Refroidir les choux', phase: 'repos', ingredients: [], durees: [{ nom: 'Environ', minutes: 30 }],
      texte: 'Poser les choux sur une grille.',
      signe: 'ils sont complètement froids.',
    },
    {
      titre: 'Former les boules de glace', phase: 'preparation', ingredients: ['glace'],
      texte: 'Former une boule par chou, un peu plus petite que lui. Remettre aussitôt les boules au congélateur.',
    },
    {
      titre: 'Faire la sauce au dernier moment', phase: 'cuisson', ingredients: ['chocolat', 'creme', 'beurre'],
      texte: 'Hacher le chocolat et le mettre dans un bol. Porter la crème à ébullition et la verser dessus en trois fois, en remuant à chaque fois. Incorporer le beurre.',
      signe: 'la sauce est lisse et brillante.',
    },
    {
      titre: 'Garnir et servir', phase: 'preparation', ingredients: [],
      texte: 'Couper les choux aux deux tiers de la hauteur. Mettre une boule de glace dans chacun et reposer le chapeau. Compter 3 choux par assiette et verser la sauce chaude au moment de servir.',
    },
  ],
  vigilance: [
    'La sauce est chaude et la glace fond vite : servir aussitôt.',
    'Les choux doivent être bien secs et froids avant d\'être garnis.',
  ],
  conservation: {
    temperatureAmbiante: 'Choux vides : 2 jours en boîte hermétique. Les repasser 5 min au four à 160 °C.',
    refrigerateur: 'Sauce seule : 3 à 5 jours. La réchauffer doucement. Profiteroles garnies : elles ne se gardent pas.',
    congelation: 'Choux vides : 1 mois. Les repasser 5 min au four à 160 °C.',
  },
  notes: ['La quantité de pâte est celle de la fiche Pâte à choux, qui annonce environ 30 petits choux. Dressée en choux de 4 cm, elle en donne environ 18.'],
  sources: [
    { titre: 'Profiteroles au chocolat maison', auteur: 'Les Délices de France', url: 'https://www.lesdelicesdefrance.fr/articles/profiteroles-chocolat-maison/' },
    { titre: 'Profiteroles au chocolat maison', auteur: 'Savoureux', url: 'https://www.savoureux.fr/recette/profiteroles-chocolat-maison' },
  ],
}
