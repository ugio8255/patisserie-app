// Recettes des lots, comparées aux valeurs des missions (tests/attendus.js).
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
import { ATTENDUS, LAIT_ET_OEUFS, SEULS } from './attendus.js'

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
      assert.ok(!articles.some((x) => /^eau(?! de fleur)/i.test(x.nom)), 'eau absente des courses')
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
test('lot complet : recherche et filtres', { skip: LOT < ATTENDUS.length }, () => {
  assert.deepEqual(noms({ recherche: 'mascarpone' }), ['Crème chantilly', 'Religieuse au café', 'Tiramisu aux fraises', 'Charlotte aux poires'])
  assert.deepEqual(noms({ recherche: 'maizena' }), ['Crème pâtissière à la vanille', 'Flan pâtissier à la vanille', 'Choux à la crème', 'Éclair au chocolat', 'Torta della nonna', 'Galette des rois à la frangipane', 'Paris-Brest', 'Mille-feuille', 'Religieuse au café', 'Saint-honoré', 'Fraisier', 'Tarte au citron'])
  assert.deepEqual(noms({ regimes: ['sansGluten'] }), ['Crème pâtissière à la vanille', 'Crème chantilly', 'Île flottante', 'Panna cotta à la vanille', 'Mousse au citron', 'Orangettes au chocolat', 'Panna cotta aux agrumes', 'Soufflé au Grand Marnier'])
  assert.deepEqual(noms({ regimes: ['sansLactose'] }), ['Mostaccioli d\'Oristano'])
  assert.ok(!noms({ temps: 720 }).includes('Flan pâtissier à la vanille')) // une nuit : durée inconnue
})

