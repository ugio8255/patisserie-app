// Ingrédients écrits de la même façon dans plusieurs recettes.
export const sel = { id: 'sel', produit: 'sel', nom: 'Sel fin', quantite: 1, unite: 'pincee' }
export const gousse = { id: 'vanille', produit: 'vanille', nom: 'Gousse de vanille', quantite: 1, unite: 'gousse', ou: { nom: 'extrait de vanille', quantite: 1, unite: 'cac' } }

/** Crème pâtissière sans infusion, selon la méthode de la fiche « Crème pâtissière » : identifiants propres à chaque recette. */
export const etapesCreme = ({ lait, jaunes, sucre, fecule, parfum = [], finir = {} }) => [
  {
    titre: 'Crème : fouetter les jaunes et le sucre', phase: 'preparation', ingredients: [jaunes, sucre, fecule], durees: [{ minutes: [1, 2] }],
    texte: 'Battre les jaunes avec le sucre, puis tamiser la maïzena dessus et mélanger jusqu\'à ce qu\'il n\'y ait plus de grumeaux.',
  },
  {
    titre: 'Crème : chauffer le lait et tempérer', phase: 'preparation', ingredients: [lait, ...parfum],
    texte: `Chauffer le lait${parfum.length ? ' avec le zeste' : ''} jusqu'aux frémissements. En verser un tiers sur les jaunes en fouettant, ajouter le reste en filet, puis remettre le tout dans la casserole.`,
  },
  {
    titre: 'Crème : cuire', phase: 'cuisson', ingredients: [], durees: [{ nom: 'Après les premiers bouillons', minutes: 1 }],
    texte: 'Chauffer à feu moyen en fouettant sans pause, fond et angles compris. Lancer le minuteur aux premiers bouillons.',
    signe: 'la crème est épaisse et lisse.',
  },
  {
    titre: 'Crème : refroidir', phase: 'repos', ingredients: [],
    texte: 'Poser un film directement sur la crème et la laisser refroidir complètement.', ...finir,
  },
]
