import assert from 'node:assert/strict'
import { chromium } from 'playwright-core'
import { preview } from 'vite'

// En intégration continue : le Chrome de la machine. Ailleurs : celui de Playwright.
export const ouvrirNavigateur = () => chromium.launch({ channel: process.env.CI ? 'chrome' : undefined })
export const MOBILE = { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true, locale: 'fr-FR', acceptDownloads: true }
export const net = (t) => t.replace(/[\s\u00a0\u202f]+/g, ' ').trim()

export async function servir(outDir, port) {
  const s = await preview({ build: { outDir }, preview: { port, strictPort: true, host: '127.0.0.1' }, logLevel: 'error' })
  return { url: `http://127.0.0.1:${port}/`, fermer: () => new Promise((ok) => { s.httpServer.close(ok); s.httpServer.closeAllConnections() }) }
}

/** Version sans recette : toutes les catégories « à venir », aucun écran ne montre de recette. */
export async function verifierSansRecette(page, adresse, categories) {
  await page.goto(adresse)
  await page.locator('main h2').first().waitFor()
  assert.deepEqual(await page.locator('.a-venir h2').allTextContents(), categories.map((c) => c.nom))
  assert.equal(await page.getByText('Recettes à venir', { exact: true }).count(), categories.length)
  for (const ecran of ['recettes', 'restes', 'courses', 'aide']) {
    await page.goto(`${adresse}#/${ecran}`)
    await page.locator('nav [aria-current]').waitFor()
    assert.equal(await page.locator('.cartes li, a[href^="#/recette/"]').count(), 0, ecran)
  }
  assert.deepEqual(await page.locator('nav a').allTextContents(), ['Recettes', 'Restes du frigo', 'Liste de courses', 'Aide et sources'])
  await page.goto(`${adresse}#/recettes`)
  assert.equal(await page.getByRole('button', { name: /Importer|Exporter/ }).count() + await page.locator('input[type=file]').count(), 0, 'import et export absents de l’écran principal')
}

/** Manifest, icônes aux bonnes dimensions et service worker, tels que servis. */
export async function verifierPwa(page, adresse) {
  await page.goto(adresse)
  const lien = await page.locator('link[rel=manifest]').evaluate((l) => l.href)
  const rep = await page.request.get(lien)
  assert.equal(rep.status(), 200)
  const m = await rep.json()
  assert.equal(m.name, 'Pâtisserie')
  assert.equal(m.lang, 'fr')
  assert.equal(m.display, 'standalone')
  assert.equal(new URL(m.start_url, lien).href, adresse)
  assert.equal(new URL(m.scope, lien).href, adresse)
  for (const objet of ['any', 'maskable']) {
    assert.deepEqual(m.icons.filter((i) => i.purpose === objet).map((i) => i.sizes), ['192x192', '512x512'])
  }
  const apple = await page.locator('link[rel=apple-touch-icon]').evaluate((l) => l.href)
  for (const [src, taille] of [...m.icons.map((i) => [new URL(i.src, lien).href, i.sizes]), [apple, '180x180']]) {
    const r = await page.request.get(src)
    assert.equal(r.status(), 200, src)
    const png = await r.body()
    assert.equal(`${png.readUInt32BE(16)}x${png.readUInt32BE(20)}`, taille, src)
  }
  const sw = await page.evaluate(async () => {
    const r = await navigator.serviceWorker.ready
    return { portee: r.scope, script: r.active.scriptURL }
  })
  assert.deepEqual(sw, { portee: adresse, script: `${adresse}sw.js` })
  // Critères d'installation évalués par Chrome lui-même.
  const cdp = await page.context().newCDPSession(page)
  const { installabilityErrors } = await cdp.send('Page.getInstallabilityErrors')
  assert.deepEqual(installabilityErrors.filter((e) => e.errorId !== 'in-incognito'), [])
}

/** Hors ligne, après rechargement : chaque écran s'ouvre encore. */
export async function verifierEcrans(page) {
  for (const [onglet, repere] of [['Restes du frigo', 'Ce que vous avez'], ['Liste de courses', 'Recettes choisies'], ['Aide et sources', 'Recalcul des portions'], ['Recettes', 'Pâtes de base']]) {
    await page.getByRole('link', { name: onglet, exact: true }).click()
    await page.getByRole('heading', { name: repere }).waitFor()
  }
}
