// Recettes du lot 1, comparées aux valeurs de la mission (tests/attendus.js).
import test from 'node:test'
import assert from 'node:assert/strict'
import { readdirSync } from 'node:fs'
import { RECETTES } from '../src/donnees/recettes/index.js'
import { CATEGORIES } from '../src/donnees/categories.js'
import { PRODUITS } from '../src/donnees/produits.js'
import { MENU } from '../src/menu.js'
import { composerListe } from '../src/lib/courses.js'
import { fmtChrono, fmtPlage, fmtQuantite } from '../src/lib/format.js'
import { appliquerReglage, minuteursEtape, recalculer } from '../src/lib/recalcul.js'
import { defauts, filtrer, plageTotale, regimes } from '../src/lib/recettes.js'
import { chercherRestes } from '../src/lib/restes.js'
import { ATTENDUS, LAIT_ET_OEUFS } from './attendus.js'

const LOT = Number(process.env.LOT ?? ATTENDUS.length) // LOT=n : contrôle pendant l'ajout, une recette à la fois
const propre = (t) => t.replace(/[\s\u00a0\u202f]+/g, ' ').trim()

test('menu : les recettes de la mission, dans l\'ordre, sans défaut', () => {
  for (const r of RECETTES) assert.deepEqual(defauts(r, CATEGORIES, RECETTES), [], r.id)
  assert.deepEqual(MENU.map((r) => r.nom), ATTENDUS.slice(0, LOT).map((a) => a.nom))
  assert.ok(readdirSync('src/donnees/recettes').length >= RECETTES.length + 1)
})

