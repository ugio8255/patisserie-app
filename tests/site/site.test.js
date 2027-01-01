// Contrôle du site publié : SITE=https://… npm run test:site
import test, { after, before } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { CATEGORIES } from '../../src/donnees/categories.js'
import { MOBILE, ouvrirNavigateur, verifierEcrans, verifierPwa, verifierSansRecette } from '../outils.js'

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
test('site publié : quatre écrans, douze catégories, aucune recette', () => verifierSansRecette(page, site, CATEGORIES))
test('site publié : manifest, icônes, service worker, installable', () => verifierPwa(page, site))
test('site publié : rechargement et écrans hors ligne', async () => {
  await contexte.setOffline(true)
  await page.reload()
  await verifierEcrans(page)
})
