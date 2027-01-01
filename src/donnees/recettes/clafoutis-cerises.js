import { sel } from './commun.js'

export default {
  id: 'clafoutis-cerises', nom: 'Clafoutis aux cerises', statut: 'validee',
  categories: ['fruits'], etiquettes: ['Limousin', 'dessert familial', 'été'], difficulte: 'facile',
  temps: { preparation: 20, cuisson: [35, 40], repos: 0, plus: ['tiédissement'] },
  portions: 6, rendement: { nom: 'part', pluriel: 'parts', pas: 1, max: 48, texte: 'un moule de 24 à 26 cm, 6 parts' },
  ustensiles: ['Moule de 24 à 26 cm', 'Saladier', 'Fouet', 'Passoire'],
  moule: { nom: 'Moule rond', forme: 'rond', diametre: 24, methode: 'surface' },
  ingredients: [
    { id: 'cerises', produit: 'cerises', quantite: 500, unite: 'g' },
    { id: 'oeufs', produit: 'oeufs', quantite: 4, unite: 'piece' },
    { id: 'sucre', produit: 'sucre', quantite: 100, unite: 'g' },
    { id: 'farine', produit: 'farine', nom: 'Farine', quantite: 100, unite: 'g' },
    { id: 'lait', produit: 'lait', nom: 'Lait entier', quantite: 300, unite: 'ml' },
    { id: 'beurre', produit: 'beurre', nom: 'Beurre', quantite: 20, unite: 'g', preparation: 'fondu et tiède' },
    { id: 'vanille', produit: 'sucre-vanille', quantite: 1, unite: 'sachet', facultatif: true, ou: { nom: 'extrait de vanille', quantite: 1, unite: 'cac' } },
    sel,
    { id: 'sucre-glace', produit: 'sucre-glace', quantite: null, mesure: 'un peu', facultatif: true, preparation: 'pour servir' },
    { id: 'beurre-moule', pourMoule: true, produit: 'beurre', nom: 'Beurre', quantite: null, mesure: 'un peu', preparation: 'pour le moule' },
    { id: 'sucre-moule', pourMoule: true, produit: 'sucre', quantite: null, mesure: 'un peu', preparation: 'pour le moule' },
  ],
  etapes: [
    {
      titre: 'Préparer le four et le moule', phase: 'preparation', ingredients: ['beurre-moule', 'sucre-moule'], temperature: { valeur: 180, lieu: 'Four, à préchauffer' },
      texte: 'Allumer le four. Beurrer le moule et le poudrer d\'un peu de sucre.',
    },
    {
      titre: 'Préparer les cerises', phase: 'preparation', ingredients: ['cerises'],
      texte: 'Laver les cerises et ôter les queues. Garder les noyaux, comme le veut la tradition, ou les retirer. Répartir les cerises dans le moule.',
    },
    {
      titre: 'Fouetter les œufs et le sucre', phase: 'preparation', ingredients: ['oeufs', 'sucre'],
      texte: 'Battre les œufs avec le sucre.',
      signe: 'le mélange est mousseux.',
    },
    {
      titre: 'Finir la pâte', phase: 'preparation', ingredients: ['farine', 'sel', 'lait', 'beurre', 'vanille'],
      texte: 'Ajouter la farine et le sel et mélanger pour effacer les grumeaux. Verser le lait peu à peu en fouettant, puis le beurre fondu, et la vanille si vous en mettez.',
      signe: 'la pâte est lisse.',
    },
    {
      titre: 'Verser et cuire', phase: 'cuisson', ingredients: [], durees: [{ minutes: [35, 40] }], temperature: { valeur: 180, lieu: 'Four' },
      texte: 'Verser la pâte sur les cerises et enfourner.',
      signe: 'le clafoutis est gonflé et doré, et le centre est juste pris.',
    },
    {
      titre: 'Tiédir et servir', phase: 'repos', ingredients: ['sucre-glace'],
      texte: 'Laisser tiédir. Poudrer de sucre glace si vous le souhaitez. Servir tiède ou à température ambiante.',
    },
  ],
  vigilance: ['Si les noyaux sont gardés, prévenir les convives.', 'Verser le lait peu à peu : la pâte doit rester lisse, sans grumeaux.'],
  conservation: { refrigerateur: '2 jours, couvert.' },
  sources: [
    { titre: 'Clafoutis aux cerises', auteur: 'Cuisine Magique', url: 'https://cuisinemagique.com/clafoutis-aux-cerises/' },
    { titre: 'Clafoutis', auteur: 'Barzoi', url: 'https://barzoi.app/recettes/clafoutis/' },
  ],
}
