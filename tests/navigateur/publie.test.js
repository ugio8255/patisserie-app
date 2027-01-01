// Version à publier : sans recette, installable, hors ligne.
import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, readdirSync } from 'node:fs'
import { CATEGORIES } from '../../src/donnees/categories.js'
import { verifierEcrans, verifierPwa, verifierSansRecette } from '../outils.js'
import { page, site, preparer } from './commun.js'

preparer('dist', 4493)

test('version à publier : aucune recette, aucune donnée de test, version visible', async () => {
  for (const f of readdirSync('dist', { recursive: true, withFileTypes: true }).filter((x) => x.isFile())) {
    assert.doesNotMatch(readFileSync(`${f.parentPath}/${f.name}`, 'utf8'), /essai-|Essai Alpha|example\.org/, f.name)
  }
  await verifierSansRecette(page, site.url, CATEGORIES)
  assert.match(await page.locator('.version').textContent(), new RegExp(`Version ${JSON.parse(readFileSync('package.json')).version}`))
})

test('PWA : installable, puis utilisable serveur éteint', async () => {
  await verifierPwa(page, site.url)
  await site.fermer()
  await page.reload()
  await verifierEcrans(page)
})
