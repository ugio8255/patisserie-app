import { sel } from './commun.js'

export default {
  id: 'brioche-pralines', nom: 'Brioche aux pralines roses', statut: 'validee',
  categories: ['gateaux'], etiquettes: ['brioche', 'pâte levée', 'goûter'], difficulte: 'moyenne',
  temps: { preparation: 50, cuisson: [30, 35], repos: 150, plus: ['refroidissement'] }, // repos : pousse 90 + apprêt 60
  portions: 8, rendement: { nom: 'part', pluriel: 'parts', pas: 1, max: 48, texte: 'une brioche ronde de 22 cm, 8 parts' },
  ustensiles: ['Moule rond de 22 cm', 'Robot pétrin ou grand saladier', 'Rouleau', 'Pinceau', 'Torchon', 'Grille'],
  moule: { nom: 'Moule rond', forme: 'rond', diametre: 22, methode: 'surface' },
  ingredients: [
    { id: 'farine', produit: 'farine', nom: 'Farine T45 ou gruau', groupe: 'Pâte', quantite: 500, unite: 'g' },
    { id: 'levure', produit: 'levure-boulangere', nom: 'Levure boulangère fraîche', groupe: 'Pâte', quantite: 20, unite: 'g', ou: { nom: 'levure sèche', quantite: 7, unite: 'g' } },
    { id: 'lait', produit: 'lait', groupe: 'Pâte', quantite: 50, unite: 'ml', preparation: 'tiède' },
    { id: 'oeufs', produit: 'oeufs', groupe: 'Pâte', quantite: 4, unite: 'piece' },
    { id: 'sucre', produit: 'sucre', groupe: 'Pâte', quantite: 60, unite: 'g' },
    { ...sel, groupe: 'Pâte', quantite: 10, unite: 'g' },
    { id: 'beurre', produit: 'beurre', nom: 'Beurre doux', groupe: 'Pâte', quantite: 250, unite: 'g', preparation: 'mou' },
    { id: 'pralines', produit: 'pralines-roses', groupe: 'Garniture', quantite: 200, unite: 'g', preparation: 'concassées' },
    { id: 'dorure', produit: 'jaunes', nom: 'Jaune d\'œuf', groupe: 'Garniture', quantite: 1, unite: 'piece', preparation: 'pour la dorure' },
    { id: 'beurre-moule', pourMoule: true, produit: 'beurre', nom: 'Beurre', groupe: 'Moule', quantite: null, mesure: 'un peu', preparation: 'pour le moule' },
  ],
  etapes: [
    {
      titre: 'Délayer la levure', phase: 'preparation', ingredients: ['levure', 'lait'],
      texte: 'Délayer la levure dans le lait à peine tiède, jamais chaud.',
    },
    {
      titre: 'Mélanger les poudres', phase: 'preparation', ingredients: ['farine', 'sucre', 'sel'],
      texte: 'Réunir la farine, le sucre et le sel. Bien disperser le sel : il ne doit pas toucher directement la levure.',
    },
    {
      titre: 'Premier pétrissage', phase: 'preparation', ingredients: ['oeufs'], durees: [{ minutes: [8, 10] }],
      texte: 'Ajouter la levure délayée et les œufs, puis pétrir. La pâte colle beaucoup au début : ne pas ajouter de farine.',
      signe: 'la pâte se décolle des parois.',
    },
    {
      titre: 'Incorporer le beurre et pétrir', phase: 'preparation', ingredients: ['beurre'], durees: [{ nom: 'Une fois tout le beurre absorbé', minutes: [8, 10] }],
      texte: 'Ajouter le beurre mou en plusieurs fois, en pétrissant entre chaque ajout. Lancer ensuite le minuteur et continuer à pétrir.',
      signe: 'la pâte est souple, élastique et colle encore un peu.',
    },
    {
      titre: 'Première pousse', phase: 'repos', ingredients: [], durees: [{ minutes: 90 }],
      texte: 'Couvrir la pâte et la laisser lever à température ambiante.',
      signe: 'la pâte a doublé de volume.',
    },
    {
      titre: 'Garnir et façonner', phase: 'preparation', ingredients: ['pralines', 'beurre-moule'],
      texte: 'Beurrer le moule. Appuyer sur la pâte pour chasser l\'air, puis l\'étaler en rectangle. Répartir les pralines, rouler, et former une boule ou un boudin à poser dans le moule.',
    },
    {
      titre: 'Apprêt', phase: 'repos', ingredients: [], durees: [{ minutes: 60 }], temperature: { valeur: 180, lieu: 'Four, à préchauffer avant la fin' },
      texte: 'Laisser lever une seconde fois dans le moule.',
      signe: 'la pâte a bien gonflé.',
    },
    {
      titre: 'Dorer', phase: 'preparation', ingredients: ['dorure'],
      texte: 'Passer le jaune d\'œuf au pinceau sur le dessus, sans appuyer.',
    },
    {
      titre: 'Cuire', phase: 'cuisson', ingredients: [], durees: [{ minutes: [30, 35] }], temperature: { valeur: 180, lieu: 'Four' },
      texte: 'Enfourner et surveiller la couleur.',
      signe: 'la brioche est bien dorée.',
    },
    {
      titre: 'Refroidir', phase: 'repos', ingredients: [],
      texte: 'Démouler la brioche et la laisser refroidir sur une grille.',
    },
  ],
  vigilance: ['Le lait doit être tiède : brûlant, il tue la levure.', 'La pâte est très collante au début, c\'est normal : ne pas rajouter de farine.'],
  conservation: { temperatureAmbiante: '3 jours, emballée.', congelation: 'Possible, en tranches.' },
  notes: ['Selon les sources, le beurre va de 100 à 250 g et les pralines de 150 à 250 g ; la version retenue ici est riche, avec 250 g de beurre et 200 g de pralines.'],
  sources: [
    { titre: 'Brioche de Saint-Genix aux pralines roses', auteur: 'Bi-Goût', url: 'https://www.bi-gout.com/brioche-saint-genix-pralines-roses/' },
    { titre: 'Brioche moelleuse aux pralines roses', auteur: 'Miam', url: 'https://miam.com/recette/brioche-moelleuse-aux-pralines-roses-speciale-fete-des-meres' },
  ],
}
