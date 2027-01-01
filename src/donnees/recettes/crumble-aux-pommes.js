import { sel } from './commun.js'

export default {
  id: 'crumble-aux-pommes', nom: 'Crumble aux pommes', statut: 'validee',
  categories: ['fruits'], etiquettes: ['dessert familial', 'goûter'], difficulte: 'facile',
  temps: { preparation: 15, cuisson: [30, 35], repos: 10 },
  portions: 6, rendement: { nom: 'personne', pluriel: 'personnes', pas: 1, max: 50, texte: 'un plat pour 6 personnes' },
  ustensiles: ['Plat à four pour 6 personnes', 'Saladier', 'Économe', 'Couteau'],
  ingredients: [
    { id: 'pommes', produit: 'pommes', groupe: 'Pommes', quantite: 6, unite: 'piece' },
    { id: 'sucre-pommes', produit: 'sucre', groupe: 'Pommes', quantite: 30, unite: 'g', facultatif: true, preparation: 'selon l\'acidité des pommes' },
    { id: 'cannelle', produit: 'cannelle', groupe: 'Pommes', quantite: 1, unite: 'cac', facultatif: true },
    { id: 'farine', produit: 'farine', nom: 'Farine', groupe: 'Crumble', quantite: 100, unite: 'g' },
    { id: 'beurre', produit: 'beurre', nom: 'Beurre', groupe: 'Crumble', quantite: 100, unite: 'g', preparation: 'froid, en dés' },
    { id: 'sucre', produit: 'sucre', groupe: 'Crumble', quantite: 100, unite: 'g' },
    { ...sel, groupe: 'Crumble' },
    { id: 'beurre-moule', pourMoule: true, produit: 'beurre', nom: 'Beurre', groupe: 'Plat', quantite: null, mesure: 'un peu', preparation: 'pour le plat' },
  ],
  etapes: [
    {
      titre: 'Préparer le four et le plat', phase: 'preparation', ingredients: ['beurre-moule'], temperature: { valeur: 180, lieu: 'Four, à préchauffer' },
      texte: 'Allumer le four et beurrer le plat.',
    },
    {
      titre: 'Préparer les pommes', phase: 'preparation', ingredients: ['pommes', 'sucre-pommes', 'cannelle'],
      texte: 'Peler les pommes, ôter le cœur et les couper en gros morceaux. Les étaler dans le plat. Ajouter le sucre et la cannelle si vous en mettez.',
    },
    {
      titre: 'Sabler', phase: 'preparation', ingredients: ['farine', 'sucre', 'sel', 'beurre'],
      texte: 'Frotter du bout des doigts la farine, le sucre et le sel avec les dés de beurre froid.',
      signe: 'le mélange ressemble à du sable grossier, avec quelques gros grains.',
    },
    {
      titre: 'Couvrir les pommes', phase: 'preparation', ingredients: [],
      texte: 'Parsemer le crumble sur les pommes, sans appuyer.',
    },
    {
      titre: 'Cuire', phase: 'cuisson', ingredients: [], durees: [{ minutes: [30, 35] }], temperature: { valeur: 180, lieu: 'Four' },
      texte: 'Enfourner et surveiller la couleur du dessus.',
      signe: 'le dessus est doré, les pommes sont fondantes et le jus bouillonne sur les bords.',
    },
    {
      titre: 'Tiédir', phase: 'repos', ingredients: [], durees: [{ minutes: 10 }],
      texte: 'Attendre la fin du minuteur avant de servir.',
    },
  ],
  vigilance: ['Ne pas tasser le crumble : il doit rester sableux.', 'Le beurre doit être bien froid.'],
  conservation: { refrigerateur: '2 jours. Réchauffer au four pour retrouver le croustillant.' },
  notes: ['Certaines sources ajoutent 60 à 100 g de poudre d\'amandes au crumble ; la version retenue ici est sans amande.'],
  sources: [
    { titre: 'Crumble aux pommes traditionnel', auteur: 'L\'atelier des Chefs', url: 'https://www.atelierdeschefs.fr/recettes/21499/crumble-aux-pommes-traditionnel/' },
    { titre: 'Crumble aux pommes', auteur: '750g', url: 'https://www.750g.com/crumble-aux-pommes-r1539.htm' },
  ],
}
