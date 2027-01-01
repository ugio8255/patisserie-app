import test from 'node:test'
import assert from 'node:assert/strict'
import { RECETTES } from './fixtures/recettes.js'
import { composerMenu } from '../src/lib/recettes.js'
import { appliquerReglage, ingredientsEtape, minuteursEtape, recalculer, texteEtape } from '../src/lib/recalcul.js'

const MENU = composerMenu(RECETTES)
const r = (id) => MENU.find((x) => x.id === id)
const calcul = (recette, id, f) => recalculer(r(recette).ingredients.find((i) => i.id === id), f)
const q = (...a) => calcul(...a).quantite.max
const notes = (...a) => calcul(...a).notes.join(' | ')

test('portions : ingrédients principaux proportionnels, référence intacte', () => {
  const avant = JSON.stringify(MENU)
  assert.equal(q('essai-alpha', 'farine', 2), 400)
  assert.equal(q('essai-alpha', 'farine', 0.5), 100)
  assert.equal(q('essai-alpha', 'beurre', 1.5), 150)
  for (const f of [0.5, 1, 3]) r('essai-alpha').etapes.forEach((_, n) => ingredientsEtape(r('essai-alpha'), n, f))
  assert.equal(JSON.stringify(MENU), avant)
  assert.throws(() => { 'use strict'; r('essai-alpha').ingredients[0].quantite = 1 }, TypeError)
  for (const i of MENU.flatMap((x) => x.ingredients)) assert.deepEqual([recalculer(i, 1).quantite?.max ?? null, recalculer(i, 1).notes.some((t) => /calcul/.test(t))], [i.quantite, false])
})

test('levure, sel et arômes : hausse réduite et signalée, baisse proportionnelle', () => {
  assert.equal(q('essai-alpha', 'levure', 2), 19)
  assert.match(notes('essai-alpha', 'levure', 2), /hausse réduite.*proportionnel : 20\sg.*ajuster/)
  assert.equal(q('essai-alpha', 'levure', 1.5), 14.5) // pas 15 : l'arrondi n'efface pas la réduction
  assert.equal(q('essai-alpha', 'levure', 1.25), 12) // 12,25, pas 12,5
  assert.equal(q('essai-alpha', 'sel', 2), 3.5)
  assert.match(notes('essai-alpha', 'sel', 2), /goûter et ajuster/)
  assert.equal(q('essai-gelifiee', 'vanille', 2), 7)
  assert.equal(q('essai-alpha', 'levure', 0.5), 5)
  assert.equal(q('essai-alpha', 'sel', 0.5), 1)
})

test('œufs : entiers, signalés, jamais zéro', () => {
  assert.equal(q('essai-alpha', 'oeufs', 1.25), 4) // 3,75
  assert.match(notes('essai-alpha', 'oeufs', 1.25), /arrondi, calcul exact : 3,75/)
  assert.equal(q('essai-alpha', 'oeufs', 2), 6)
  assert.equal(notes('essai-alpha', 'oeufs', 2), '')
  assert.equal(q('essai-alpha', 'oeufs', 0.125), 1)
  assert.match(notes('essai-alpha', 'oeufs', 0.125), /écart sensible/)
  for (let p = 1; p <= 50; p++) assert.ok(Number.isInteger(q('essai-alpha', 'oeufs', p / 8)))
})

test('gélatine : proportionnelle, à la demi-feuille, signalée', () => {
  assert.equal(q('essai-gelifiee', 'gelatine', 2), 6)
  assert.equal(q('essai-gelifiee', 'gelatine', 7 / 6), 3.5)
  assert.equal(q('essai-gelifiee', 'gelatine', 1.25), 4)
  assert.match(notes('essai-gelifiee', 'gelatine', 1.25), /calcul exact : 3,75.*tenue à vérifier/)
})

test('règle propre à une recette, sans perdre celle du produit', () => {
  const [m] = composerMenu([{ ...RECETTES[0], ingredients: RECETTES[0].ingredients.map((i) => (
    i.id === 'oeufs' ? { ...i, regle: { note: 'note essai' } } : i.id === 'sel' ? { ...i, regle: { part: 0.5 } } : i)) }])
  const oeufs = recalculer(m.ingredients.find((i) => i.id === 'oeufs'), 1.25)
  assert.equal(oeufs.quantite.max, 4)
  assert.equal(oeufs.notes[0], 'note essai')
  assert.equal(recalculer(m.ingredients.find((i) => i.id === 'sel'), 2).quantite.max, 3)
})

test('étapes : la somme des parts égale toujours le total', () => {
  const a = r('essai-alpha')
  for (let p = 1; p <= 50; p++) {
    for (const id of ['oeufs', 'sucre']) {
      const parts = [0, 1].map((n) => ingredientsEtape(a, n, p / 8).find((x) => x.ing.id === id).calcul.quantite.max)
      assert.ok(Math.abs(parts[0] + parts[1] - q('essai-alpha', id, p / 8)) < 1e-6, `${id} pour ${p}`)
    }
  }
  assert.match(texteEtape(a, 0, 2), /Mélanger 400\sg de farine/)
})

test('durées : un minuteur par durée annoncée, jamais multiplié par les portions', () => {
  const a = r('essai-alpha')
  assert.deepEqual(minuteursEtape(a.etapes[0]), [])
  assert.deepEqual(minuteursEtape(a.etapes[1]), [{ nom: 'Fouetter', minutes: 5 }, { nom: 'Reposer', minutes: 10 }])
  assert.deepEqual(minuteursEtape(a.etapes[2]), [{ nom: undefined, minutes: 30 }])
  const avant = JSON.stringify(a.etapes)
  assert.equal(appliquerReglage(a, { portions: 24 }, []).f, 3)
  assert.equal(JSON.stringify(a.etapes), avant)
})
