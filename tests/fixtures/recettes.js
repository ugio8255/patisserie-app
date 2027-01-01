// Données de test, sans valeur culinaire. Jamais dans la version publiée (un test le vérifie).
const base = { difficulte: 'facile', ustensiles: ['Saladier essai'], statut: 'validee', sources: [{ titre: 'Source essai', url: 'https://example.org/essai' }] }

export const RECETTES = [
  {
    ...base, id: 'essai-alpha', nom: 'Essai Alpha', categories: ['gateaux'], etiquettes: ['goûter'], portions: 8,
    temps: { preparation: 20, cuisson: [30, 35], repos: 10 },
    moule: { nom: 'Moule rond essai', forme: 'rond', diametre: 20, hauteur: 5, fondAmovible: false, methode: 'volume' },
    ingredients: [
      { id: 'farine', produit: 'farine', groupe: 'Pâte', quantite: 200, unite: 'g' },
      { id: 'sucre', produit: 'sucre', groupe: 'Pâte', quantite: 150, unite: 'g' },
      { id: 'beurre', produit: 'beurre', groupe: 'Pâte', quantite: 100, unite: 'g' },
      { id: 'oeufs', produit: 'oeufs', groupe: 'Pâte', quantite: 3, unite: 'piece' },
      { id: 'levure', produit: 'levure-chimique', groupe: 'Pâte', quantite: 10, unite: 'g' },
      { id: 'sel', produit: 'sel', groupe: 'Pâte', quantite: 2, unite: 'g' },
      { id: 'eau', produit: 'eau', groupe: 'Pâte', quantite: 50, unite: 'ml' },
      { id: 'beurre-moule', produit: 'beurre', groupe: 'Moule', quantite: null, mesure: 'un peu', preparation: 'pour le moule' },
    ],
    etapes: [
      { titre: 'Étape essai un', texte: 'Mélanger {farine} de farine.', phase: 'preparation', ingredients: ['farine', 'levure', 'sel', { id: 'sucre', quantite: 100 }, { id: 'oeufs', quantite: 2 }, 'beurre-moule'] },
      { titre: 'Étape essai deux', texte: 'Ajouter le reste.', phase: 'preparation', ingredients: [{ id: 'sucre', quantite: 50 }, { id: 'oeufs', quantite: 1 }, 'beurre', 'eau'], durees: [{ nom: 'Fouetter', minutes: 5 }, { nom: 'Reposer', minutes: 10 }] },
      { titre: 'Étape essai trois', texte: 'Enfourner.', phase: 'cuisson', ingredients: [], durees: [{ minutes: [30, 35] }], temperature: { valeur: 180, lieu: 'Four' }, signe: 'signe essai.' },
    ],
    substitutions: [{ ingredient: 'beurre', par: 'remplacement essai', limites: 'Limite essai.', allergenes: [] }],
    conservation: { refrigerateur: 'Durée essai.' }, notes: ['Note essai.'],
  },
  {
    ...base, id: 'essai-lactee', nom: 'Essai Lactée', categories: ['cremes-mousses'], portions: 4, difficulte: 'moyenne',
    temps: { preparation: 15, cuisson: 10, repos: 240 },
    ingredients: [
      { id: 'lait', produit: 'lait', quantite: 500, unite: 'ml' },
      { id: 'jaunes', produit: 'jaunes', quantite: 4, unite: 'piece' },
      { id: 'sucre', produit: 'sucre', quantite: 100, unite: 'g' },
      { id: 'framboises', produit: 'framboises', quantite: 125, unite: 'g', facultatif: true },
    ],
    etapes: [{ titre: 'Étape essai', texte: 'Cuire.', phase: 'cuisson', ingredients: ['lait', 'jaunes', 'sucre', 'framboises'], durees: [{ minutes: 10 }] }],
  },
  {
    ...base, id: 'essai-gelifiee', nom: 'Essai Gélifiée', categories: ['cremes-mousses', 'fetes'], portions: 6, difficulte: 'difficile',
    temps: { preparation: 30, cuisson: 0, repos: 180 },
    ingredients: [
      { id: 'lait', produit: 'lait', quantite: 300, unite: 'ml' },
      { id: 'creme', produit: 'creme-liquide', quantite: 20, unite: 'cl' },
      { id: 'chocolat', produit: 'chocolat-noir', quantite: 120, unite: 'g' },
      { id: 'gelatine', produit: 'gelatine', quantite: 3, unite: 'feuille' },
      { id: 'vanille', produit: 'vanille', quantite: 4, unite: 'ml' },
    ],
    etapes: [{ titre: 'Étape essai', texte: 'Mélanger.', phase: 'repos', ingredients: ['lait', 'creme', 'chocolat', 'gelatine', 'vanille'], durees: [{ minutes: 180 }] }],
  },
  {
    ...base, id: 'essai-tarte', nom: 'Essai Tarte', categories: ['tartes'], portions: 6,
    temps: { preparation: 30, cuisson: 40, repos: 0 },
    moule: { nom: 'Cercle essai', forme: 'rond', diametre: 24, hauteur: 3, fondAmovible: true, methode: 'surface' },
    ingredients: [
      { id: 'amandes', produit: 'poudre-amandes', quantite: 120, unite: 'g' },
      { id: 'blancs', produit: 'blancs', quantite: 2, unite: 'piece' },
      { id: 'sucre', produit: 'sucre', quantite: 700, unite: 'g' },
      { id: 'pommes', produit: 'pommes', quantite: 4, unite: 'piece' },
    ],
    etapes: [{ titre: 'Étape essai', texte: 'Cuire.', phase: 'cuisson', ingredients: ['amandes', 'blancs', 'sucre', 'pommes'], durees: [{ minutes: 40 }] }],
  },
  { ...base, id: 'essai-sans-source', nom: 'Sans source', sources: [], categories: ['gateaux'], portions: 1, temps: { preparation: 1, cuisson: 0, repos: 0 }, ingredients: [{ id: 'lait', produit: 'lait', quantite: 1, unite: 'l' }], etapes: [{ titre: 'x', texte: 'x', phase: 'preparation', ingredients: ['lait'] }] },
  { ...base, id: 'essai-a-valider', nom: 'Non validée', statut: 'a-valider', categories: ['gateaux'], portions: 1, temps: { preparation: 1, cuisson: 0, repos: 0 }, ingredients: [{ id: 'lait', produit: 'lait', quantite: 1, unite: 'l' }], etapes: [{ titre: 'x', texte: 'x', phase: 'preparation', ingredients: ['lait'] }] },
]
