import { etapesCreme } from './commun.js'

export default {
  id: 'paris-brest', nom: 'Paris-Brest', statut: 'validee',
  categories: ['patisserie-francaise'], etiquettes: ['pâte à choux', 'praliné', 'crème mousseline'], difficulte: 'difficile',
  temps: { preparation: 65, cuisson: [40, 45], repos: 135, plus: ['refroidissement'] }, // pâte 30 + crème 10 + mousseline et montage 25 ; cuisson : crème 5 + four
  portions: 8, rendement: { nom: 'part', pluriel: 'parts', pas: 1, max: 48, texte: '1 couronne de 24 cm, 8 parts' },
  ustensiles: ['Matériel de la pâte à choux', 'Casserole', 'Batteur électrique', 'Film alimentaire', 'Poche à douille', 'Couteau-scie', 'Grille'],
  inclut: { recette: 'pate-a-choux', etapes: 4, apres: 4 }, // après la crème, qui doit refroidir ; le pochage est propre à la couronne
  ingredients: [
    { id: 'lait', produit: 'lait', nom: 'Lait entier', groupe: 'Crème mousseline au praliné', quantite: 500, unite: 'ml' },
    { id: 'jaunes', produit: 'jaunes', groupe: 'Crème mousseline au praliné', quantite: 4, unite: 'piece' },
    { id: 'sucre', produit: 'sucre', groupe: 'Crème mousseline au praliné', quantite: 80, unite: 'g' },
    { id: 'maizena', produit: 'fecule', nom: 'Maïzena', groupe: 'Crème mousseline au praliné', quantite: 40, unite: 'g' },
    { id: 'beurre', produit: 'beurre', nom: 'Beurre doux', groupe: 'Crème mousseline au praliné', quantite: 150, unite: 'g', preparation: 'mou' },
    { id: 'praline', produit: 'praline-noisette', groupe: 'Crème mousseline au praliné', quantite: 150, unite: 'g' },
    { id: 'amandes', produit: 'amandes-effilees', groupe: 'Finition', quantite: 30, unite: 'g', facultatif: true },
    { id: 'sucre-glace', produit: 'sucre-glace', groupe: 'Finition', quantite: null, mesure: 'un peu', preparation: 'pour saupoudrer' },
  ],
  etapes: [
    ...etapesCreme({ lait: 'lait', jaunes: 'jaunes', sucre: 'sucre', fecule: 'maizena' }),
    {
      titre: 'Pocher la couronne', phase: 'preparation', ingredients: ['amandes'], temperature: { valeur: 180, lieu: 'Four, à préchauffer' },
      texte: 'Allumer le four. Sur une plaque couverte de papier cuisson, dresser un cercle de 24 cm, un deuxième collé au premier, puis un troisième par-dessus. Parsemer d\'amandes effilées si vous en mettez.',
    },
    {
      titre: 'Cuire la couronne', phase: 'cuisson', ingredients: [], temperature: { valeur: 180, lieu: 'Four' },
      durees: [{ nom: 'Cuisson', minutes: [35, 40] }, { nom: 'Sans ouvrir le four, dès le début', minutes: 25, inclus: true }],
      texte: 'Enfourner et garder la porte fermée au début de la cuisson.',
      signe: 'la couronne est bien dorée et sèche.',
    },
    {
      titre: 'Refroidir la couronne', phase: 'repos', ingredients: [],
      texte: 'La poser sur une grille jusqu\'à ce qu\'elle soit froide.',
    },
    {
      titre: 'Mousseline : préparer les deux bases', phase: 'preparation', ingredients: ['beurre', 'praline'],
      texte: 'Fouetter la crème pâtissière refroidie pour la lisser. Dans un autre bol, fouetter le beurre mou et le praliné. La crème et le beurre doivent être à la même température ambiante.',
      signe: 'le beurre praliné est crémeux.',
    },
    {
      titre: 'Mousseline : monter', phase: 'preparation', ingredients: [], durees: [{ minutes: [3, 4] }],
      texte: 'Ajouter la crème pâtissière au beurre praliné, peu à peu, sans arrêter le batteur.',
      signe: 'la crème est légère et mousseuse.',
    },
    {
      titre: 'Garnir', phase: 'preparation', ingredients: ['sucre-glace'],
      texte: 'Couper la couronne en deux dans l\'épaisseur. Garnir largement la base à la poche, poser le dessus et poudrer de sucre glace.',
    },
    {
      titre: 'Prendre au froid', phase: 'repos', ingredients: [], durees: [{ nom: 'Au moins', minutes: 120 }],
      texte: 'Mettre le Paris-Brest au réfrigérateur.',
    },
    {
      titre: 'Sortir avant le service', phase: 'repos', ingredients: [], durees: [{ minutes: 15 }],
      texte: 'Le laisser à température ambiante avant de le couper.',
    },
  ],
  vigilance: [
    'Le beurre et la crème pâtissière doivent être à la même température ambiante : sinon la mousseline tranche.',
    'Si elle tranche, poser le bol quelques secondes sur un bain-marie tiède, puis fouetter de nouveau.',
  ],
  conservation: { refrigerateur: '24 h au plus, garni.' },
  notes: ['Au-delà de 8 parts, pocher plusieurs couronnes plutôt qu\'une plus grande : la cuisson reste celle de la référence.'],
  sources: [
    { titre: 'Paris-Brest, crème mousseline pralinée', auteur: 'Trucos Abuela', url: 'https://rec.trucosabuela.com/paris-brest-creme-mousseline-praline/' },
    { titre: 'Paris-Brest', auteur: 'Luna Pâtisse', url: 'https://lunapatisse.fr/paris-brest/' },
  ],
}