test('lot complet : restes, lait + œufs', { skip: LOT < ATTENDUS.length }, () => {
  const lu = (...coches) => chercherRestes(MENU, { coches }).map((x) => [x.r.nom, x.manquants])
  assert.deepEqual(lu('lait', 'oeufs'), LAIT_ET_OEUFS)
  for (const [id, , recettes] of SEULS) assert.deepEqual(lu(id), recettes, id)
  assert.deepEqual(lu('jaunes'), [
    ['Sablés bretons', ['Beurre demi-sel', 'Levure chimique']],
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

test('aucune recette annoncée complète à tort : toutes les combinaisons de ses produits', { skip: LOT < ATTENDUS.length }, () => {
  const complets = {
    'creme-patissiere': ['lait', 'jaunes', 'fecule', 'vanille'], 'pate-sablee': ['beurre', 'oeufs'], genoise: ['oeufs'],
    'flan-patissier': ['beurre', 'oeufs', 'lait', 'fecule', 'vanille'], 'creme-chantilly': ['creme-liquide', 'sucre-glace'], 'ile-flottante': ['lait', 'jaunes', 'blancs', 'vanille'],
    'pate-a-choux': ['beurre', 'oeufs'], 'choux-a-la-creme': ['beurre', 'oeufs', 'lait', 'jaunes', 'fecule', 'vanille', 'sucre-glace'], 'quatre-quarts': ['beurre', 'oeufs', 'levure-chimique'],
    'fondant-chocolat': ['chocolat-noir', 'beurre', 'oeufs'], madeleines: ['oeufs', 'beurre', 'levure-chimique', 'lait'], 'panna-cotta': ['creme-liquide', 'lait', 'gelatine', 'vanille'],
    'tarte-aux-pommes': ['beurre', 'oeufs', 'pommes', 'citrons'], 'mousse-au-citron': ['citrons', 'oeufs', 'beurre', 'gelatine'], 'crumble-aux-pommes': ['pommes', 'beurre'],
    'eclair-au-chocolat': ['beurre', 'oeufs', 'lait', 'jaunes', 'fecule', 'chocolat-noir', 'creme-liquide'],
    'torta-della-nonna': ['beurre', 'jaunes', 'citrons', 'lait', 'fecule', 'pignons', 'sucre-glace'],
    'galette-des-rois': ['lait', 'jaunes', 'fecule', 'beurre', 'poudre-amandes', 'oeufs', 'pate-feuilletee'],
    'paris-brest': ['beurre', 'oeufs', 'lait', 'jaunes', 'fecule', 'praline-noisette', 'sucre-glace'],
    'mille-feuille': ['lait', 'jaunes', 'fecule', 'vanille', 'pate-feuilletee', 'sucre-glace', 'blancs', 'citrons'],
    'buche-de-noel': ['oeufs', 'beurre', 'sucre-glace', 'chocolat-noir'], financiers: ['poudre-amandes', 'sucre-glace', 'blancs', 'beurre'],
    'brioche-pralines': ['levure-boulangere', 'lait', 'oeufs', 'beurre', 'pralines-roses', 'jaunes'], 'crostata-confiture': ['beurre', 'oeufs', 'jaunes', 'citrons', 'confiture-abricot'],
    'religieuse-cafe': ['beurre', 'oeufs', 'creme-liquide', 'sucre-glace', 'lait', 'jaunes', 'fecule', 'cafe-soluble', 'cafe'],
    opera: ['poudre-amandes', 'sucre-glace', 'oeufs', 'beurre', 'blancs', 'cafe', 'chocolat-noir', 'creme-liquide'],
    'saint-honore': ['beurre', 'oeufs', 'pate-feuilletee', 'lait', 'jaunes', 'fecule', 'vanille', 'gelatine', 'blancs'],
    cannoli: ['saindoux', 'oeufs', 'marsala', 'blancs', 'huile-friture', 'ricotta', 'sucre-glace', 'pepites-chocolat'],
    cookies: ['beurre', 'cassonade', 'oeufs', 'jaunes', 'levure-chimique', 'pepites-chocolat'],
    'gateau-basque': ['beurre', 'oeufs', 'jaunes', 'levure-chimique', 'lait', 'vanille'],
    'tarte-tatin': ['beurre', 'oeufs', 'pommes'], 'clafoutis-cerises': ['cerises', 'oeufs', 'lait', 'beurre'],
    pastiera: ['beurre', 'oeufs', 'citrons', 'ble-cuit', 'lait', 'oranges', 'ricotta', 'jaunes', 'fleur-oranger', 'vanille', 'orange-confite', 'sucre-glace'],
    'sables-bretons': ['beurre-demi-sel', 'jaunes', 'levure-chimique'], fraisier: ['oeufs', 'lait', 'jaunes', 'fecule', 'vanille', 'beurre', 'fraises'],
    'bavarois-fruits-rouges': ['fruits-rouges', 'gelatine', 'creme-liquide'],
    'tiramisu-fraises': ['fraises', 'creme-liquide', 'sucre-glace', 'mascarpone', 'biscuits-cuillere'], 'charlotte-poires': ['poires-sirop', 'mascarpone', 'sucre-glace', 'creme-liquide', 'biscuits-cuillere'],
    profiteroles: ['beurre', 'oeufs', 'glace-vanille', 'chocolat-noir', 'creme-liquide'], 'brownie-noix': ['chocolat-noir', 'beurre', 'oeufs', 'noix'],
    'tuiles-amandes': ['blancs', 'sucre-glace', 'beurre', 'amandes-effilees'], merveilles: ['levure-chimique', 'beurre', 'oeufs', 'lait', 'citrons', 'huile-friture', 'sucre-glace'],
    // 725 g de sucre : plus que la réserve supposée du placard
    'tarte-poires-amandes': ['sucre', 'beurre', 'oeufs', 'jaunes', 'poires', 'baton-cannelle', 'oranges', 'citrons', 'poudre-amandes', 'alcool-poire'], 'tarte-citron': ['beurre', 'oeufs', 'citrons', 'cassonade', 'fecule'],
    'orangettes-chocolat': ['oranges', 'chocolat-noir', 'beurre'], 'crepes-suzette': ['oeufs', 'lait', 'beurre', 'oranges'],
    'bugnes-lyonnaises': ['levure-boulangere', 'oeufs', 'beurre', 'lait', 'fleur-oranger', 'huile-friture', 'sucre-glace'], 'beignets-carnaval': ['lait', 'levure-boulangere', 'oeufs', 'beurre', 'huile-friture', 'sucre-glace'],
    'panna-cotta-agrumes': ['creme-liquide', 'lait', 'sucre-glace', 'gelatine', 'vanille', 'oranges', 'citrons-verts', 'citrons', 'cassonade', 'menthe'],
    'souffle-grand-marnier': ['lait', 'jaunes', 'fecule-pomme-de-terre', 'grand-marnier', 'blancs', 'sucre-glace'],
    // 1 kg de farine : plus que la réserve supposée du placard
    papassini: ['farine', 'oeufs', 'saindoux', 'raisins-secs', 'noix', 'amandes', 'vin-blanc', 'liqueur-anis', 'graines-anis', 'levure-chimique', 'sucre-glace', 'sambuca', 'perles-sucre'],
    'mostaccioli-oristano': ['levure-boulangere', 'citrons', 'bicarbonate', 'cannelle', 'sucre-glace'],
  }
  assert.deepEqual(Object.keys(complets), MENU.map((r) => r.id))
  const tous = Object.keys(PRODUITS)
  for (const r of MENU) { // le résultat d'une recette ne dépend que de ses produits : les autres sont tous absents, puis tous présents
    const siens = [...new Set([...r.ingredients.map((i) => i.produit), 'oeufs'])].filter((p) => !PRODUITS[p].placard)
    const requis = r.ingredients.filter((i) => !i.facultatif && !i.pourMoule).map((i) => PRODUITS[i.produit].nom)
    for (const autres of [[], tous.filter((p) => !siens.includes(p))]) {
      for (let n = 0; n < 2 ** siens.length; n++) {
        const coches = [...siens.filter((_, i) => n & (1 << i)), ...autres]
        const a = (p) => coches.includes(p) || (['jaunes', 'blancs'].includes(p) && coches.includes('oeufs'))
        const entiers = complets[r.id].includes('oeufs') && !a('oeufs') // des œufs entiers à acheter donnent aussi blancs et jaunes
        const absents = complets[r.id].filter((p) => !a(p) && !(entiers && ['blancs', 'jaunes'].includes(p))).map((p) => PRODUITS[p].nom).sort()
        const [x] = chercherRestes([r], { coches })
        if (x) {
          assert.deepEqual([...x.manquants].sort(), absents, `${r.id} avec ${coches}`)
          assert.ok(x.manquants.every((m) => requis.includes(m)), r.id) // un facultatif ne manque jamais
        } else assert.ok(absents.length > 3 || !r.ingredients.some((i) => !i.baseFacultative && a(i.produit)), `${r.id} caché avec ${coches}`)
      }
    }
  }
})

test('contenu : cinquante-deux recettes, ni glace, ni sorbet, ni tarte meringuée, pâtisserie française remplie', { skip: LOT < ATTENDUS.length }, () => {
  assert.equal(MENU.length, 52)
  assert.deepEqual(noms({ categorie: 'patisserie-francaise' }), ['Paris-Brest', 'Mille-feuille', 'Saint-honoré', 'Merveilles', 'Crêpes Suzette', 'Bugnes lyonnaises', 'Soufflé au Grand Marnier'])
  assert.ok(!MENU.some((r) => /glace|sorbet|meringu/i.test(r.nom) || r.categories.includes('glaces-sorbets')))
})

test('lot complet : courses communes, une ligne par ingrédient', { skip: LOT < ATTENDUS.length }, () => {
  const articles = composerListe(MENU.map((r) => ({ r, f: 1 }))).flatMap((x) => x.articles)
  assert.equal(new Set(articles.map((x) => x.nom)).size, articles.length)
  const q = (nom) => propre(articles.find((x) => x.nom === nom).quantite)
  assert.equal(q('Lait entier'), '8,3 l + 7 c. à café')
  assert.equal(q('Œufs'), '199') // 18, 24, 23, 29, 36, 27, 13 et 25 pour les huit premiers lots, puis 4
  assert.equal(q('Sucre'), '7,47 kg + 1 c. à café + un peu')
  assert.equal(q('Farine de blé T45 ou T55'), '9,54 kg + un peu')
  assert.equal(q('Maïzena (fécule de maïs)'), '475 g')
  assert.equal(q('Citrons'), '22 + selon le goût') // 12 ½ pour les sept premiers lots, puis 1 + 4 + 1 + 2 + 1, arrondi au citron entier
  assert.equal(q('Pommes'), '17')
  assert.ok(!articles.some((x) => /^eau(?! de fleur)/i.test(x.nom)))
})