for (const a of ATTENDUS.slice(0, LOT)) {
  test(`${a.nom} : quantités, minuteurs, temps, courses et sources de la mission`, () => {
    const r = MENU.find((x) => x.id === a.id)
    assert.equal(CATEGORIES.find((c) => c.id === r.categories[0]).nom, a.categorie)
    const reference = JSON.stringify(r)
    a.tailles.forEach((portions, rang) => {
      const { f } = appliquerReglage(r, { portions }, [])
      const lu = r.ingredients.map((i) => { const q = recalculer(i, f).quantite; return [i.nom, q ? propre(fmtQuantite(q)) : i.mesure] })
      assert.deepEqual(lu, Object.entries(a.quantites).map(([nom, q]) => [nom.replace(/ \(.*/, ''), q[rang]]), `pour ${portions}`)
      const articles = composerListe([{ r, f }]).flatMap((x) => x.articles)
      assert.equal(new Set(articles.map((x) => x.nom)).size, articles.length)
      assert.ok(!articles.some((x) => /^eau/i.test(x.nom)), 'eau absente des courses')
      for (const i of r.ingredients.filter((x) => x.produit === 'oeufs')) assert.ok(Number.isInteger(recalculer(i, f).quantite.max))
    })
    assert.equal(JSON.stringify(r), reference, 'référence intacte')
    assert.deepEqual(r.etapes.map((s) => minuteursEtape(s).map((m) => fmtChrono(m.minutes * 60))), a.etapes)
    assert.equal([fmtPlage(plageTotale(r)), ...r.temps.plus ?? [], ...r.temps.attentes].join(' + '), a.temps)
    assert.deepEqual([...new Set(r.ingredients.filter((i) => i.facultatif).map((i) => i.nom))], a.facultatifs)
    assert.deepEqual(r.sources.map((s) => s.url), a.sources)
  })
}

const noms = (f) => filtrer(MENU, f).map((r) => r.nom)
test('lot complet : recherche et filtres', { skip: LOT < 6 }, () => {
  assert.deepEqual(noms({ recherche: 'mascarpone' }), ['Crème chantilly'])
  assert.deepEqual(noms({ recherche: 'maizena' }), ['Crème pâtissière à la vanille', 'Flan pâtissier à la vanille'])
  assert.deepEqual(noms({ regimes: ['sansGluten'] }), ['Crème pâtissière à la vanille', 'Crème chantilly', 'Île flottante'])
  assert.ok(MENU.every((r) => !regimes(r).sansLactose))
  assert.ok(!noms({ temps: 720 }).includes('Flan pâtissier à la vanille')) // une nuit : durée inconnue
})

test('lot complet : restes, lait + œufs', { skip: LOT < 6 }, () => {
  const lu = (...coches) => chercherRestes(MENU, { coches }).map((x) => [x.r.nom, x.manquants])
  assert.deepEqual(lu('lait', 'oeufs'), LAIT_ET_OEUFS)
  assert.deepEqual(lu('blancs'), [['Île flottante', ['Lait', 'Jaunes d\'œufs', 'Vanille']]])
  assert.deepEqual(lu('jaunes'), [
    ['Crème pâtissière à la vanille', ['Lait', 'Maïzena (fécule de maïs)', 'Vanille']],
    ['Île flottante', ['Lait', 'Vanille', 'Blancs d\'œufs']],
  ])
  assert.deepEqual(lu('lait', 'oeufs', 'vanille')[0], ['Île flottante', []])
  assert.deepEqual(lu('lait', 'blancs', 'jaunes', 'vanille')[0], ['Île flottante', []])
  assert.deepEqual(lu('beurre', 'oeufs').slice(0, 2).map(([, m]) => m), [[], []])
})

test('restes : le beurre de la génoise n\'est jamais un manquant obligatoire', () => {
  const lu = Object.fromEntries(chercherRestes(MENU, { coches: ['lait', 'oeufs'] }).map((x) => [x.r.id, x]))
  assert.deepEqual([lu.genoise.manquants, lu.genoise.facultatifs, lu.genoise.moule], [[], ['Beurre'], ['Beurre']])
  assert.deepEqual(lu['creme-patissiere'].facultatifs, ['Beurre'])
  assert.deepEqual(lu['pate-sablee'].manquants, ['Beurre']) // ici il est nécessaire
})

test('temps : ceux de la mission, jamais plus courts que les minuteurs', () => {
  const t = Object.fromEntries(MENU.map((r) => [r.id, [r.temps.preparation, r.temps.cuisson, r.temps.repos]]))
  assert.deepEqual([t['creme-patissiere'], t['creme-chantilly'], t['ile-flottante']], [[10, 5, 10], [10, 0, 15], [20, 10, 120]])
  const trop = { ...RECETTES[0], temps: { preparation: 10, cuisson: 5, repos: 9 } }
  assert.match(defauts(trop, CATEGORIES, RECETTES).join(), /repos plus court/)
})

test('lot complet : aucune recette annoncée complète à tort', { skip: LOT < 6 }, () => {
  const produits = [...new Set(MENU.flatMap((r) => r.ingredients.map((i) => i.produit)))].filter((p) => !['eau', 'sel', 'sucre', 'farine'].includes(p))
  const complets = {
    'creme-patissiere': ['lait', 'jaunes', 'fecule', 'vanille'], 'pate-sablee': ['beurre', 'oeufs'], genoise: ['oeufs'],
    'flan-patissier': ['beurre', 'oeufs', 'lait', 'fecule', 'vanille'], 'creme-chantilly': ['creme-liquide', 'sucre-glace'], 'ile-flottante': ['lait', 'jaunes', 'blancs', 'vanille'],
  }
  for (let n = 0; n < 2 ** produits.length; n++) {
    const coches = produits.filter((_, i) => n & (1 << i))
    const a = (p) => coches.includes(p) || (['jaunes', 'blancs'].includes(p) && coches.includes('oeufs'))
    for (const { r, manquants } of chercherRestes(MENU, { coches })) { // un facultatif ne manque jamais
      const requis = r.ingredients.filter((i) => !i.facultatif && !i.pourMoule).map((i) => PRODUITS[i.produit].nom)
      assert.ok(manquants.every((m) => requis.includes(m)), r.id)
    }
    const attendus = Object.keys(complets).filter((id) => complets[id].every(a)).sort()
    assert.deepEqual(chercherRestes(MENU, { coches }).filter((x) => !x.manquants.length).map((x) => x.r.id).sort(), attendus, coches.join())
  }
})

test('lot complet : courses communes, une ligne par ingrédient', { skip: LOT < 6 }, () => {
  const articles = composerListe(MENU.map((r) => ({ r, f: 1 }))).flatMap((x) => x.articles)
  assert.equal(new Set(articles.map((x) => x.nom)).size, articles.length)
  const q = (nom) => propre(articles.find((x) => x.nom === nom).quantite)
  assert.equal(q('Lait entier'), '2 l')
  assert.equal(q('Œufs'), '18') // 4 + 1 + 4 + 5 + 4
  assert.equal(q('Sucre'), '790 g')
  assert.equal(q('Farine de blé T45 ou T55'), '620 g + un peu')
  assert.equal(q('Maïzena (fécule de maïs)'), '140 g')
  assert.ok(!articles.some((x) => /^eau/i.test(x.nom)))
})
