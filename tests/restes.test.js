import test from 'node:test'
import assert from 'node:assert/strict'
import { RECETTES } from './fixtures/recettes.js'
import { PRODUITS } from '../src/donnees/produits.js'
import { composerMenu } from '../src/lib/recettes.js'
import { chercherRestes, produitsProposes, reconnaitre } from '../src/lib/restes.js'

const MENU = composerMenu(RECETTES)
const chercher = (...coches) => chercherRestes(MENU, { coches }).map((x) => [x.r.nom, x.manquants])

test('liste construite depuis les recettes présentes, sans les basiques', () => {
  const ids = produitsProposes(MENU).flatMap((r) => r.produits.map((p) => p.id))
  assert.ok(['lait', 'oeufs', 'jaunes', 'blancs', 'beurre', 'chocolat-noir', 'pommes'].every((id) => ids.includes(id)))
  assert.ok(!['eau', 'sel', 'farine', 'fraises', 'mascarpone'].some((id) => ids.includes(id)))
  assert.ok(ids.includes('sucre')) // 700 g dans une recette : plus qu'une quantité ordinaire
  assert.deepEqual(produitsProposes([]), [])
})

test('lait + œufs : faisable d\'abord, puis 1, 2 et 3 manquants', () => {
  assert.deepEqual(chercher('lait', 'oeufs'), [['Essai Lactée', []], ['Essai Alpha', ['Beurre', 'Levure chimique']],
    ['Essai Tarte', ['Poudre d\'amandes', 'Sucre', 'Pommes']]])
  const lactee = chercherRestes(MENU, { coches: ['lait', 'oeufs'] })[0]
  assert.equal(lactee.aSeparer, true)
  assert.deepEqual(lactee.facultatifs, ['Framboises'])
  assert.deepEqual(chercher('lait', 'oeufs', 'beurre').map(([, m]) => m.length), [0, 1, 3])
})

test('un ingrédient', () => {
  assert.deepEqual(chercher('lait'), [['Essai Lactée', ['Jaunes d\'œufs']]])
  assert.deepEqual(chercher('beurre'), [['Essai Alpha', ['Œufs entiers', 'Levure chimique']]])
})

test('aucun ingrédient, ou inconnu : aucun résultat', () => {
  assert.deepEqual(chercher(), [])
  assert.deepEqual(chercher('inexistant'), [])
  assert.deepEqual(chercherRestes(MENU, { libres: ['pain sec'] }), [])
  assert.deepEqual(chercherRestes([], { coches: ['lait'] }), [])
})

test('aucune complétude fausse : toutes les combinaisons', () => {
  const ids = produitsProposes(MENU).flatMap((r) => r.produits.map((p) => p.id))
  const requis = Object.fromEntries(MENU.map((r) => [r.id, [...new Set(r.ingredients.filter((i) => !i.facultatif).map((i) => i.produit))]]))
  let complets = 0
  for (let n = 0; n < 2 ** ids.length; n++) {
    const coches = ids.filter((_, i) => n & (1 << i))
    for (const { r, manquants } of chercherRestes(MENU, { coches })) {
      const absents = requis[r.id].filter((p) => !coches.includes(p) && !(['blancs', 'jaunes'].includes(p) && coches.includes('oeufs'))
        && !['eau', 'sel', 'farine'].includes(p) && !(p === 'sucre' && r.id !== 'essai-tarte'))
      assert.deepEqual([...manquants].sort(), absents.map((p) => PRODUITS[p].nom).sort(), `${r.id} avec ${coches}`)
      if (!manquants.length) complets++
    }
  }
  assert.ok(complets > 0)
})

test('blancs et jaunes ne remplacent pas des œufs entiers', () => {
  assert.ok(chercher('blancs', 'jaunes', 'beurre', 'levure-chimique').some(([nom, m]) => nom === 'Essai Alpha' && m[0] === 'Œufs entiers'))
})

test('saisie libre : reconnue, trop vague ou gardée telle quelle', () => {
  assert.equal(reconnaitre('LAIT', MENU).id, 'lait')
  assert.equal(reconnaitre('œuf', MENU).id, 'oeufs')
  assert.equal(reconnaitre('pomme', MENU).id, 'pommes')
  assert.deepEqual(reconnaitre('chocolat', MENU).choix.map((c) => c.id), ['chocolat-noir'])
  assert.deepEqual(reconnaitre('crème', MENU).choix.map((c) => c.id), ['creme-liquide'])
  assert.equal(reconnaitre('pain sec', MENU).inconnu, true)
  assert.equal(chercherRestes(MENU, { libres: ['lait', 'œufs'] })[0].manquants.length, 0)
  assert.ok(chercherRestes(MENU, { libres: ['chocolat'] }).every((x) => x.manquants.length))
})
