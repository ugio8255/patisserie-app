export default {
  id: 'buche-de-noel', nom: 'Bûche de Noël au chocolat', statut: 'validee',
  categories: ['fetes'], etiquettes: ['Noël', 'génoise roulée', 'crème au beurre'], difficulte: 'moyenne',
  temps: { preparation: 45, cuisson: [10, 12], repos: 150, plus: ['refroidissement'] }, // repos : froid 120 + sortie 30
  portions: 8, rendement: { nom: 'part', pluriel: 'parts', pas: 1, max: 48, texte: '8 parts' },
  ustensiles: ['Plaque et papier cuisson', 'Matériel de la génoise', 'Torchon propre', 'Batteur électrique', 'Spatule', 'Fourchette'],
  inclut: { recette: 'genoise', etapes: [1, 4], apres: 1, sans: ['beurre-moule', 'farine-moule'] }, // la pâte seulement : pas de moule, cuisson en plaque
  ingredients: [
    { id: 'beurre', produit: 'beurre', nom: 'Beurre', groupe: 'Crème au beurre au chocolat', quantite: 200, unite: 'g', preparation: 'mou' },
    { id: 'sucre-glace', produit: 'sucre-glace', groupe: 'Crème au beurre au chocolat', quantite: 150, unite: 'g' },
    { id: 'chocolat', produit: 'chocolat-noir', groupe: 'Crème au beurre au chocolat', quantite: 150, unite: 'g', preparation: 'fondu et tiédi' },
    { id: 'jaune', produit: 'jaunes', nom: 'Jaune d\'œuf', groupe: 'Crème au beurre au chocolat', quantite: 1, unite: 'piece', facultatif: true },
    { id: 'cacao', produit: 'cacao', groupe: 'Finition', quantite: null, mesure: 'un peu', facultatif: true },
    { id: 'sucre-finition', produit: 'sucre-glace', groupe: 'Finition', quantite: null, mesure: 'un peu', facultatif: true, preparation: 'pour saupoudrer' },
  ],
  etapes: [
    {
      titre: 'Préparer le four et la plaque', phase: 'preparation', ingredients: [], temperature: { valeur: 180, lieu: 'Four, à préchauffer' },
      texte: 'Allumer le four et couvrir une plaque de papier cuisson.',
    },
    {
      titre: 'Étaler et cuire la génoise', phase: 'cuisson', ingredients: [], durees: [{ minutes: [10, 12] }], temperature: { valeur: 180, lieu: 'Four' },
      texte: 'Étaler la pâte sur la plaque en couche régulière et enfourner aussitôt.',
      signe: 'la génoise est tout juste dorée et reste souple.',
    },
    {
      titre: 'Rouler à chaud', phase: 'repos', ingredients: [],
      texte: 'Retourner tout de suite la génoise sur un torchon humide et retirer le papier. La rouler avec le torchon et la laisser refroidir ainsi.',
    },
    {
      titre: 'Préparer la crème au beurre', phase: 'preparation', ingredients: ['beurre', 'sucre-glace', 'jaune', 'chocolat'],
      texte: 'Fouetter le beurre mou et le sucre glace jusqu\'à ce que le mélange soit pâle et mousseux. Ajouter le jaune si vous en mettez, puis le chocolat fondu tiède.',
    },
    {
      titre: 'Garnir et rouler', phase: 'preparation', ingredients: [],
      texte: 'Dérouler la génoise froide. Étaler les deux tiers de la crème, puis rouler serré, sans le torchon.',
    },
    {
      titre: 'Couvrir et strier', phase: 'preparation', ingredients: [],
      texte: 'Recouvrir la bûche du reste de crème. Passer une fourchette dessus pour imiter l\'écorce.',
    },
    {
      titre: 'Prendre au froid', phase: 'repos', ingredients: [], durees: [{ nom: 'Au moins', minutes: 120 }],
      texte: 'Mettre la bûche au réfrigérateur.',
    },
    {
      titre: 'Sortir et finir', phase: 'repos', ingredients: ['cacao', 'sucre-finition'], durees: [{ nom: 'Avant le service', minutes: 30 }],
      texte: 'Laisser la bûche à température ambiante. Au moment de servir, poudrer de cacao ou de sucre glace si vous le souhaitez.',
    },
  ],
  vigilance: [
    'Œuf cru : si vous mettez le jaune facultatif, il ne cuit pas ; dans ce cas, à éviter pour les jeunes enfants, les femmes enceintes, les personnes âgées ou immunodéprimées.',
    'La génoise se roule chaude : froide, elle casse.',
    'Le chocolat doit être tiède, jamais chaud, quand il rejoint le beurre.',
  ],
  conservation: { refrigerateur: '3 jours, couverte ; 24 h avec le jaune cru. La sortir 30 min avant de servir.' },
  sources: [
    { titre: 'Bûche de Noël façon grand-mère', auteur: 'Momy Cuisine', url: 'https://momycuisine.com/buche-de-noel-facon-grand-mere/' },
    { titre: 'Bûche de Noël à la crème au beurre et au chocolat', auteur: 'Gourmandises Belges', url: 'https://www.gourmandises-belges.com/buche-de-noel-a-la-creme-au-beurre-et-au-chocolat-une-recette-festive-et-economique' },
  ],
}
