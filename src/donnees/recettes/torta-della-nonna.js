import { etapesCreme, sel } from './commun.js'

export default {
  id: 'torta-della-nonna', nom: 'Torta della nonna', statut: 'validee',
  categories: ['patisserie-italienne'], etiquettes: ['tarte', 'Toscane', 'pignons', 'citron'], difficulte: 'moyenne',
  temps: { preparation: 50, cuisson: [45, 50], repos: 90, plus: ['refroidissement'] }, // cuisson : crème 5 + four ; repos : pâte 60 + moule 30
  portions: 8, rendement: { nom: 'part', pluriel: 'parts', pas: 1, max: 50, texte: '8 parts' },
  ustensiles: ['Moule de 24 à 26 cm', 'Saladier', 'Râpe fine', 'Casserole', 'Fouet', 'Rouleau', 'Film alimentaire'],
  moule: { nom: 'Moule de 24 à 26 cm', forme: 'rond', diametre: 26, methode: 'surface' },
  ingredients: [
    { id: 'farine', produit: 'farine', nom: 'Farine', groupe: 'Pâte', quantite: 300, unite: 'g' },
    { id: 'beurre', produit: 'beurre', nom: 'Beurre', groupe: 'Pâte', quantite: 150, unite: 'g', preparation: 'froid' },
    { id: 'sucre', produit: 'sucre', groupe: 'Pâte', quantite: 100, unite: 'g' },
    { id: 'jaunes', produit: 'jaunes', groupe: 'Pâte', quantite: 2, unite: 'piece' },
    { id: 'zeste', produit: 'citrons', nom: 'Citron', groupe: 'Pâte', quantite: 1, unite: 'piece', preparation: 'le zeste fin' },
    { ...sel, groupe: 'Pâte' },
    { id: 'lait', produit: 'lait', nom: 'Lait entier', groupe: 'Crème', quantite: 500, unite: 'ml' },
    { id: 'jaunes-creme', produit: 'jaunes', groupe: 'Crème', quantite: 4, unite: 'piece' },
    { id: 'sucre-creme', produit: 'sucre', groupe: 'Crème', quantite: 100, unite: 'g' },
    { id: 'maizena', produit: 'fecule', nom: 'Maïzena', groupe: 'Crème', quantite: 40, unite: 'g' },
    { id: 'zeste-creme', produit: 'citrons', nom: 'Citron', groupe: 'Crème', quantite: 1, unite: 'piece', preparation: 'le zeste fin' },
    { id: 'pignons', produit: 'pignons', groupe: 'Finition', quantite: 60, unite: 'g' },
    { id: 'sucre-glace', produit: 'sucre-glace', groupe: 'Finition', quantite: 15, unite: 'g' },
  ],
  etapes: [
    {
      titre: 'Pâte : sabler', phase: 'preparation', ingredients: ['farine', 'beurre', 'sucre', 'sel', 'zeste'],
      texte: 'Frotter du bout des doigts la farine, le beurre froid, le sucre, le sel et le zeste.',
      signe: 'le mélange a l\'aspect du sable.',
    },
    {
      titre: 'Pâte : ramasser', phase: 'preparation', ingredients: ['jaunes'],
      texte: 'Ajouter les jaunes et rassembler la pâte en boule, sans la pétrir.',
    },
    {
      titre: 'Pâte : laisser reposer au froid', phase: 'repos', ingredients: [], durees: [{ minutes: 60 }],
      texte: 'Filmer la pâte et la mettre au réfrigérateur. Préparer la crème pendant ce temps.',
    },
    ...etapesCreme({ lait: 'lait', jaunes: 'jaunes-creme', sucre: 'sucre-creme', fecule: 'maizena', parfum: ['zeste-creme'] }),
    {
      titre: 'Foncer le moule', phase: 'preparation', ingredients: [], temperature: { valeur: 180, lieu: 'Four, à préchauffer' },
      texte: 'Allumer le four. Étaler les deux tiers de la pâte à 3-4 mm et en garnir le moule.',
    },
    {
      titre: 'Garnir et couvrir', phase: 'preparation', ingredients: [],
      texte: 'Verser la crème bien froide et la lisser. Étaler le dernier tiers de pâte, le poser dessus et souder les bords.',
    },
    {
      titre: 'Ajouter les pignons', phase: 'preparation', ingredients: ['pignons'],
      texte: 'Les répartir sur le dessus en appuyant un peu pour qu\'ils tiennent.',
    },
    {
      titre: 'Cuire', phase: 'cuisson', ingredients: [], durees: [{ minutes: [40, 45] }], temperature: { valeur: 180, lieu: 'Four' },
      texte: 'Enfourner. Surveiller les pignons sur la fin : ils brunissent vite.',
      signe: 'le dessus est bien doré.',
    },
    {
      titre: 'Refroidir', phase: 'repos', ingredients: [], durees: [{ nom: 'Au moins, dans le moule', minutes: 30 }],
      texte: 'Laisser la torta dans son moule avant de la démouler.',
    },
    {
      titre: 'Saupoudrer', phase: 'preparation', ingredients: ['sucre-glace'],
      texte: 'Poudrer de sucre glace juste avant de servir.',
    },
  ],
  vigilance: ['La crème va toujours froide sur la pâte, jamais chaude.', 'Surveiller les pignons en fin de cuisson : ils dorent vite.'],
  conservation: { refrigerateur: '3 jours, couverte. Elle est meilleure le lendemain.', congelation: 'À éviter.' },
  notes: [
    'Les quantités de pâte et de pignons varient selon les sources, de 40 à 100 g de pignons ; 60 g sont retenus ici.',
    'Le recalcul part d\'un moule de 26 cm.',
  ],
  sources: [
    { titre: 'Torta della nonna', auteur: '750g', url: 'https://www.750g.com/torta-della-nonna-r96128.htm' },
    { titre: 'Torta della nonna', auteur: 'Tabelia', url: 'https://tabelia.app/fr/recettes/torta-della-nonna/' },
  ],
}
