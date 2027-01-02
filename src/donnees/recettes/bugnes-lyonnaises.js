import { sel } from './commun.js'

export default {
  id: 'bugnes-lyonnaises', nom: 'Bugnes lyonnaises', statut: 'validee',
  categories: ['patisserie-francaise'], etiquettes: ['Lyon', 'Mardi gras', 'Carnaval', 'pâte levée', 'friture'], difficulte: 'moyenne',
  temps: { preparation: 40, cuisson: [20, 30], repos: [255, 350] }, // repos : levure 5-10 + levée 60-120 + froid 120 + hors du froid 10 + pousse 60-90 ; cuisson : friture en plusieurs fois
  portions: 30, rendement: { nom: 'bugne', pluriel: 'bugnes', pas: 1, max: 180, texte: '30 à 40 bugnes, selon la taille' },
  ustensiles: ['Robot pétrin ou grand saladier', 'Râpe fine', 'Torchon', 'Film alimentaire', 'Rouleau', 'Roulette ou couteau', 'Casserole profonde ou friteuse', 'Thermomètre de cuisson', 'Écumoire', 'Papier absorbant'],
  ingredients: [
    { id: 'farine', produit: 'farine', nom: 'Farine T45 ou T55', groupe: 'Pâte', quantite: 500, unite: 'g' },
    { id: 'sucre', produit: 'sucre', groupe: 'Pâte', quantite: 20, unite: 'g' },
    { ...sel, groupe: 'Pâte', quantite: 10, unite: 'g' },
    { id: 'levure', produit: 'levure-boulangere', nom: 'Levure boulangère fraîche', groupe: 'Pâte', quantite: 15, unite: 'g', ou: { nom: 'levure sèche', quantite: 5, unite: 'g' } },
    { id: 'oeufs', produit: 'oeufs', nom: 'Œufs moyens', groupe: 'Pâte', quantite: 4, unite: 'piece', preparation: 'environ 200 g sans coquille pour 30 bugnes' },
    { id: 'beurre', produit: 'beurre', nom: 'Beurre doux', groupe: 'Pâte', quantite: 100, unite: 'g', preparation: 'mou, en dés' },
    { id: 'lait', produit: 'lait', groupe: 'Pâte', quantite: 60, unite: 'ml', preparation: 'tiède, 35 °C au plus' },
    { id: 'fleur', produit: 'fleur-oranger', groupe: 'Pâte', quantite: 2, unite: 'cas' },
    { id: 'zeste', produit: 'citrons', nom: 'Citron non traité', groupe: 'Pâte', quantite: 1, unite: 'piece', preparation: 'le zeste', facultatif: true, ou: { nom: 'orange', quantite: 1, unite: 'piece' } },
    { id: 'farine-plan', produit: 'farine', nom: 'Farine', groupe: 'Façonnage et cuisson', quantite: null, mesure: 'un peu', preparation: 'pour le plan de travail' },
    { id: 'huile', produit: 'huile-friture', groupe: 'Façonnage et cuisson', quantite: [1.5, 2], unite: 'l', preparation: 'tournesol ou arachide' },
    { id: 'sucre-glace', produit: 'sucre-glace', groupe: 'Façonnage et cuisson', quantite: null, mesure: 'un peu', preparation: 'pour saupoudrer' },
  ],
  etapes: [
    {
      titre: 'Réveiller la levure', phase: 'repos', ingredients: ['levure', 'lait'], durees: [{ minutes: [5, 10] }],
      texte: 'Délayer la levure dans le lait tiède, avec une petite cuillère prise sur le sucre de la recette.',
      signe: 'le mélange mousse.',
    },
    {
      titre: 'Pétrir la base', phase: 'preparation', ingredients: ['farine', 'sel', 'sucre', 'zeste', 'oeufs', 'fleur'], durees: [{ minutes: [5, 7] }],
      texte: 'Mélanger la farine, le sel et le reste du sucre, avec le zeste si vous en mettez. Ajouter les œufs battus, la fleur d\'oranger et la levure délayée. Pétrir à vitesse lente.',
      signe: 'la pâte commence à se lisser ; elle colle encore.',
    },
    {
      titre: 'Incorporer le beurre', phase: 'preparation', ingredients: ['beurre'], durees: [{ nom: 'Une fois tout le beurre absorbé', minutes: [5, 8] }],
      texte: 'Ajouter le beurre mou en trois ou quatre fois, sans cesser de pétrir. Lancer ensuite le minuteur et pétrir un peu plus vite.',
      signe: 'un morceau de pâte s\'étire en voile fin sans se déchirer.',
    },
    {
      titre: 'Première levée', phase: 'repos', ingredients: [], durees: [{ minutes: [60, 120] }],
      texte: 'Mettre la pâte en boule, la couvrir et la laisser lever à température ambiante.',
      signe: 'la pâte a doublé de volume.',
    },
    {
      titre: 'Repos au froid', phase: 'repos', ingredients: [], durees: [{ nom: 'Au réfrigérateur, au moins', minutes: 120 }, { nom: 'Puis hors du froid', minutes: 10 }],
      texte: 'Chasser l\'air d\'un coup de poing, reformer la boule, la couvrir et la mettre au réfrigérateur. Elle peut y passer la nuit. La sortir un peu avant de l\'étaler.',
      signe: 'la pâte est raffermie.',
    },
    {
      titre: 'Étaler et façonner', phase: 'preparation', ingredients: ['farine-plan'],
      texte: 'Étaler la pâte à 3 ou 4 mm sur un plan bien fariné. Couper des losanges de 5 à 6 cm sur 3 à 4 cm. Fendre le centre de chacun et y passer une pointe.',
    },
    {
      titre: 'Dernière pousse', phase: 'repos', ingredients: [], durees: [{ minutes: [60, 90] }],
      texte: 'Poser les bugnes espacées sur une plaque farinée, les couvrir d\'un torchon et les laisser lever à température ambiante.',
      signe: 'elles ont légèrement gonflé, sans forcément doubler.',
    },
    {
      titre: 'Frire', phase: 'cuisson', ingredients: ['huile'], durees: [{ nom: 'Par fournée', minutes: 2 }], temperature: { valeur: 180, lieu: 'Huile' },
      texte: 'Plonger 4 à 6 bugnes à la fois dans l\'huile chaude. Les retourner à mi-cuisson.',
      signe: 'les bugnes sont gonflées et dorées des deux côtés.',
    },
    {
      titre: 'Égoutter et poudrer', phase: 'preparation', ingredients: ['sucre-glace'],
      texte: 'Égoutter les bugnes sur du papier absorbant. Les poudrer de sucre glace encore tièdes.',
    },
  ],
  vigilance: [
    'L\'huile est très chaude : ne jamais la quitter des yeux et frire par petites fournées. En cas de feu, couvrir et ne jamais verser d\'eau.',
    'Erreur fréquente : une huile pas assez chaude ou trop de bugnes à la fois. Elles deviennent grasses.',
    'Erreur fréquente : un lait trop chaud, qui tue la levure, ou des repos écourtés. Les bugnes ne gonflent pas.',
    'La pâte colle : fariner le plan de travail plutôt que la pâte, qui deviendrait sèche.',
  ],
  substitutions: [
    { ingredient: 'fleur', par: 'une cuillère à soupe de rhum ambré', limites: 'Le parfum change, pas la levée.', allergenes: [] },
  ],
  conservation: { temperatureAmbiante: 'Les sources ne donnent pas de durée : les manger de préférence le jour même.' },
  notes: [
    'La source s\'inspire des proportions d\'une recette de Christophe Felder, qu\'elle dit avoir simplifiée.',
    'La seconde source prend aussi 500 g de farine et 4 œufs, mais 125 g de beurre, 15 g de sucre et 12 g de levure fraîche. Elle frit à 170 °C.',
  ],
  sources: [
    { titre: 'Bugnes moelleuses : la recette lyonnaise', auteur: 'Le Garde-Temps', url: 'https://restaurant-legardetemps.fr/bugnes-moelleuses-lyonnaises-recette/' },
    { titre: 'Bugnes lyonnaises légères et moelleuses', auteur: 'Gâteau et cuisine Rachida', url: 'https://gateauetcuisinerachida.com/bugnes-lyonnaises/' },
  ],
}
