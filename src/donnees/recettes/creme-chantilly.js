export default {
  id: 'creme-chantilly', nom: 'Crème chantilly', statut: 'validee',
  categories: ['cremes-mousses'], etiquettes: ['base', 'garniture'], difficulte: 'facile',
  temps: { preparation: 10, cuisson: 0, repos: 15 },
  portions: 500, rendement: { nom: 'g de chantilly', pluriel: 'g de chantilly', pas: 50, max: 3000, texte: 'environ 500 g de chantilly' },
  ustensiles: ['Bol', 'Fouet ou batteur électrique'],
  ingredients: [
    { id: 'creme', produit: 'creme-liquide', quantite: 400, unite: 'ml', preparation: '30 % de matière grasse au moins, bien froide' },
    { id: 'sucre-glace', produit: 'sucre-glace', quantite: 40, unite: 'g' },
    { id: 'vanille', produit: 'vanille', quantite: null, mesure: 'selon le goût', facultatif: true },
    { id: 'mascarpone', produit: 'mascarpone', quantite: 50, unite: 'g', facultatif: true, preparation: 'pour une tenue longue' },
  ],
  etapes: [
    {
      titre: 'Refroidir le matériel', phase: 'repos', ingredients: [], durees: [{ minutes: 15 }],
      texte: 'Mettre le bol et le fouet au froid. Laisser la crème au réfrigérateur jusqu\'au dernier moment.',
    },
    {
      titre: 'Monter la crème', phase: 'preparation', ingredients: ['creme', 'mascarpone', 'vanille'],
      texte: 'Fouetter la crème froide à vitesse moyenne, puis rapide. Le mascarpone et la vanille, si vous en mettez, vont dans le bol avec elle.',
      signe: 'la crème forme des pics souples.',
    },
    {
      titre: 'Sucrer et serrer', phase: 'preparation', ingredients: ['sucre-glace'],
      texte: 'Ajouter le sucre glace et fouetter encore. Utiliser aussitôt ou mettre au réfrigérateur.',
      signe: 'les pics sont fermes et la crème reste sans grain.',
    },
  ],
  vigilance: ['Crème, bol et fouet doivent être bien froids.', 'S\'arrêter dès les pics fermes : au-delà, la crème tourne en beurre.'],
  conservation: { refrigerateur: '24 h au plus.' },
  sources: [
    { titre: 'Crème chantilly', auteur: 'Cuisinons Ensemble', url: 'https://cuisinonsensemble.fr/creme-chantilly/' },
    { titre: 'Crème chantilly', auteur: 'Meilleur du Chef', url: 'https://www.meilleurduchef.com/fr/recette/creme-chantilly.html' },
  ],
}
