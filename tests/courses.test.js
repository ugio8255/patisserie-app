import test from 'node:test'
import assert from 'node:assert/strict'
import { RECETTES } from './fixtures/recettes.js'
import { composerMenu } from '../src/lib/recettes.js'
import { composerListe, exporterTexte } from '../src/lib/courses.js'

const MENU = composerMenu(RECETTES)
const r = (id) => MENU.find((x) => x.id === id)
const liste = (...s) => composerListe(s.map(([id, f]) => ({ r: r(id), f })))
const plat = (rayons) => Object.fromEntries(rayons.flatMap((x) => x.articles).map((a) => [a.nom, a.quantite.replace(/\s/g, ' ')]))

test('une recette : par rayon, sans eau', () => {
  const l = liste(['essai-alpha', 1])
  assert.deepEqual(l.map((x) => x.nom), ['Crèmerie et œufs', 'Épicerie', 'Aides à la pâtisserie et arômes'])
  assert.deepEqual(plat(l), { 'Beurre doux': '100 g + un peu', Œufs: '3', 'Farine de blé T45 ou T55': '200 g', Sel: '2 g', Sucre: '150 g', 'Levure chimique': '10 g' })
})

test('plusieurs recettes : additionnées, une ligne par ingrédient', () => {
  const l = liste(['essai-alpha', 2], ['essai-lactee', 1], ['essai-gelifiee', 1], ['essai-tarte', 1])
  const noms = l.flatMap((x) => x.articles.map((a) => a.nom))
  assert.equal(new Set(noms).size, noms.length)
  assert.ok(!noms.includes('Eau'))
  const p = plat(l)
  assert.equal(p['Lait entier'], '800 ml')
  assert.equal(p.Sucre, '1,1 kg')
  assert.equal(p['Crème liquide entière'], '200 ml')
  assert.equal(p.Œufs, '12') // 6 entiers + 4 pour les jaunes + 2 pour les blancs
  assert.equal(l.flatMap((x) => x.articles).find((a) => a.nom === 'Œufs').detail, '2 blancs et 4 jaunes')
})

test('export texte', () => {
  const l = liste(['essai-lactee', 1])
  const t = exporterTexte(l, { lait: l.flatMap((x) => x.articles).find((a) => a.cle === 'lait').quantite }).replace(/[\u00a0\u202f]/g, ' ')
  assert.match(t, /^Liste de courses\n\nFruits\n\[ \] Framboises : 125 g \(facultatif\)/)
  assert.match(t, /\[x\] Lait entier : 500 ml/)
  assert.match(t, /\[ \] Œufs : 4 \(pour 4 jaunes\)/)
  assert.deepEqual(composerListe([]), [])
})
