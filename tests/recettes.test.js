import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { RECETTES as REELLES } from '../src/donnees/recettes/index.js'
import { CATEGORIES } from '../src/donnees/categories.js'
import { PRODUITS } from '../src/donnees/produits.js'
import { ALLERGENES, RAYONS } from '../src/donnees/referentiels.js'
import { REGLES } from '../src/lib/recalcul.js'
import { RECETTES } from './fixtures/recettes.js'
import { allergenesPossibles, composerMenu, defauts, filtrer, regimes } from '../src/lib/recettes.js'

const MENU = composerMenu(RECETTES)
const noms = (f) => filtrer(MENU, f).map((r) => r.nom)
const TOUS = ['Essai Alpha', 'Essai Lactée', 'Essai Gélifiée', 'Essai Tarte']

test('les douze catégories demandées, dans l\'ordre', () => {
  assert.deepEqual(CATEGORIES.map((c) => c.nom), ['Pâtes de base', 'Crèmes et mousses', 'Gâteaux', 'Tartes', 'Choux et éclairs', 'Biscuits et petits fours',
    'Chocolat', 'Fruits', 'Glaces et sorbets', 'Pâtisserie italienne', 'Pâtisserie française', 'Fêtes'])
})

test('chaque recette du projet est sans défaut', () => {
  for (const r of REELLES) assert.deepEqual(defauts(r, CATEGORIES, REELLES), [], r.id)
})

test('produits : rayon, allergènes et règle connus', () => {
  for (const [id, p] of Object.entries(PRODUITS)) {
    assert.ok(p.nom && RAYONS.some((r) => r.id === p.rayon), id)
    for (const a of [...p.allergenes ?? [], ...p.allergenesPossibles ?? []]) assert.ok(ALLERGENES.some((x) => x.id === a), id)
    assert.ok(!p.regle || REGLES.includes(p.regle), id)
  }
  assert.deepEqual(Object.keys(PRODUITS).filter((id) => PRODUITS[id].placard), ['eau', 'sel', 'sucre', 'farine', 'sirop-poires']) // le dernier vient de la boîte de poires, qui reste un manquant
})

test('menu : ni recette sans source, ni recette à valider', () => {
  assert.deepEqual(MENU.map((r) => r.nom), TOUS)
})

test('défauts nommés', () => {
  const avec = (v) => defauts({ ...RECETTES[0], ...v }).join(' ; ')
  const etape = (v) => avec({ etapes: [{ ...RECETTES[0].etapes[0], ...v }, ...RECETTES[0].etapes.slice(1)] })
  assert.equal(avec({}), '')
  assert.match(avec({ sources: [{ titre: 'Livre' }] }), /source liée/)
  assert.match(avec({ categories: ['inconnue'] }), /catégorie/)
  assert.match(etape({ texte: 'Cuire 20 min.' }), /durée écrite dans le texte/)
  assert.match(etape({ durees: [{ minutes: 1 }, { minutes: 2 }] }), /nommer chaque durée/)
  assert.match(etape({ ingredients: ['farine', 'levure', 'sel', 'beurre-moule', { id: 'sucre', quantite: 90 }, { id: 'oeufs', quantite: 2 }] }), /somme des parts/)
  assert.match(etape({ ingredients: [] }), /utilisé à aucune étape/)
  assert.match(avec({ moule: { ...RECETTES[0].moule, methode: undefined } }), /méthode/)
})

test('recherche par nom et par ingrédient, sans accents', () => {
  assert.deepEqual(noms({ recherche: 'lactee' }), ['Essai Lactée'])
  assert.deepEqual(noms({ recherche: 'LAIT' }), ['Essai Lactée', 'Essai Gélifiée'])
  assert.deepEqual(noms({ recherche: 'oeufs' }), ['Essai Alpha', 'Essai Lactée', 'Essai Tarte'])
  assert.deepEqual(noms({ recherche: 'chocolat lait' }), ['Essai Gélifiée'])
  assert.deepEqual(noms({ recherche: 'goûter' }), ['Essai Alpha'])
  assert.deepEqual(noms({ recherche: 'absent' }), [])
  assert.deepEqual(noms({ recherche: '  ' }), TOUS)
})

test('filtres : temps, difficulté, catégorie, régimes, allergènes, favoris, combinés', () => {
  assert.deepEqual(noms({ temps: 65 }), ['Essai Alpha']) // 20 + 35 + 10 : maximum retenu
  assert.deepEqual(noms({ temps: 64 }), [])
  assert.deepEqual(noms({ difficulte: 'moyenne' }), ['Essai Lactée'])
  assert.deepEqual(noms({ categorie: 'fetes' }), ['Essai Gélifiée'])
  assert.deepEqual(noms({ regimes: ['sansGluten'] }), ['Essai Lactée', 'Essai Gélifiée', 'Essai Tarte'])
  assert.deepEqual(noms({ regimes: ['sansLactose'] }), ['Essai Tarte'])
  assert.deepEqual(noms({ sans: ['oeufs'] }), ['Essai Gélifiée'])
  assert.deepEqual(noms({ sans: ['soja'] }), ['Essai Alpha', 'Essai Lactée', 'Essai Tarte']) // possible dans le chocolat
  assert.deepEqual(noms({ favoris: true, favorisIds: ['essai-tarte'] }), ['Essai Tarte'])
  assert.deepEqual(noms({ recherche: 'lait', difficulte: 'difficile', regimes: ['sansGluten'] }), ['Essai Gélifiée'])
})

test('régimes prudents : un doute retire la mention', () => {
  const levure = composerMenu([{ ...RECETTES[0], ingredients: RECETTES[0].ingredients.filter((i) => i.id !== 'farine'), etapes: RECETTES[0].etapes.map((s, n) => (n ? s : { ...s, texte: 'x', ingredients: s.ingredients.slice(1) })) }])[0]
  assert.deepEqual(allergenesPossibles(levure), ['gluten'])
  assert.equal(regimes(levure).sansGluten, false)
})

test('règle des missions inscrite dans l\'aide développeur', () => {
  for (const f of ['README.md', 'CLAUDE.md']) assert.match(readFileSync(f, 'utf8'), /aucun ingrédient, ne changer aucune quantité ni durée/, f)
  for (const f of ['README.md', 'CLAUDE.md']) assert.match(readFileSync(f, 'utf8'), /jamais remplacer une source donnée par la mission sans le signaler/, f)
})
