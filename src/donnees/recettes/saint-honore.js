import { gousse } from './commun.js'

export default {
  id: 'saint-honore', nom: 'Saint-honoré', statut: 'validee',
  categories: ['patisserie-francaise'], etiquettes: ['pâte feuilletée', 'pâte à choux', 'crème chiboust', 'caramel'], difficulte: 'difficile',
  temps: { preparation: 90, cuisson: [45, 50], repos: 70, plus: ['refroidissement'] }, // cuisson : four + crème 5 + sirop et caramel 10 ; repos : infusion 10 + froid 60
  portions: 8, rendement: { nom: 'part', pluriel: 'parts', pas: 8, max: 48, texte: '1 saint-honoré de 22 cm, 8 parts' }, // par rouleau entier
  ustensiles: ['2 plaques et papier cuisson', 'Matériel de la pâte à choux', 'Poche à douille', '2 casseroles', 'Thermomètre de cuisson', 'Batteur électrique', 'Maryse', 'Pince', 'Grille'],
  inclut: { recette: 'pate-a-choux', etapes: 4, part: 0.5 },
  ingredients: [
    { id: 'pate', produit: 'pate-feuilletee', nom: 'Rouleau de pâte feuilletée pur beurre', groupe: 'Fond', quantite: 1, unite: 'piece', preparation: 'du commerce, environ 230 g' },
    { id: 'lait', produit: 'lait', nom: 'Lait entier', groupe: 'Crème chiboust', quantite: 350, unite: 'ml' },
    { id: 'jaunes', produit: 'jaunes', groupe: 'Crème chiboust', quantite: [3, 4], unite: 'piece' },
    { id: 'sucre', produit: 'sucre', groupe: 'Crème chiboust', quantite: 45, unite: 'g' },
    { id: 'maizena', produit: 'fecule', nom: 'Maïzena', groupe: 'Crème chiboust', quantite: 30, unite: 'g' },
    { ...gousse, groupe: 'Crème chiboust' },
    { id: 'gelatine', produit: 'gelatine', nom: 'Gélatine en feuilles de 2 g', groupe: 'Crème chiboust', quantite: 2, unite: 'feuille', poidsUnite: 2 },
    { id: 'blancs', produit: 'blancs', groupe: 'Meringue italienne', quantite: 2, unite: 'piece' },
    { id: 'sucre-meringue', produit: 'sucre', groupe: 'Meringue italienne', quantite: 100, unite: 'g' },
    { id: 'eau-meringue', produit: 'eau', groupe: 'Meringue italienne', quantite: 30, unite: 'ml' },
    { id: 'sucre-caramel', produit: 'sucre', groupe: 'Caramel', quantite: 160, unite: 'g' },
    { id: 'eau-caramel', produit: 'eau', groupe: 'Caramel', quantite: 40, unite: 'ml' },
  ],
  etapes: [
    {
      titre: 'Préparer le fond', phase: 'preparation', ingredients: ['pate'], temperature: { valeur: 180, lieu: 'Four, à préchauffer' },
      texte: 'Allumer le four. Couper un disque de 22 cm dans la pâte feuilletée et le piquer à la fourchette, en trous serrés. Pocher dessus une couronne de pâte à choux, à 1 cm du bord.',
    },
    {
      titre: 'Pocher les petits choux', phase: 'preparation', ingredients: [],
      texte: 'Sur une seconde plaque, dresser 12 à 14 petits choux de 3 cm par gâteau.',
    },
    {
      titre: 'Cuire le fond et les choux', phase: 'cuisson', ingredients: [], temperature: { valeur: 180, lieu: 'Four' },
      durees: [{ nom: 'Fond', minutes: [30, 35] }, { nom: 'Petits choux', minutes: 25, inclus: true }],
      texte: 'Enfourner les deux plaques. Sortir les petits choux en premier et laisser le fond finir de cuire.',
      signe: 'la couronne est bien sèche.',
    },
    {
      titre: 'Refroidir', phase: 'repos', ingredients: [],
      texte: 'Poser le fond et les choux sur une grille jusqu\'à ce qu\'ils soient froids.',
    },
    {
      titre: 'Chiboust : infuser la vanille', phase: 'repos', ingredients: ['lait', 'vanille'], durees: [{ minutes: 10 }],
      texte: 'Chauffer le lait avec la vanille jusqu\'aux premiers frémissements. Couper le feu et laisser le parfum se diffuser, puis retirer la gousse.',
    },
    {
      titre: 'Chiboust : ramollir la gélatine, fouetter les jaunes', phase: 'preparation', ingredients: ['gelatine', 'jaunes', 'sucre', 'maizena'], durees: [{ nom: 'Jaunes et sucre', minutes: [1, 2] }],
      texte: 'Plonger la gélatine dans de l\'eau froide. Battre les jaunes avec le sucre, puis tamiser la maïzena dessus et mélanger.',
    },
    {
      titre: 'Chiboust : tempérer', phase: 'preparation', ingredients: [],
      texte: 'Verser un tiers du lait chaud sur les jaunes en fouettant, ajouter le reste en filet, puis remettre le tout dans la casserole.',
    },
    {
      titre: 'Chiboust : cuire la crème', phase: 'cuisson', ingredients: [], durees: [{ nom: 'Après les premiers bouillons', minutes: 1 }],
      texte: 'Chauffer à feu moyen en fouettant sans pause, fond et angles compris. Lancer le minuteur aux premiers bouillons.',
      signe: 'la crème est épaisse et lisse.',
    },
    {
      titre: 'Chiboust : ajouter la gélatine', phase: 'preparation', ingredients: [{ id: 'gelatine', mention: 'ramollie et essorée' }],
      texte: 'Hors du feu, mélanger la gélatine essorée à la crème chaude. Passer tout de suite à la meringue, pour que la crème ne refroidisse pas.',
    },
    {
      titre: 'Chiboust : faire la meringue italienne', phase: 'preparation', ingredients: ['sucre-meringue', 'eau-meringue', 'blancs'], temperature: { valeur: 118, lieu: 'Sirop' },
      texte: 'Chauffer l\'eau et le sucre jusqu\'à la température indiquée, et monter les blancs pendant ce temps. Verser le sirop en filet sur les blancs sans arrêter le batteur, puis continuer à fouetter.',
      signe: 'la meringue est souple et brillante.',
    },
    {
      titre: 'Chiboust : réunir', phase: 'preparation', ingredients: [],
      texte: 'Ajouter la meringue en trois fois à la crème encore chaude, à la maryse, sans la casser.',
    },
    {
      titre: 'Garnir les petits choux', phase: 'preparation', ingredients: [],
      texte: 'Percer un trou sous chaque petit chou et le remplir de chiboust à la poche.',
    },
    {
      titre: 'Cuire le caramel', phase: 'cuisson', ingredients: ['sucre-caramel', 'eau-caramel'],
      texte: 'Chauffer le sucre et l\'eau sans remuer. Retirer du feu dès que la couleur est bonne.',
      signe: 'le caramel est ambré clair.',
    },
    {
      titre: 'Coller les choux', phase: 'preparation', ingredients: [],
      texte: 'Tenir chaque chou avec une pince. Tremper le dessus dans le caramel, puis le coller sur la couronne, bien serré contre le précédent.',
    },
    {
      titre: 'Remplir le centre', phase: 'preparation', ingredients: [],
      texte: 'Pocher le reste de chiboust en vagues au milieu de la couronne.',
    },
    {
      titre: 'Prendre au froid', phase: 'repos', ingredients: [], durees: [{ minutes: 60 }],
      texte: 'Mettre le saint-honoré au réfrigérateur. Le servir le jour même.',
    },
  ],
  vigilance: [
    'Œuf cru : le sirop à 118 °C cuit la meringue italienne, mais les blancs ne passent pas au four ; à éviter pour les jeunes enfants, les femmes enceintes, les personnes âgées ou immunodéprimées.',
    'Préparer la chiboust en dernier : elle prend vite.',
    'Le caramel est brûlant : tenir les choux avec une pince.',
  ],
  conservation: { refrigerateur: 'Le jour même, 24 h au plus.' },
  notes: ['Le recalcul avance par gâteau entier, soit un rouleau de pâte à chaque fois.'],
  sources: [
    { titre: 'Saint-honoré', auteur: 'Délicieux', url: 'https://www.delicieux.fr/recettes/saint-honore/' },
    { titre: 'Gâteau saint-honoré', auteur: 'Gâteaux Faciles', url: 'https://www.gateauxfaciles.fr/gateau-saint-honore/' },
  ],
}
