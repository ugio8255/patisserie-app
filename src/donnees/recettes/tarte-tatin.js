export default {
  id: 'tarte-tatin', nom: 'Tarte Tatin', statut: 'validee',
  categories: ['tartes'], etiquettes: ['pommes', 'caramel', 'tarte renversée'], difficulte: 'moyenne',
  temps: { preparation: 40, cuisson: [45, 50], repos: [65, 70] }, // pâte 15 + pommes et montage 25 ; cuisson : caramel 10 + pommes 10 + four ; repos : pâte 60 + tiédissement 5 à 10
  portions: 6, rendement: { nom: 'part', pluriel: 'parts', pas: 1, max: 48, texte: '6 parts' },
  ustensiles: ['Moule ou poêle de 24 cm allant au four', 'Saladier', 'Film alimentaire', 'Rouleau', 'Économe', 'Maniques', 'Plat de service'],
  moule: { nom: 'Moule ou poêle allant au four', forme: 'rond', diametre: 24, methode: 'surface' },
  inclut: { recette: 'pate-sablee', etapes: 3 }, // jusqu'au repos : la pâte couvre les pommes, sans fonçage
  ingredients: [
    { id: 'pommes', produit: 'pommes', groupe: 'Pommes au caramel', quantite: 6, unite: 'piece', preparation: 'environ 1 kg pour 6 pommes ; Golden, Reine des reinettes ou Gala' },
    { id: 'sucre', produit: 'sucre', groupe: 'Pommes au caramel', quantite: 150, unite: 'g' },
    { id: 'beurre', produit: 'beurre', nom: 'Beurre', groupe: 'Pommes au caramel', quantite: 100, unite: 'g' },
    { id: 'citron', produit: 'citrons', nom: 'Jus de citron', groupe: 'Pommes au caramel', quantite: 1, unite: 'cas', achatPieces: 1, facultatif: true },
    { id: 'cannelle', produit: 'cannelle', groupe: 'Pommes au caramel', quantite: 1, unite: 'pincee', facultatif: true },
  ],
  etapes: [
    {
      titre: 'Préparer les pommes', phase: 'preparation', ingredients: ['pommes', 'citron'], temperature: { valeur: 180, lieu: 'Four, à préchauffer' },
      texte: 'Allumer le four. Peler les pommes, ôter le cœur et les couper en quartiers épais. Les arroser de jus de citron si vous en mettez.',
    },
    {
      titre: 'Faire le caramel', phase: 'cuisson', ingredients: ['beurre', 'sucre'],
      texte: 'Faire fondre le beurre dans la poêle allant au four. Ajouter le sucre et le laisser caraméliser sans remuer.',
      signe: 'le caramel est doré.',
    },
    {
      titre: 'Cuire les pommes au caramel', phase: 'cuisson', ingredients: ['cannelle'], durees: [{ nom: 'À feu doux', minutes: 10 }],
      texte: 'Ranger les quartiers sur le caramel, côté bombé vers le fond, en les serrant le plus possible. Ajouter la cannelle si vous en mettez. Les arroser de caramel pendant la cuisson.',
    },
    {
      titre: 'Couvrir de pâte', phase: 'preparation', ingredients: [],
      texte: 'Étaler la pâte en un disque un peu plus grand que la poêle. Le poser sur les pommes et glisser le bord entre les pommes et la paroi.',
    },
    {
      titre: 'Cuire au four', phase: 'cuisson', ingredients: [], durees: [{ minutes: [25, 30] }], temperature: { valeur: 180, lieu: 'Four' },
      texte: 'Enfourner la poêle.',
      signe: 'la pâte est bien dorée.',
    },
    {
      titre: 'Laisser tiédir', phase: 'repos', ingredients: [], durees: [{ minutes: [5, 10] }],
      texte: 'Sortir la poêle avec des maniques et attendre avant de la retourner.',
    },
    {
      titre: 'Retourner', phase: 'preparation', ingredients: [],
      texte: 'Poser un plat sur la poêle et renverser le tout d\'un seul geste. Servir tiède.',
    },
  ],
  vigilance: [
    'Le caramel est brûlant et colle à la peau : travailler avec des maniques.',
    'Bien serrer les pommes : elles réduisent à la cuisson.',
    'Retourner la tarte tiède : brûlante, elle est dangereuse ; froide, le caramel fige dans le moule.',
  ],
  conservation: { refrigerateur: '2 jours. Réchauffer 10 min à 150 °C.' },
  sources: [
    { titre: 'Tarte Tatin, recette traditionnelle', auteur: 'La Minute Gourmande Paris', url: 'https://www.laminutegourmandeparis.com/post/tarte-tatin-recette-traditionnelle' },
    { titre: 'Tarte Tatin aux pommes', auteur: 'Maman Recettes', url: 'https://mamanrecettes.com/delice-tarte-tatin-pommes-regal-inegale/' },
  ],
}
