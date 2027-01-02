// Version à publier : recettes attendues, restes, installable, hors ligne.
import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, readdirSync } from 'node:fs'
import { CATEGORIES } from '../../src/donnees/categories.js'
import { ATTENDUS, LAIT_ET_OEUFS, SEULS } from '../attendus.js'
import { verifierEcrans, verifierMenu, verifierPwa, verifierRestes } from '../outils.js'
import { page, site, preparer } from './commun.js'

preparer('dist', 4493)

test('version à publier : les recettes attendues, aucune donnée de test, version visible', async () => {
  for (const f of readdirSync('dist', { recursive: true, withFileTypes: true }).filter((x) => x.isFile())) {
    assert.doesNotMatch(readFileSync(`${f.parentPath}/${f.name}`, 'utf8'), /essai-|Essai Alpha|example\.org/, f.name)
  }
  await verifierMenu(page, site.url, CATEGORIES, ATTENDUS)
  assert.match(await page.locator('.version').textContent(), new RegExp(`Version ${JSON.parse(readFileSync('package.json')).version}`))
})

test('restes du frigo : lait + œufs, puis un seul produit (chocolat, oranges, crème, pommes, citron, blancs, confiture, ricotta, pépites, cerises, fruits rouges, fraises, noix) avec les vraies recettes', () => verifierRestes(page, site.url, LAIT_ET_OEUFS, SEULS))

test('PWA : installable, puis utilisable serveur éteint', async () => {
  await verifierPwa(page, site.url)
  await site.fermer()
  await page.reload()
  await verifierEcrans(page)
})
