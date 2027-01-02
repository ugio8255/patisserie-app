import { sel } from './commun.js'

export default {
  id: 'tarte-citron', nom: 'Tarte au citron', statut: 'validee',
  categories: ['tartes'], etiquettes: ['crème au citron', 'sans meringue', 'dessert familial', 'hiver'], difficulte: 'moyenne',
  temps: { preparation: 30, cuisson: [35, 40], repos: 225, plus: ['refroidissement'] }, // cuisson : fond 25 à 30 + crème ; repos : 30 + 15 + 180
  portions: 8, rendement: { nom: 'part', pluriel: 'parts', pas: 1, max: 48, texte: '8 parts' },
  ustensiles: ['Moule à tarte de 24 cm', 'Saladier', 'Rouleau', 'Fourchette', 'Papier sulfurisé', 'Billes de cuisson ou légumes secs', 'Râpe fine', 'Casserole à fond épais', 'Fouet'],
  moule: { nom: 'Moule à tarte', forme: 'rond', diametre: 24, methode: 'surface' },
  ingredients: [
    { id: 'farine', produit: 'farine', nom: 'Farine', groupe: 'Pâte sablée', quantite: 250, unite: 'g' },
    { id: 'beurre', produit: 'beurre', nom: 'Beurre doux', groupe: 'Pâte sablée', quantite: 125, unite: 'g', preparation: 'froid, en dés' },
    { id: 'sucre', produit: 'sucre', groupe: 'Pâte sablée', quantite: 70, unite: 'g' },
    { id: 'oeuf', produit: 'oeufs', nom: 'Œuf moyen', groupe: 'Pâte sablée', quantite: 1, unite: 'piece' },
    { ...sel, groupe: 'Pâte sablée' },
    { id: 'citrons', produit: 'citrons', groupe: 'Crème au citron', quantite: 4, unite: 'piece', preparation: 'le zeste d\'un seul, et le jus : 150 ml pour 8 parts' },
    { id: 'sucre-canne', produit: 'cassonade', nom: 'Sucre de canne', groupe: 'Crème au citron', quantite: 125, unite: 'g' },
    { id: 'oeufs', produit: 'oeufs', nom: 'Œufs moyens', groupe: 'Crème au citron', quantite: 3, unite: 'piece' },
    { id: 'fecule', produit: 'fecule', nom: 'Maïzena', groupe: 'Crème au citron', quantite: 15, unite: 'g', preparation: '1 c. à soupe bombée pour 8 parts' },
    { id: 'beurre-creme', produit: 'beurre', nom: 'Beurre doux', groupe: 'Crème au citron', quantite: 50, unite: 'g', preparation: 'en petits morceaux' },
  ],
  etapes: [
    {
      titre: 'Faire la pâte sablée', phase: 'preparation', ingredients: ['farine', 'sucre', 'sel', 'beurre', 'oeuf'],
      texte: 'Mélanger la farine, le sucre et le sel. Y frotter le beurre froid du bout des doigts. Ajouter l\'œuf et rassembler en boule, sans pétrir.',
      signe: 'avant l\'œuf, le mélange a l\'aspect du sable.',
    },
    {
      titre: 'Laisser reposer au froid', phase: 'repos', ingredients: [], durees: [{ minutes: 30 }],
      texte: 'Aplatir la pâte, la couvrir et la mettre au réfrigérateur.',
    },
    {
      titre: 'Foncer le moule', phase: 'repos', ingredients: [], durees: [{ nom: 'Fond garni, au réfrigérateur', minutes: 15 }],
      texte: 'Étaler la pâte à 3 mm. En garnir le moule sans l\'étirer, couper l\'excédent et piquer le fond. Remettre au froid.',
    },
    {
      titre: 'Cuire le fond à blanc', phase: 'cuisson', ingredients: [], durees: [{ nom: 'Avec les billes', minutes: 15 }, { nom: 'Sans les billes', minutes: [10, 15] }], temperature: { valeur: 180, lieu: 'Four, chaleur traditionnelle' },
      texte: 'Couvrir la pâte de papier sulfurisé, remplir de billes jusque dans les angles et enfourner. Retirer le tout et finir la cuisson. Laisser refroidir dans le moule.',
      signe: 'le fond est sec et légèrement doré.',
    },
    {
      titre: 'Mélanger la crème', phase: 'preparation', ingredients: ['citrons', 'fecule', 'oeufs', 'sucre-canne'],
      texte: 'Râper le zeste d\'un citron, presser les fruits et mesurer le jus. Délayer la maïzena dans un peu de jus froid. Dans la casserole, fouetter les œufs et le sucre sans les faire mousser, puis ajouter le zeste, le reste du jus et la maïzena.',
    },
    {
      titre: 'Épaissir la crème', phase: 'cuisson', ingredients: ['beurre-creme'], durees: [{ nom: 'Dès les premières bulles, feu baissé', minutes: 1 }],
      texte: 'Chauffer à feu doux à moyen en remuant sans arrêt. Aux premières petites bulles, baisser le feu et lancer le minuteur en fouettant. Hors du feu, incorporer le beurre.',
      signe: 'le fouet laisse une trace visible, qui se referme lentement.',
    },
    {
      titre: 'Garnir et refroidir', phase: 'repos', ingredients: [], durees: [{ nom: 'Au moins', minutes: 180 }],
      texte: 'Verser la crème encore souple sur le fond refroidi et la lisser. Laisser tiédir, puis mettre au réfrigérateur.',
    },
  ],
  vigilance: [
    'Erreur fréquente : verser tout le jus sans le mesurer. Trop de jus rend la crème liquide.',
    'Erreur fréquente : laisser les billes pendant toute la cuisson. Le centre reste humide.',
    'Ne râper que la partie jaune du zeste : le blanc est amer.',
    'Éviter une forte ébullition de la crème. S\'il reste des grumeaux, la passer aussitôt au tamis.',
  ],
  substitutions: [
    { ingredient: 'farine', par: 'pâte brisée toute faite', limites: 'Elle remplace toute la pâte sablée. Le fond est moins sucré.', allergenes: ['gluten'] },
  ],
  conservation: { refrigerateur: '48 h, sous cloche ou en boîte. La pâte est plus croustillante le premier jour.' },
  notes: [
    'Meringue facultative, non comprise ici : Meilleur du Chef en couvre la tarte avec 3 blancs d\'œufs et 150 g de sucre.',
    'Meilleur du Chef prend aussi 3 œufs et 125 g de sucre, mais 3 citrons, 30 g de beurre et pas de maïzena, pour un cercle de 20 cm. La crème y cuit une quinzaine de minutes à 130 °C.',
  ],
  sources: [
    { titre: 'Tarte au citron sans meringue', auteur: 'Mamie Simone', url: 'https://www.mamiesimone.fr/tarte-au-citron-sans-meringue-creme-epaisse/' },
    { titre: 'Tarte au citron meringuée', auteur: 'Meilleur du Chef', url: 'https://www.meilleurduchef.com/fr/recette/tarte-citron-meringuee.html' },
  ],
}
