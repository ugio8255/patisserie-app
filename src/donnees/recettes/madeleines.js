import { sel } from './commun.js'

export default {
  id: 'madeleines', nom: 'Madeleines', statut: 'validee',
  categories: ['biscuits'], etiquettes: ['goûter', 'petits gâteaux'], difficulte: 'facile',
  temps: { preparation: 20, cuisson: [10, 12], repos: 60 },
  portions: 12, rendement: { nom: 'madeleine', pluriel: 'madeleines', pas: 1, max: 96, texte: '12 madeleines' },
  ustensiles: ['Plaque à madeleines', 'Saladier', 'Fouet', 'Tamis', 'Grille'],
  ingredients: [
    { id: 'farine', produit: 'farine', nom: 'Farine', groupe: 'Pâte', quantite: 150, unite: 'g', preparation: 'tamisée' },
    { id: 'sucre', produit: 'sucre', groupe: 'Pâte', quantite: 130, unite: 'g' },
    { id: 'oeufs', produit: 'oeufs', groupe: 'Pâte', quantite: 3, unite: 'piece' },
    { id: 'beurre', produit: 'beurre', nom: 'Beurre doux', groupe: 'Pâte', quantite: 125, unite: 'g', preparation: 'fondu et tiède' },
    { id: 'levure', produit: 'levure-chimique', groupe: 'Pâte', quantite: 5, unite: 'g' },
    { id: 'lait', produit: 'lait', groupe: 'Pâte', quantite: 2, unite: 'cas' },
    { id: 'zeste', produit: 'citrons', nom: 'Zeste de citron', groupe: 'Pâte', quantite: null, mesure: 'selon le goût', facultatif: true },
    { ...sel, groupe: 'Pâte' },
    { id: 'beurre-moule', pourMoule: true, produit: 'beurre', nom: 'Beurre', groupe: 'Moule', quantite: null, mesure: 'un peu', preparation: 'pour les empreintes' },
  ],
  etapes: [
    {
      titre: 'Fouetter les œufs et le sucre', phase: 'preparation', ingredients: ['oeufs', 'sucre'],
      texte: 'Battre les œufs avec le sucre.',
      signe: 'le mélange est pâle et mousseux.',
    },
    {
      titre: 'Incorporer les poudres', phase: 'preparation', ingredients: ['farine', 'levure', 'sel', 'zeste'],
      texte: 'Tamiser la farine, la levure et le sel sur les œufs, puis mélanger. Ajouter le zeste si vous en mettez.',
    },
    {
      titre: 'Ajouter le lait et le beurre', phase: 'preparation', ingredients: ['lait', 'beurre'],
      texte: 'Verser le lait, puis le beurre fondu tiède en filet, en mélangeant.',
    },
    {
      titre: 'Laisser reposer au froid', phase: 'repos', ingredients: [], durees: [{ minutes: 60 }],
      texte: 'Couvrir la pâte et la mettre au réfrigérateur. C\'est ce repos qui donne la bosse.',
    },
    {
      titre: 'Remplir les empreintes', phase: 'preparation', ingredients: ['beurre-moule'], temperature: { valeur: 200, lieu: 'Four, à préchauffer' },
      texte: 'Allumer le four et attendre qu\'il soit bien chaud. Beurrer les empreintes et les remplir aux trois quarts de pâte froide.',
    },
    {
      titre: 'Cuire', phase: 'cuisson', ingredients: [], durees: [{ minutes: [10, 12] }], temperature: { valeur: 200, lieu: 'Four' },
      texte: 'Enfourner aussitôt les empreintes remplies.',
      signe: 'les bords sont dorés et la bosse est formée.',
    },
    {
      titre: 'Démouler', phase: 'preparation', ingredients: [],
      texte: 'Démouler dès la sortie du four et poser les madeleines sur une grille.',
    },
  ],
  vigilance: ['Une pâte bien froide dans un four bien chaud : c\'est ce qui forme la bosse.', 'Ne pas trop remplir les empreintes.'],
  conservation: { temperatureAmbiante: 'Meilleures le jour même ; 2 jours en boîte hermétique.' },
  notes: ['Avec des quantités très proches, une des sources annonce environ 24 madeleines. Selon la taille des empreintes, il peut rester de la pâte : la garder au froid pour une deuxième fournée.'],
  sources: [
    { titre: 'Madeleines faciles', auteur: 'Cuginis', url: 'https://cuginis.fr/madeleines-faciles-bosse-repos-froid-cuisson-deux-temps/' },
    { titre: 'Madeleines', auteur: 'Cuisine de chef', url: 'https://cuisine-de-chef.fr/madeleines/' },
  ],
}
