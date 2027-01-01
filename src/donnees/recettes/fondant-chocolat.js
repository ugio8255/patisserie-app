import { sel } from './commun.js'

export default {
  id: 'fondant-chocolat', nom: 'Fondant au chocolat', statut: 'validee',
  categories: ['chocolat'], etiquettes: ['gâteau au chocolat', 'goûter'], difficulte: 'facile',
  temps: { preparation: 15, cuisson: 20, repos: 10 },
  portions: 6, rendement: { nom: 'part', pluriel: 'parts', pas: 1, max: 50, texte: '6 parts' },
  ustensiles: ['Moule rond de 22 cm', 'Casserole et bol pour le bain-marie', 'Saladier', 'Fouet', 'Tamis'],
  moule: { nom: 'Moule rond', forme: 'rond', diametre: 22, methode: 'surface' },
  ingredients: [
    { id: 'chocolat', produit: 'chocolat-noir', nom: 'Chocolat noir pâtissier', groupe: 'Fondant', quantite: 200, unite: 'g', preparation: '60 à 70 % de cacao' },
    { id: 'beurre', produit: 'beurre', nom: 'Beurre doux', groupe: 'Fondant', quantite: 150, unite: 'g' },
    { id: 'sucre', produit: 'sucre', groupe: 'Fondant', quantite: 100, unite: 'g' },
    { id: 'oeufs', produit: 'oeufs', groupe: 'Fondant', quantite: 3, unite: 'piece', preparation: 'à température ambiante' },
    { id: 'farine', produit: 'farine', nom: 'Farine', groupe: 'Fondant', quantite: 50, unite: 'g', preparation: 'tamisée' },
    { ...sel, groupe: 'Fondant' },
    { id: 'beurre-moule', pourMoule: true, produit: 'beurre', nom: 'Beurre', groupe: 'Moule', quantite: null, mesure: 'un peu', preparation: 'pour le moule' },
    { id: 'farine-moule', pourMoule: true, produit: 'farine', nom: 'Farine', groupe: 'Moule', quantite: null, mesure: 'un peu', preparation: 'pour le moule' },
  ],
  etapes: [
    {
      titre: 'Préparer le four et le moule', phase: 'preparation', ingredients: ['beurre-moule', 'farine-moule'], temperature: { valeur: 180, lieu: 'Four, à préchauffer' },
      texte: 'Allumer le four. Beurrer le moule, puis le fariner.',
    },
    {
      titre: 'Fondre le chocolat et le beurre', phase: 'preparation', ingredients: ['chocolat', 'beurre'],
      texte: 'Les faire fondre ensemble au bain-marie, puis laisser tiédir hors du feu.',
      signe: 'le mélange est lisse, tiède et sans morceau.',
    },
    {
      titre: 'Fouetter les œufs et le sucre', phase: 'preparation', ingredients: ['oeufs', 'sucre'], durees: [{ minutes: 1 }],
      texte: 'Battre les œufs avec le sucre.',
      signe: 'le mélange commence à pâlir.',
    },
    {
      titre: 'Réunir', phase: 'preparation', ingredients: [],
      texte: 'Verser le chocolat tiède sur les œufs, sans cesser de mélanger.',
    },
    {
      titre: 'Ajouter la farine', phase: 'preparation', ingredients: ['farine', 'sel'],
      texte: 'Incorporer la farine tamisée et le sel, puis verser la pâte dans le moule.',
    },
    {
      titre: 'Cuire', phase: 'cuisson', ingredients: [], durees: [{ nom: 'Environ', minutes: 20 }], temperature: { valeur: 180, lieu: 'Four' },
      texte: 'Enfourner et sortir le gâteau dès qu\'il est prêt, sans prolonger.',
      signe: 'les bords sont pris et le centre est encore fondant.',
    },
    {
      titre: 'Reposer', phase: 'repos', ingredients: [], durees: [{ minutes: 10 }],
      texte: 'Attendre la fin du minuteur avant de démouler.',
    },
  ],
  vigilance: ['Le chocolat ne doit jamais être trop chaud quand il rejoint les œufs.', 'Le centre doit rester fondant : ne pas prolonger la cuisson.'],
  conservation: { temperatureAmbiante: '3 jours, emballé.', refrigerateur: 'Possible. Tiédir avant de servir.' },
  notes: ['Le sucre varie de 100 à 150 g selon les sources ; 100 g est la valeur retenue ici, pour un chocolat à 64-70 %.'],
  sources: [
    { titre: 'Fondant au chocolat', auteur: 'La Baie des Gourmandises', url: 'https://labaiedesgourmandises.fr/fondant-au-chocolat' },
    { titre: 'Fondant au chocolat facile', auteur: 'Gâteaux Chocolat', url: 'https://gateaux-chocolat.fr/recette/recette-fondant-au-chocolat-facile/' },
  ],
}
