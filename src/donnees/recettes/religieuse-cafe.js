import { etapesCreme } from './commun.js'

const creme = etapesCreme({ lait: 'lait', jaunes: 'jaunes', sucre: 'sucre', fecule: 'maizena' })
creme[1] = {
  ...creme[1], titre: 'Crème : parfumer le lait et tempérer', ingredients: ['lait', 'cafe-soluble'],
  texte: 'Chauffer le lait jusqu\'aux frémissements et y délayer le café soluble, ou l\'extrait. En verser un tiers sur les jaunes en fouettant, ajouter le reste en filet, puis remettre le tout dans la casserole.',
}

export default {
  id: 'religieuse-cafe', nom: 'Religieuse au café', statut: 'validee',
  categories: ['choux-eclairs'], etiquettes: ['pâte à choux', 'crème pâtissière', 'café'], difficulte: 'difficile',
  temps: { preparation: 85, cuisson: [30, 35], repos: 75, plus: ['refroidissement'] }, // pâte 30 + crème 10 + garnissage, glaçage, chantilly et montage 45 ; cuisson : crème 5 + four ; repos : matériel au froid 15 + 60
  portions: 6, rendement: { nom: 'religieuse', pluriel: 'religieuses', pas: 1, max: 48, texte: '6 religieuses' },
  ustensiles: ['Matériel de la pâte à choux', 'Casserole', 'Film alimentaire', 'Poche à douille', 'Bol', 'Batteur électrique', 'Grille'],
  inclut: [
    { recette: 'pate-a-choux', etapes: 4 }, // jusqu'aux œufs : le pochage est propre aux religieuses
    { recette: 'creme-chantilly', etapes: 3, apres: 10, part: 0.5 }, // juste avant le montage
  ],
  ingredients: [
    { id: 'lait', produit: 'lait', nom: 'Lait entier', groupe: 'Crème pâtissière au café', quantite: 500, unite: 'ml' },
    { id: 'jaunes', produit: 'jaunes', groupe: 'Crème pâtissière au café', quantite: 4, unite: 'piece' },
    { id: 'sucre', produit: 'sucre', groupe: 'Crème pâtissière au café', quantite: 100, unite: 'g' },
    { id: 'maizena', produit: 'fecule', nom: 'Maïzena', groupe: 'Crème pâtissière au café', quantite: 40, unite: 'g' },
    { id: 'cafe-soluble', produit: 'cafe-soluble', groupe: 'Crème pâtissière au café', quantite: 2, unite: 'cas', preparation: 'à délayer dans le lait chaud', ou: { nom: 'extrait de café', quantite: 2, unite: 'cac' } },
    { id: 'sucre-glace', produit: 'sucre-glace', groupe: 'Glaçage au café', quantite: 200, unite: 'g' },
    { id: 'cafe', produit: 'cafe', nom: 'Café fort', groupe: 'Glaçage au café', quantite: [3, 4], unite: 'cas', preparation: 'tiède' },
  ],
  etapes: [
    {
      titre: 'Pocher les choux', phase: 'preparation', ingredients: [], temperature: { valeur: 180, lieu: 'Four, à préchauffer' },
      texte: 'Allumer le four. Sur du papier cuisson, dresser autant de gros choux de 6 cm que de petits de 4 cm : un de chaque par religieuse. Bien les espacer.',
    },
    {
      titre: 'Cuire les choux', phase: 'cuisson', ingredients: [], temperature: { valeur: 180, lieu: 'Four' },
      durees: [{ nom: 'Cuisson', minutes: [25, 30] }, { nom: 'Sans ouvrir le four, dès le début', minutes: 20, inclus: true }],
      texte: 'Enfourner et garder la porte fermée au début de la cuisson.',
      signe: 'les choux sont bien dorés et secs.',
    },
    {
      titre: 'Refroidir les choux', phase: 'repos', ingredients: [],
      texte: 'Les poser sur une grille jusqu\'à ce qu\'ils soient froids.',
    },
    ...creme,
    {
      titre: 'Garnir les choux', phase: 'preparation', ingredients: [],
      texte: 'Fouetter la crème froide pour l\'assouplir. Percer un trou sous chaque chou, gros et petit, et le remplir à la poche.',
      signe: 'les choux sont lourds dans la main.',
    },
    {
      titre: 'Préparer le glaçage', phase: 'preparation', ingredients: ['sucre-glace', 'cafe'],
      texte: 'Mettre le sucre glace dans un bol et le mélanger au café tiède, ajouté peu à peu. S\'arrêter dès que la texture convient.',
      signe: 'le glaçage est épais et coule lentement.',
    },
    {
      titre: 'Glacer', phase: 'preparation', ingredients: [],
      texte: 'Tremper le dessus de chaque chou dans le glaçage, puis le laisser prendre.',
    },
    {
      titre: 'Monter les religieuses', phase: 'preparation', ingredients: [],
      texte: 'Poser un petit chou sur chaque gros. Pocher la chantilly tout autour, à la jonction, pour former la collerette.',
    },
    {
      titre: 'Prendre au froid', phase: 'repos', ingredients: [], durees: [{ nom: 'Au moins', minutes: 60 }],
      texte: 'Mettre les religieuses au réfrigérateur.',
    },
  ],
  vigilance: [
    'Le glaçage doit rester épais : trop liquide, il coule partout.',
    'Garnir les choux le plus tard possible avant le service.',
    'La crème pâtissière au café se garde 48 h au plus au réfrigérateur.',
  ],
  conservation: { refrigerateur: 'Le jour même.' },
  notes: ['La pâte à choux est celle de la recette entière : s\'il en reste, en faire quelques petits choux de plus.'],
  sources: [
    { titre: 'Religieuses au café', auteur: 'Graine de Gâteau', url: 'https://www.grainedegateau.com/recette-des-religieuses-au-cafe' },
    { titre: 'Religieuse au café', auteur: 'Meilleur du Chef', url: 'https://meilleurduchef.com/fr/recette/religieuse-cafe.html' },
  ],
}
