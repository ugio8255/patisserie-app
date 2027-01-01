import { RECETTES } from './donnees/recettes/index.js'
import { composerMenu } from './lib/recettes.js'

// Seul point d'entrée des recettes dans l'affichage.
export const MENU = composerMenu(RECETTES)
export const trouver = (id) => MENU.find((r) => r.id === id)
