import { sel } from './commun.js'

export default {
  id: 'merveilles', nom: 'Merveilles', statut: 'validee',
  categories: ['patisserie-francaise'], etiquettes: ['Sud-Ouest', 'Mardi gras', 'beignets', 'friture'], difficulte: 'facile',
  temps: { preparation: 45, cuisson: 15, repos: 60 }, // cuisson : friture en plusieurs fois
  portions: 30, rendement: { nom: 'merveille', pluriel: 'merveilles', pas: 1, max: 180, texte: 'environ 30 merveilles' },
  ustensiles: ['Saladier', 'Râpe fine', 'Film alimentaire', 'Rouleau', 'Roulette ou couteau', 'Casserole profonde', 'Thermomètre de cuisson', 'Écumoire', 'Papier absorbant'],
  ingredients: [
    { id: 'farine', produit: 'farine', nom: 'Farine', groupe: 'Pâte', quantite: 500, unite: 'g' },
    { id: 'sucre', produit: 'sucre', groupe: 'Pâte', quantite: 100, unite: 'g' },
    { id: 'levure', produit: 'levure-chimique', groupe: 'Pâte', quantite: 1, unite: 'cac' },
    { ...sel, groupe: 'Pâte' },
    { id: 'beurre', produit: 'beurre', nom: 'Beurre', groupe: 'Pâte', quantite: 100, unite: 'g', preparation: 'mou' },
    { id: 'oeufs', produit: 'oeufs', groupe: 'Pâte', quantite: 3, unite: 'piece' },
    { id: 'lait', produit: 'lait', groupe: 'Pâte', quantite: 60, unite: 'ml' },
    { id: 'zeste', produit: 'citrons', nom: 'Citron', groupe: 'Pâte', quantite: 1, unite: 'piece', preparation: 'le zeste', ou: { nom: 'orange', quantite: 1, unite: 'piece' } },
    { id: 'parfum', produit: 'fleur-oranger', groupe: 'Pâte', quantite: 1, unite: 'cas', facultatif: true, ou: { nom: 'rhum', quantite: 1, unite: 'cas' } },
    { id: 'farine-plan', produit: 'farine', nom: 'Farine', groupe: 'Façonnage et cuisson', quantite: null, mesure: 'un peu', preparation: 'pour le plan de travail' },
    { id: 'huile', produit: 'huile-friture', groupe: 'Façonnage et cuisson', quantite: null, mesure: 'pour le bain' },
    { id: 'sucre-glace', produit: 'sucre-glace', groupe: 'Façonnage et cuisson', quantite: null, mesure: 'un peu', preparation: 'pour saupoudrer' },
  ],
  etapes: [
    {
      titre: 'Sabler', phase: 'preparation', ingredients: ['farine', 'sucre', 'levure', 'sel', 'beurre'],
      texte: 'Mélanger la farine, le sucre, la levure et le sel. Y frotter le beurre mou du bout des doigts.',
      signe: 'le mélange a l\'aspect du sable.',
    },
    {
      titre: 'Former la pâte', phase: 'preparation', ingredients: ['oeufs', 'lait', 'zeste', 'parfum'],
      texte: 'Ajouter les œufs, le lait et le zeste, avec la fleur d\'oranger ou le rhum si vous en mettez. Rassembler la pâte sans la pétrir longtemps.',
    },
    {
      titre: 'Laisser reposer au froid', phase: 'repos', ingredients: [], durees: [{ minutes: 60 }],
      texte: 'Filmer la pâte et la mettre au réfrigérateur.',
    },
    {
      titre: 'Étaler et découper', phase: 'preparation', ingredients: ['farine-plan'],
      texte: 'Étaler finement la pâte, à 2 ou 3 mm, sur un plan fariné. Y couper des losanges ou des rectangles et faire une entaille au centre de chacun.',
    },
    {
      titre: 'Frire', phase: 'cuisson', ingredients: ['huile'], durees: [{ nom: 'Par fournée', minutes: [1, 2] }], temperature: { valeur: [170, 180], lieu: 'Huile' },
      texte: 'Chauffer l\'huile et y plonger quelques merveilles à la fois. Les retourner pendant la cuisson.',
      signe: 'les merveilles sont dorées et gonflées.',
    },
    {
      titre: 'Égoutter et poudrer', phase: 'preparation', ingredients: ['sucre-glace'],
      texte: 'Poser les merveilles sur du papier absorbant. Les poudrer de sucre glace une fois tièdes.',
    },
  ],
  vigilance: [
    'L\'huile est très chaude : frire par petites fournées, sans surcharger le bain.',
    'Étaler finement la pâte : sinon les merveilles sont épaisses et dures.',
  ],
  conservation: { temperatureAmbiante: 'Quelques jours en boîte hermétique. Poudrer de sucre glace au moment de servir.' },
  sources: [
    { titre: 'Merveilles, beignets du Sud-Ouest', auteur: 'Cave Larégnère', url: 'https://cavelaregnere.com/blogs/recettes-de-cuisine/merveilles-beignets-du-sud-ouest-recette' },
    { titre: 'Merveilles, beignets du Sud-Ouest', auteur: 'Idées de génie', url: 'https://www.idees-de-genie.fr/cuisine/merveille-gateau-recette-traditionnelle-beignets-sud-ouest/' },
  ],
}
