import { sel } from './commun.js'

export default {
  id: 'financiers', nom: 'Financiers', statut: 'validee',
  categories: ['biscuits'], etiquettes: ['goûter', 'petits gâteaux', 'blancs d\'œufs', 'beurre noisette'], difficulte: 'facile',
  temps: { preparation: 20, cuisson: [13, 15], repos: 30 },
  portions: 12, rendement: { nom: 'financier', pluriel: 'financiers', pas: 1, max: 96, texte: '12 financiers' },
  ustensiles: ['Moule à financiers', 'Casserole', 'Passoire fine', 'Saladier', 'Tamis', 'Grille'],
  ingredients: [
    { id: 'amande', produit: 'poudre-amandes', groupe: 'Pâte', quantite: 100, unite: 'g' },
    { id: 'sucre-glace', produit: 'sucre-glace', groupe: 'Pâte', quantite: 150, unite: 'g' },
    { id: 'farine', produit: 'farine', nom: 'Farine', groupe: 'Pâte', quantite: 50, unite: 'g' },
    { id: 'blancs', produit: 'blancs', groupe: 'Pâte', quantite: 4, unite: 'piece', preparation: 'environ 120 g pour 4 blancs, non battus' },
    { id: 'beurre', produit: 'beurre', nom: 'Beurre doux', groupe: 'Pâte', quantite: 100, unite: 'g', preparation: 'en beurre noisette' },
    { ...sel, groupe: 'Pâte' },
    { id: 'amandes', produit: 'amandes-effilees', groupe: 'Finition', quantite: null, mesure: 'un peu', facultatif: true },
    { id: 'beurre-moule', pourMoule: true, produit: 'beurre', nom: 'Beurre', groupe: 'Moule', quantite: null, mesure: 'un peu', preparation: 'pour les empreintes' },
  ],
  etapes: [
    {
      titre: 'Faire le beurre noisette', phase: 'preparation', ingredients: ['beurre'],
      texte: 'Faire fondre le beurre à feu moyen et le laisser colorer. Le filtrer, puis le laisser tiédir.',
      signe: 'il est doré et sent la noisette.',
    },
    {
      titre: 'Mélanger les poudres', phase: 'preparation', ingredients: ['amande', 'sucre-glace', 'farine', 'sel'],
      texte: 'Tamiser ensemble la poudre d\'amandes, le sucre glace, la farine et le sel.',
    },
    {
      titre: 'Ajouter les blancs', phase: 'preparation', ingredients: ['blancs'],
      texte: 'Verser les blancs tels quels, sans les monter, et mélanger.',
      signe: 'la pâte est lisse.',
    },
    {
      titre: 'Incorporer le beurre', phase: 'preparation', ingredients: [],
      texte: 'Verser le beurre noisette tiède en filet, en mélangeant.',
    },
    {
      titre: 'Laisser reposer au froid', phase: 'repos', ingredients: [], durees: [{ minutes: 30 }],
      texte: 'Couvrir la pâte et la mettre au réfrigérateur.',
    },
    {
      titre: 'Remplir les empreintes', phase: 'preparation', ingredients: ['beurre-moule', 'amandes'], temperature: { valeur: 180, lieu: 'Four, à préchauffer' },
      texte: 'Allumer le four. Beurrer les empreintes et les remplir aux trois quarts. Parsemer d\'amandes effilées si vous en mettez.',
    },
    {
      titre: 'Cuire', phase: 'cuisson', ingredients: [], durees: [{ minutes: [13, 15] }], temperature: { valeur: 180, lieu: 'Four' },
      texte: 'Enfourner dans le four chaud.',
      signe: 'les bords sont dorés et le centre reste moelleux.',
    },
    {
      titre: 'Démouler', phase: 'preparation', ingredients: [],
      texte: 'Démouler les financiers et les poser sur une grille.',
    },
  ],
  vigilance: ['Ne jamais monter les blancs en neige.', 'Le beurre noisette doit être tiède, pas brûlant, quand il rejoint la pâte.'],
  conservation: { temperatureAmbiante: '3 jours en boîte hermétique.', refrigerateur: 'À éviter : le froid les raffermit.' },
  sources: [
    { titre: 'Financiers', auteur: 'The French Recipe', url: 'https://thefrenchrecipe.com/fr/recettes/financiers' },
    { titre: 'Réutiliser les blancs d\'œufs dans les financiers', auteur: 'Graine de Gâteau', url: 'https://www.grainedegateau.com/trucs-anti-gaspillage-reutiliser-les-blancs-doeufs-dans-les-financiers' },
  ],
}
