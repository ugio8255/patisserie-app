import { sel } from './commun.js'

export default {
  id: 'genoise', nom: 'Génoise nature', statut: 'validee',
  categories: ['pates-base'], etiquettes: ['base', 'biscuit', 'entremets'], difficulte: 'moyenne',
  temps: { preparation: 30, cuisson: [25, 30], repos: 60 },
  portions: 8, rendement: { nom: 'part', pluriel: 'parts', pas: 1, max: 50, texte: '6 à 8 parts' },
  ustensiles: ['Moule rond de 24 cm', 'Saladier', 'Casserole pour le bain-marie', 'Batteur électrique', 'Tamis', 'Maryse'],
  moule: { nom: 'Moule rond', forme: 'rond', diametre: 24, methode: 'surface' },
  ingredients: [
    { id: 'oeufs', produit: 'oeufs', groupe: 'Génoise', quantite: 4, unite: 'piece', preparation: 'à température ambiante' },
    { id: 'sucre', produit: 'sucre', groupe: 'Génoise', quantite: 120, unite: 'g' },
    { id: 'farine', produit: 'farine', nom: 'Farine T45 ou T55', groupe: 'Génoise', quantite: 120, unite: 'g', preparation: 'tamisée' },
    { ...sel, groupe: 'Génoise' },
    { id: 'beurre', produit: 'beurre', nom: 'Beurre', groupe: 'Génoise', quantite: 50, unite: 'g', facultatif: true, preparation: 'fondu et tiède, pour une mie plus moelleuse' },
    { id: 'beurre-moule', pourMoule: true, produit: 'beurre', nom: 'Beurre', groupe: 'Moule', quantite: null, mesure: 'un peu', preparation: 'pour le moule' },
    { id: 'farine-moule', pourMoule: true, produit: 'farine', nom: 'Farine', groupe: 'Moule', quantite: null, mesure: 'un peu', preparation: 'pour le moule' },
  ],
  etapes: [
    {
      titre: 'Préparer le four et le moule', phase: 'preparation', ingredients: ['beurre-moule', 'farine-moule'], temperature: { valeur: 180, lieu: 'Four, chaleur statique' },
      texte: 'Allumer le four. Beurrer le moule, puis le fariner.',
    },
    {
      titre: 'Monter les œufs et le sucre', phase: 'preparation', ingredients: ['oeufs', 'sucre', 'sel'], durees: [{ minutes: [8, 10] }], temperature: { valeur: 45, lieu: 'Mélange, maximum' },
      texte: 'Fouetter les œufs, le sucre et le sel au-dessus d\'un bain-marie frémissant, sans trop chauffer. Retirer du feu et continuer au batteur. Le minuteur couvre les deux temps.',
      signe: 'le volume a triplé et la pâte retombe en ruban épais.',
    },
    {
      titre: 'Incorporer la farine', phase: 'preparation', ingredients: ['farine'],
      texte: 'Ajouter la farine tamisée en trois fois. La mêler à la maryse, en soulevant la pâte de bas en haut.',
    },
    {
      titre: 'Ajouter le beurre, si vous en mettez', phase: 'preparation', ingredients: ['beurre'],
      texte: 'Détendre le beurre tiède dans deux cuillerées de pâte, puis incorporer ce mélange au reste avec douceur.',
    },
    {
      titre: 'Cuire', phase: 'cuisson', ingredients: [], temperature: { valeur: 180, lieu: 'Four, chaleur statique' },
      durees: [{ nom: 'Cuisson', minutes: [25, 30] }, { nom: 'Sans ouvrir le four, dès le début', minutes: 20, inclus: true }],
      texte: 'Verser la pâte dans le moule et enfourner aussitôt. Garder la porte fermée au début de la cuisson.',
      signe: 'la génoise est dorée, élastique au toucher, et se décolle légèrement des bords.',
    },
    {
      titre: 'Refroidir', phase: 'repos', ingredients: [], durees: [{ minutes: 60 }],
      texte: 'Démouler la génoise et la laisser refroidir complètement avant de la couper.',
    },
  ],
  vigilance: ['Toujours tamiser la farine.', 'Travailler avec douceur : la mousse écrasée ne remonte pas.', 'La génoise classique se fait sans levure chimique.'],
  conservation: { temperatureAmbiante: '2 jours, filmée.', congelation: 'Possible.' },
  notes: ['La référence donne 6 à 8 parts. Le recalcul part de 8.'],
  sources: [
    { titre: 'Génoise', auteur: 'Cuisinons Ensemble', url: 'https://cuisinonsensemble.fr/genoise/' },
    { titre: 'La véritable génoise', auteur: 'Fête Anniversaire', url: 'https://www.feteanniversaire.fr/blog/recette-de-la-veritable-genoise/' },
  ],
}
