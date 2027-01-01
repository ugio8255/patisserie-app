export default {
  id: 'tarte-aux-pommes', nom: 'Tarte aux pommes', statut: 'validee',
  categories: ['tartes'], etiquettes: ['rosace', 'dessert familial'], difficulte: 'facile',
  temps: { preparation: 35, cuisson: [35, 40], repos: 90, plus: ['tiédissement'] }, // pâte 15 + garniture 20 ; repos 60 + 30
  portions: 8, rendement: { nom: 'part', pluriel: 'parts', pas: 1, max: 50, texte: '8 parts' },
  ustensiles: ['Moule à tarte de 24 cm', 'Rouleau', 'Économe', 'Couteau ou mandoline', 'Pinceau'],
  moule: { nom: 'Moule à tarte', forme: 'rond', diametre: 24, methode: 'surface' },
  inclut: { recette: 'pate-sablee', etapes: 4 }, // jusqu'au fonçage, sans la cuisson à blanc
  ingredients: [
    { id: 'pommes', produit: 'pommes', groupe: 'Garniture', quantite: 5, unite: 'piece', preparation: 'environ 900 g pour 5 pommes ; Golden, Gala ou Reine des reinettes' },
    { id: 'citron', produit: 'citrons', nom: 'Citron', groupe: 'Garniture', quantite: 0.5, unite: 'piece', preparation: 'le jus' },
    { id: 'sucre', produit: 'sucre', groupe: 'Garniture', quantite: 40, unite: 'g' },
    { id: 'beurre', produit: 'beurre', nom: 'Beurre', groupe: 'Garniture', quantite: 20, unite: 'g', preparation: 'fondu' },
    { id: 'cannelle', produit: 'cannelle', groupe: 'Garniture', quantite: 1, unite: 'cac', facultatif: true },
    { id: 'amande', produit: 'poudre-amandes', groupe: 'Garniture', quantite: 30, unite: 'g', facultatif: true, preparation: 'pour le fond' },
    { id: 'confiture', produit: 'confiture-abricot', groupe: 'Garniture', quantite: 2, unite: 'cas', facultatif: true, preparation: 'pour le nappage' },
  ],
  etapes: [
    {
      titre: 'Remettre le fond au froid', phase: 'repos', ingredients: [], durees: [{ minutes: 30 }],
      texte: 'Placer le moule foncé et piqué au réfrigérateur.',
    },
    {
      titre: 'Préparer les pommes', phase: 'preparation', ingredients: ['pommes', 'citron'], temperature: { valeur: 180, lieu: 'Four, à préchauffer' },
      texte: 'Allumer le four. Peler les pommes, ôter le cœur et les couper en lamelles de 2 à 3 mm. Les arroser tout de suite de jus de citron pour qu\'elles restent claires.',
    },
    {
      titre: 'Garnir en rosace', phase: 'preparation', ingredients: ['amande', 'beurre', 'sucre', 'cannelle'],
      texte: 'Répartir la poudre d\'amandes sur le fond si vous en mettez. Ranger les lamelles en rosace bien serrée. Passer le beurre fondu au pinceau, puis parsemer de sucre, et de cannelle si vous l\'aimez.',
    },
    {
      titre: 'Cuire', phase: 'cuisson', ingredients: [], durees: [{ minutes: [35, 40] }], temperature: { valeur: 180, lieu: 'Four' },
      texte: 'Enfourner. En fin de cuisson, soulever un peu la pâte pour regarder le dessous.',
      signe: 'le bord des pommes est doré et la pâte est cuite dessous.',
    },
    {
      titre: 'Napper et tiédir', phase: 'repos', ingredients: ['confiture'],
      texte: 'Étaler au pinceau la confiture tiédie, si vous en mettez. Laisser tiédir la tarte avant de la démouler.',
    },
  ],
  vigilance: ['Des lamelles régulières et serrées cuisent toutes en même temps.', 'Choisir des pommes qui tiennent à la cuisson.'],
  conservation: { temperatureAmbiante: '2 jours.', refrigerateur: 'Au-delà de 2 jours.' },
  sources: [
    { titre: 'Tarte aux pommes grand-mère', auteur: 'Recettissimo', url: 'https://recettissimo.fr/tarte-aux-pommes-grand-mere/' },
    { titre: 'Tarte aux pommes, compotée fondante et rosace dorée', auteur: 'Easy Délice', url: 'https://easydelice.net/tarte-aux-pommes-compotee-fondante-et-rosace-doree/' },
  ],
}
