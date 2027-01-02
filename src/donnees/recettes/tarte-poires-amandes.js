import { sel } from './commun.js'

export default {
  id: 'tarte-poires-amandes', nom: 'Tarte aux poires et amandes', statut: 'validee',
  categories: ['tartes'], etiquettes: ['Bourdaloue', 'amandine', 'poires pochées', 'crème d\'amande', 'hiver'], difficulte: 'moyenne',
  temps: { preparation: 45, cuisson: 95, repos: 1820, plus: ['refroidissement'] }, // repos : 24 h + 20 min + 3 h + 2 h + 1 h
  portions: 6, rendement: { nom: 'part', pluriel: 'parts', pas: 1, max: 48, texte: '6 parts' },
  ustensiles: ['Moule ou cercle à tarte de 24 cm', 'Robot ou saladier', 'Torchon', 'Rouleau', 'Papier d\'aluminium et haricots secs', 'Vide-pomme', 'Grande casserole', 'Linge propre', 'Papier absorbant', 'Fouet'],
  moule: { nom: 'Moule à tarte', forme: 'rond', diametre: 24, methode: 'surface' },
  ingredients: [
    { id: 'farine', produit: 'farine', nom: 'Farine', groupe: 'Pâte sablée', quantite: 250, unite: 'g' },
    { ...sel, groupe: 'Pâte sablée' },
    { id: 'jaunes', produit: 'jaunes', groupe: 'Pâte sablée', quantite: 3, unite: 'piece' },
    { id: 'sucre', produit: 'sucre', groupe: 'Pâte sablée', quantite: 100, unite: 'g' },
    { id: 'eau', produit: 'eau', nom: 'Eau froide', groupe: 'Pâte sablée', quantite: 15, unite: 'g' },
    { id: 'beurre', produit: 'beurre', nom: 'Beurre', groupe: 'Pâte sablée', quantite: 125, unite: 'g', preparation: 'pommade' },
    { id: 'poires', produit: 'poires', nom: 'Poires Conférence', groupe: 'Poires pochées', quantite: 4, unite: 'piece' },
    { id: 'eau-sirop', produit: 'eau', nom: 'Eau', groupe: 'Poires pochées', quantite: 2, unite: 'l' },
    { id: 'sucre-sirop', produit: 'sucre', groupe: 'Poires pochées', quantite: 500, unite: 'g' },
    { id: 'cannelle', produit: 'baton-cannelle', groupe: 'Poires pochées', quantite: 1, unite: 'piece' },
    { id: 'orange', produit: 'oranges', nom: 'Orange', groupe: 'Poires pochées', quantite: 1, unite: 'piece', preparation: 'entière' },
    { id: 'citron', produit: 'citrons', nom: 'Citron', groupe: 'Poires pochées', quantite: 1, unite: 'piece', preparation: 'entier' },
    { id: 'oeufs', produit: 'oeufs', groupe: 'Crème d\'amande', quantite: 3, unite: 'piece' },
    { id: 'sucre-creme', produit: 'sucre', groupe: 'Crème d\'amande', quantite: 125, unite: 'g' },
    { id: 'amandes', produit: 'poudre-amandes', groupe: 'Crème d\'amande', quantite: 125, unite: 'g' },
    { id: 'beurre-creme', produit: 'beurre', nom: 'Beurre', groupe: 'Crème d\'amande', quantite: 125, unite: 'g', preparation: 'fondu' },
    { id: 'alcool', produit: 'alcool-poire', groupe: 'Crème d\'amande', quantite: 2, unite: 'cas' },
  ],
  etapes: [
    {
      titre: 'La veille : faire la pâte', phase: 'preparation', ingredients: ['farine', 'sel', 'jaunes', 'sucre', 'eau', 'beurre'],
      texte: 'Mélanger au robot la farine, le sel, les jaunes, le sucre et l\'eau froide, jusqu\'à former une boule. Ajouter ensuite le beurre en petits morceaux.',
      signe: 'la pâte est homogène.',
    },
    {
      titre: 'Laisser reposer au froid', phase: 'repos', ingredients: [], durees: [{ nom: 'Au réfrigérateur', minutes: 1440 }, { nom: 'Puis hors du froid', minutes: 20 }],
      texte: 'Mettre la pâte dans un saladier couvert d\'un torchon, au réfrigérateur. La sortir un peu avant de l\'étaler.',
    },
    {
      titre: 'Étaler et foncer', phase: 'repos', ingredients: [], durees: [{ nom: 'Fond garni, au réfrigérateur', minutes: 180 }],
      texte: 'Étaler la pâte à 1 cm d\'épaisseur. En garnir le moule en gardant un bord bien épais, puis le remettre au froid.',
    },
    {
      titre: 'Cuire le fond à blanc', phase: 'cuisson', ingredients: [], durees: [{ nom: 'Avec les haricots secs', minutes: 15 }, { nom: 'Sans les haricots', minutes: 5 }], temperature: { valeur: 170, lieu: 'Four' },
      texte: 'Couvrir le fond de papier d\'aluminium et de haricots secs, puis enfourner. Retirer le tout et finir la cuisson. Laisser refroidir.',
    },
    {
      titre: 'Pocher les poires', phase: 'cuisson', ingredients: ['poires', 'eau-sirop', 'sucre-sirop', 'cannelle', 'orange', 'citron'], durees: [{ minutes: 30 }],
      texte: 'Éplucher les poires et retirer le cœur au vide-pomme. Porter à ébullition l\'eau, le sucre, la cannelle, l\'orange et le citron entaillés tout autour. Y plonger les poires et poser un linge dessus pour les garder immergées.',
      signe: 'les poires sont tendres et leur chair est restée blanche.',
    },
    {
      titre: 'Égoutter les poires', phase: 'repos', ingredients: [], durees: [{ minutes: 120 }],
      texte: 'Égoutter les poires, les couper en deux et les poser sur du papier absorbant.',
      signe: 'les poires ne rendent plus de jus.',
    },
    {
      titre: 'Faire la crème d\'amande', phase: 'preparation', ingredients: ['oeufs', 'sucre-creme', 'amandes', 'beurre-creme', 'alcool'],
      texte: 'Fouetter les œufs et le sucre. Ajouter la poudre d\'amandes, le beurre fondu et l\'alcool de poire.',
      signe: 'la crème est lisse.',
    },
    {
      titre: 'Garnir et cuire', phase: 'cuisson', ingredients: [{ id: 'poires', mention: 'pochées et égouttées' }], durees: [{ minutes: 45 }], temperature: { valeur: 160, lieu: 'Four' },
      texte: 'Poser les demi-poires sur le fond, côté bombé vers le haut. Verser la crème d\'amande sans les recouvrir tout à fait, puis enfourner dans le four chaud.',
      signe: 'la tarte a pris une jolie couleur dorée.',
    },
    {
      titre: 'Laisser reposer', phase: 'repos', ingredients: [], durees: [{ minutes: 60 }],
      texte: 'Laisser la tarte tiédir avant de la démouler et de la couper.',
    },
  ],
  vigilance: [
    'Erreur fréquente : mal égoutter les poires. Leur jus détrempe la crème et la pâte.',
    'Erreur fréquente : laisser flotter les poires. Hors du sirop, elles noircissent et cuisent mal.',
    'Ne pas étirer la pâte dans le moule : elle se rétracterait à la cuisson.',
  ],
  substitutions: [
    { ingredient: 'poires', par: 'demi-poires au sirop, bien égouttées', limites: 'Le pochage devient inutile. Le goût est moins parfumé.', allergenes: [] },
    { ingredient: 'alcool', par: 'rhum', limites: 'Le parfum change, pas la tenue.', allergenes: [] },
  ],
  conservation: { refrigerateur: '3 à 4 jours, couverte.', congelation: '3 mois, bien emballée. Décongeler 24 h au réfrigérateur.' },
  notes: [
    'La source des quantités ne donne pas le diamètre du moule. Le 24 cm affiché vient de la seconde source, qui prend un cercle de 22 à 25 cm pour le même poids de farine et de beurre.',
    'La seconde source étale la pâte à 3 mm, et non à 1 cm, et cuit la tarte 45 min à 180 °C.',
  ],
  sources: [
    { titre: 'Comment faire la meilleure tarte aux poires de Paris ?', auteur: 'Do It In Paris', url: 'https://www.doitinparis.com/fr/recette-tarte-poire-25203' },
    { titre: 'Tarte Bourdaloue', auteur: 'Sweetly Cakes', url: 'https://sweetlycakes.com/tarte-bourdaloue/' },
  ],
}
