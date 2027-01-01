// Contrôle du site publié : SITE=https://… npm run test:site
import test, { after, before } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { CATEGORIES } from '../../src/donnees/categories.js'
import { MOBILE, ouvrirNavigateur, verifierEcrans, verifierMenu, verifierPwa, verifierRestes } from '../outils.js'
import { ATTENDUS, CHOCOLAT_SEUL, CREME_SEULE, LAIT_ET_OEUFS } from '../attendus.js'

const site = process.env.SITE
let navigateur, contexte, page
before(async () => {
  assert.ok(site?.startsWith('https://') && site.endsWith('/'), 'SITE doit être une adresse https terminée par /')
  navigateur = await ouvrirNavigateur()
  contexte = await navigateur.newContext(MOBILE)
  page = await contexte.newPage()
})
after(() => navigateur?.close())

test('site publié : version attendue', async () => {
  await page.goto(site)
  const { version } = JSON.parse(readFileSync('package.json'))
  assert.ok((await page.locator('.version').textContent()).includes(`Version ${version}`))
})
test('site publié : quatre écrans, douze catégories, recettes attendues', () => verifierMenu(page, site, CATEGORIES, ATTENDUS))
test('site publié : restes, lait + œufs, chocolat seul, crème seule', () => verifierRestes(page, site, LAIT_ET_OEUFS, { chocolat: CHOCOLAT_SEUL, creme: CREME_SEULE }))
test('site publié : manifest, icônes, service worker, installable', () => verifierPwa(page, site))
test('site publié : rechargement et écrans hors ligne', async () => {
  await contexte.setOffline(true)
  await page.reload()
  await verifierEcrans(page)
})
