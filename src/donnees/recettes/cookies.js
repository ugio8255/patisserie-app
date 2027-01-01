import { sel } from './commun.js'

export default {
  id: 'cookies', nom: 'Cookies aux pépites de chocolat', statut: 'validee',
  categories: ['biscuits'], etiquettes: ['goûter', 'biscuits moelleux'], difficulte: 'facile',
  temps: { preparation: 20, cuisson: [10, 12], repos: 35 }, // repos : pâte au froid 30 + plaque 5
  portions: 20, rendement: { nom: 'cookie', pluriel: 'cookies', pas: 1, max: 120, texte: 'environ 20 cookies' },
  ustensiles: ['Saladier', 'Fouet ou batteur électrique', 'Tamis', 'Spatule', 'Plaque et papier cuisson', 'Grille'],
  ingredients: [
    { id: 'farine', produit: 'farine', nom: 'Farine', quantite: 250, unite: 'g' },
    { id: 'beurre', produit: 'beurre', nom: 'Beurre doux', quantite: 125, unite: 'g', preparation: 'mou' },
    { id: 'sucre-roux', produit: 'cassonade', nom: 'Sucre roux', quantite: 120, unite: 'g' },
    { id: 'sucre', produit: 'sucre', nom: 'Sucre blanc', quantite: 60, unite: 'g' },
    { id: 'oeuf', produit: 'oeufs', nom: 'Œuf entier', quantite: 1, unite: 'piece' },
    { id: 'jaune', produit: 'jaunes', nom: 'Jaune d\'œuf', quantite: 1, unite: 'piece' },
    { id: 'levure', produit: 'levure-chimique', quantite: 1, unite: 'cac' },
    sel,
    { id: 'vanille', produit: 'vanille', nom: 'Extrait de vanille', quantite: 1, unite: 'cac', facultatif: true },
    { id: 'pepites', produit: 'pepites-chocolat', quantite: 150, unite: 'g' },
  ],
  etapes: [
    {
      titre: 'Crémer le beurre et les sucres', phase: 'preparation', ingredients: ['beurre', 'sucre-roux', 'sucre'], durees: [{ minutes: 2 }],
      texte: 'Fouetter le beurre mou avec les deux sucres.',
      signe: 'le mélange est crémeux.',
    },
    {
      titre: 'Ajouter les œufs', phase: 'preparation', ingredients: ['oeuf', 'jaune', 'vanille'],
      texte: 'Ajouter l\'œuf et le jaune, avec la vanille si vous en mettez. Mélanger juste assez pour les incorporer.',
    },
    {
      titre: 'Ajouter les poudres', phase: 'preparation', ingredients: ['farine', 'levure', 'sel'],
      texte: 'Tamiser la farine, la levure et le sel sur la pâte. Mélanger sans trop travailler.',
    },
    {
      titre: 'Ajouter les pépites', phase: 'preparation', ingredients: ['pepites'],
      texte: 'Les répartir dans la pâte.',
    },
    {
      titre: 'Laisser reposer au froid', phase: 'repos', ingredients: [], durees: [{ minutes: 30 }],
      texte: 'Mettre la pâte au réfrigérateur : les cookies s\'étaleront moins.',
    },
    {
      titre: 'Former les cookies', phase: 'preparation', ingredients: [], temperature: { valeur: 180, lieu: 'Four, à préchauffer' },
      texte: 'Allumer le four. Former des boules de 40 à 50 g, les espacer sur une plaque couverte de papier cuisson et les aplatir un peu.',
    },
    {
      titre: 'Cuire', phase: 'cuisson', ingredients: [], durees: [{ minutes: [10, 12] }], temperature: { valeur: 180, lieu: 'Four' },
      texte: 'Enfourner dans le four chaud. Si tout ne tient pas sur une plaque, compter ce temps pour chaque fournée.',
      signe: 'les bords sont dorés et le centre encore un peu mou.',
    },
    {
      titre: 'Laisser durcir', phase: 'repos', ingredients: [], durees: [{ nom: 'Sur la plaque', minutes: 5 }],
      texte: 'Attendre avant de toucher les cookies, puis les poser sur une grille.',
    },
  ],
  vigilance: ['Le centre doit être encore mou à la sortie du four : c\'est lui qui donne le moelleux. Ne pas trop cuire.'],
  conservation: { temperatureAmbiante: '5 jours en boîte hermétique.', congelation: 'Possible, pâte crue en boules.' },
  notes: ['Selon les sources, il faut de 150 à 200 g de sucre en tout et de 150 à 200 g de pépites ; 180 g de sucre et 150 g de pépites sont retenus ici.'],
  sources: [
    { titre: 'Cookies', auteur: 'Recettea', url: 'https://recettea.fr/cookies-recette/' },
    { titre: 'Cookies moelleux', auteur: 'Chez le Pâtissier', url: 'https://chezlepatissier.fr/cookies-moelleux/' },
  ],
}
