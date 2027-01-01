import { sel } from './commun.js'

export default {
  id: 'crostata-confiture', nom: 'Crostata à la confiture', statut: 'validee',
  categories: ['patisserie-italienne'], etiquettes: ['tarte', 'treillis', 'goûter'], difficulte: 'facile',
  temps: { preparation: 30, cuisson: [35, 40], repos: [30, 60], plus: ['refroidissement'] },
  portions: 8, rendement: { nom: 'part', pluriel: 'parts', pas: 1, max: 50, texte: '8 parts' },
  ustensiles: ['Moule à tarte de 24 cm', 'Saladier', 'Râpe fine', 'Rouleau', 'Fourchette', 'Roulette ou couteau'],
  moule: { nom: 'Moule à tarte', forme: 'rond', diametre: 24, methode: 'surface' },
  ingredients: [
    { id: 'farine', produit: 'farine', nom: 'Farine', groupe: 'Pâte', quantite: 300, unite: 'g' },
    { id: 'beurre', produit: 'beurre', nom: 'Beurre', groupe: 'Pâte', quantite: 150, unite: 'g', preparation: 'froid, en dés' },
    { id: 'sucre', produit: 'sucre', groupe: 'Pâte', quantite: 120, unite: 'g' },
    { id: 'oeuf', produit: 'oeufs', nom: 'Œuf entier', groupe: 'Pâte', quantite: 1, unite: 'piece' },
    { id: 'jaune', produit: 'jaunes', nom: 'Jaune d\'œuf', groupe: 'Pâte', quantite: 1, unite: 'piece' },
    { id: 'zeste', produit: 'citrons', nom: 'Citron', groupe: 'Pâte', quantite: 1, unite: 'piece', preparation: 'le zeste fin' },
    { ...sel, groupe: 'Pâte' },
    { id: 'levure', produit: 'levure-chimique', groupe: 'Pâte', quantite: 0.5, unite: 'cac', facultatif: true },
    { id: 'confiture', produit: 'confiture-abricot', nom: 'Confiture épaisse', groupe: 'Garniture', quantite: 350, unite: 'g', preparation: 'abricot, cerise ou fruits rouges' },
    { id: 'beurre-moule', pourMoule: true, produit: 'beurre', nom: 'Beurre', groupe: 'Moule', quantite: null, mesure: 'un peu', preparation: 'pour le moule' },
  ],
  etapes: [
    {
      titre: 'Sabler', phase: 'preparation', ingredients: ['farine', 'beurre', 'sucre', 'sel', 'levure', 'zeste'],
      texte: 'Frotter du bout des doigts la farine, le beurre froid, le sucre, le sel et le zeste, avec la levure si vous en mettez.',
      signe: 'le mélange a l\'aspect du sable.',
    },
    {
      titre: 'Ramasser la pâte', phase: 'preparation', ingredients: ['oeuf', 'jaune'],
      texte: 'Ajouter l\'œuf et le jaune. Rassembler vite en boule, sans pétrir.',
    },
    {
      titre: 'Laisser reposer au froid', phase: 'repos', ingredients: [], durees: [{ minutes: [30, 60] }],
      texte: 'Filmer la pâte et la mettre au réfrigérateur.',
    },
    {
      titre: 'Foncer le moule', phase: 'preparation', ingredients: ['beurre-moule'], temperature: { valeur: 180, lieu: 'Four, à préchauffer' },
      texte: 'Allumer le four et beurrer le moule. Étaler les deux tiers de la pâte à 3-4 mm, en garnir le moule et piquer le fond.',
    },
    {
      titre: 'Étaler la confiture', phase: 'preparation', ingredients: ['confiture'],
      texte: 'La répartir en couche régulière, en laissant 1 cm libre au bord.',
    },
    {
      titre: 'Former le treillis', phase: 'preparation', ingredients: [],
      texte: 'Couper le reste de pâte en bandes. Les croiser sur la confiture et souder les bouts au bord.',
    },
    {
      titre: 'Cuire', phase: 'cuisson', ingredients: [], durees: [{ minutes: [35, 40] }], temperature: { valeur: 180, lieu: 'Four' },
      texte: 'Enfourner dans le four chaud.',
      signe: 'la pâte est bien dorée et la confiture bouillonne sur les bords.',
    },
    {
      titre: 'Refroidir', phase: 'repos', ingredients: [],
      texte: 'Laisser refroidir la crostata dans son moule avant de la démouler.',
    },
  ],
  vigilance: ['Prendre une confiture épaisse : trop liquide, elle détrempe la pâte.', 'Travailler la pâte le moins possible pour qu\'elle reste friable.'],
  conservation: { temperatureAmbiante: '4 jours, couverte.' },
  sources: [
    { titre: 'Crostata à la confiture', auteur: 'Tu Receta Tradicional', url: 'https://www.turecetatradicional.com/fr/recettes/crostata-a-la-confiture/' },
    { titre: 'Crostata à la confiture', auteur: 'Cazolita', url: 'https://cazolita.com/fr/recipe/it-crostata-mermelada/' },
  ],
}
