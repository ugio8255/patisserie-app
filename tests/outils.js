import test, { after, before, describe } from 'node:test'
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

/** Toutes les catégories, exactement les recettes attendues, « à venir » ailleurs, import et export hors de l'accueil. */
export async function verifierMenu(page, adresse, categories, attendus) {
  await page.goto(adresse)
  await page.locator('main h2').first().waitFor()
  assert.deepEqual(await page.locator('main h2').allTextContents(), categories.map((c) => c.nom))
  for (const c of categories) {
    const section = page.locator('main section', { has: page.getByRole('heading', { name: c.nom, exact: true }) })
    const noms = attendus.filter((a) => a.categorie === c.nom).map((a) => a.nom)
    assert.deepEqual(await section.locator('.cartes b').allTextContents(), noms, c.nom)
    assert.equal(await section.getByText('Recettes à venir', { exact: true }).count(), noms.length ? 0 : 1, c.nom)
  }
  assert.deepEqual(await page.locator('nav a').allTextContents(), ['Recettes', 'Restes du frigo', 'Liste de courses', 'Aide et sources'])
  assert.equal(await page.getByRole('button', { name: /Importer|Exporter/ }).count() + await page.locator('input[type=file]').count(), 0, 'import et export absents de l’écran principal')
}

const lireLignes = async (page, zone) => (await page.locator(zone).evaluateAll((l) => l.map((e) => [e.querySelector(':scope > span').firstChild.textContent, e.querySelector(':scope > b').textContent]))).map((x) => x.map(net))

/** Parcours complet d'une recette (tests/attendus.js), en local comme sur le site publié. */
export async function verifierRecette(page, adresse, a) {
  const bouton = (name) => page.getByRole('button', { name, exact: true })
  await page.goto(adresse)
  await page.getByRole('searchbox').fill(a.nom)
  await page.locator('.cartes b', { hasText: a.nom }).first().click()
  await page.getByRole('heading', { name: 'Ingrédients', exact: true }).waitFor()
  const quantite = async () => Number(net(await page.locator('.portions output').innerText()).replace(/\D/g, ''))
  const durees = async () => (await page.locator('.duree').allInnerTexts()).map((t) => net(t).replace(' · à surveiller', ''))
  const reference = await durees()
  for (const rang of [0, 1, 2]) {
    for (let i = 0; await quantite() !== a.tailles[rang]; i++) {
      assert.ok(i < 60, 'taille atteignable')
      await bouton(`${await quantite() > a.tailles[rang] ? 'Diminuer' : 'Augmenter'} : Portions`).click()
    }
    assert.deepEqual(await lireLignes(page, '.lignes li'), Object.entries(a.quantites).map(([nom, q]) => [nom.replace(/ \(.*/, ''), q[rang]]), `pour ${a.tailles[rang]}`)
    assert.deepEqual(await durees(), reference, 'durées inchangées')
  }
  await bouton('Revenir à la référence').click()
  const main = net(await page.locator('main').innerText())
  assert.ok(main.includes(`Total ${a.temps}`), `total : ${a.temps}`)
  for (const motif of [...a.textes, ...(a.ou ? [a.ou] : [])]) assert.match(main, motif)
  assert.deepEqual(await page.locator('main a[href^="https://"]').evaluateAll((l) => l.map((x) => x.href)), a.sources)

  await page.getByRole('link', { name: 'Mode pâtisserie' }).click()
  const vus = new Set()
  for (const [i, chronos] of a.etapes.entries()) {
    await page.getByText(`Étape ${i + 1} sur ${a.etapes.length}`).waitFor()
    assert.deepEqual(await page.locator('.chrono').allTextContents(), chronos, `étape ${i + 1}`)
    for (const [nom] of await lireLignes(page, '.etape .ligne')) vus.add(nom)
    for (const [k, depart] of chronos.entries()) {
      const minuteur = page.locator('.minuteur').nth(k)
      await minuteur.getByRole('button', { name: 'Démarrer' }).click()
      await page.waitForFunction(([n, t]) => document.querySelectorAll('.chrono')[n].textContent !== t, [k, depart])
      await minuteur.getByRole('button', { name: 'Remettre à zéro' }).click()
    }
    await bouton(i < a.etapes.length - 1 ? 'Suivant' : 'Terminer').click()
  }
  assert.deepEqual([...vus].sort(), [...new Set(Object.keys(a.quantites).map((n) => n.replace(/ \(.*/, '')))].sort(), 'chaque ingrédient est rappelé à une étape')

  await bouton('Ajouter aux courses').click()
  await page.getByRole('link', { name: 'Voir la liste de courses' }).click()
  await page.locator('.case').first().waitFor()
  assert.deepEqual((await page.locator('.case').allInnerTexts()).map(net), a.courses)
}

/** Un test par recette, plusieurs à la fois, chacun dans un contexte neuf. adresse : fonction, connue après la préparation. */
export function parcourirRecettes(attendus, adresse, intitule) {
  describe(intitule, { concurrency: 3 }, () => {
    let navigateur
    before(async () => { navigateur = await ouvrirNavigateur() })
    after(() => navigateur?.close())
    for (const a of attendus) {
      test(`${intitule} : ${a.nom}`, async () => {
        const contexte = await navigateur.newContext(MOBILE)
        const page = await contexte.newPage()
        page.setDefaultTimeout(10000)
        const erreurs = []
        page.on('pageerror', (e) => erreurs.push(e.message))
        await verifierRecette(page, adresse(), a)
        assert.deepEqual(erreurs, [])
        await contexte.close()
      })
    }
  })
}

/** Lait + œufs : recettes attendues, dans l'ordre, avec les manquants exacts. */
export async function verifierRestes(page, adresse, attendus, seuls) {
  await page.goto(`${adresse}#/restes`)
  await page.getByRole('checkbox', { name: 'Lait', exact: true }).check()
  await page.getByRole('checkbox', { name: 'Œufs entiers', exact: true }).check()
  const comparer = async (recettes) => {
    const lu = await page.locator('.cartes a').evaluateAll((l) => l.map((e) => [e.querySelector('b').textContent, e.querySelector('small').textContent]))
    assert.deepEqual(lu, recettes.map(([nom, m]) => [nom, m.length ? `Il vous manque : ${m.join(', ')}` : 'Vous avez tout']))
  }
  await comparer(attendus)
  const genoise = net(await page.locator('.cartes li', { hasText: 'Génoise' }).innerText())
  assert.match(genoise, /Facultatif : Beurre Pour graisser le moule : Beurre/)
  assert.match(net(await page.locator('.cartes li', { hasText: 'Crème pâtissière' }).innerText()), /Facultatif : Beurre/)
  await page.getByRole('button', { name: 'Tout décocher' }).click()
  assert.equal(await page.locator('.cartes li').count(), 0)
  for (const [nom, recettes] of seuls.map(([, ...x]) => x)) {
    await page.getByRole('checkbox', { name: nom, exact: true }).check()
    await comparer(recettes)
    await page.getByRole('button', { name: 'Tout décocher' }).click()
  }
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

/** Date du téléphone forcée : filtre de saison, recherche, catégorie, puis la ligne « Saison » de chaque fiche. */
export async function verifierSaisons(navigateur, adresse, attendus, saisons) {
  const contexte = await navigateur.newContext(MOBILE)
  const page = await contexte.newPage()
  page.setDefaultTimeout(10000)
  const ids = () => page.locator('.cartes a').evaluateAll((l) => l.map((e) => e.getAttribute('href').split('/').at(-1)))
  const duMois = { 1: ['tarte-aux-pommes', 'mousse-au-citron', 'crumble-aux-pommes', 'tarte-tatin', 'tarte-poires-amandes', 'tarte-citron', 'orangettes-chocolat', 'crepes-suzette', 'bugnes-lyonnaises', 'beignets-carnaval', 'panna-cotta-agrumes'], 6: ['clafoutis-cerises', 'fraisier', 'bavarois-fruits-rouges', 'tiramisu-fraises'], 10: ['tarte-aux-pommes', 'crumble-aux-pommes', 'tarte-tatin', 'tarte-poires-amandes'], 11: ['tarte-aux-pommes', 'crumble-aux-pommes', 'tarte-tatin', 'tarte-poires-amandes', 'papassini', 'mostaccioli-oristano'] }
  const annee = attendus.map((a) => a.id).filter((id) => !saisons[id])
  const filtre = page.getByRole('checkbox', { name: 'De saison ce mois-ci', exact: true })
  for (const [mois, nom] of [[1, 'janvier'], [6, 'juin'], [10, 'octobre'], [11, 'novembre']]) {
    await page.clock.setFixedTime(new Date(2027, mois - 1, 15, 12))
    await page.goto('about:blank')
    await page.goto(`${adresse}#/recettes`)
    await page.getByText(`Saison : ${nom}`, { exact: true }).waitFor()
    await filtre.check()
    assert.deepEqual(await page.locator('main h2').allTextContents(), [`De saison en ${nom}`, 'Toute l\'année'])
    assert.deepEqual(await ids(), [...duMois[mois], ...annee], nom)
    assert.ok((await page.locator('.pastilles span', { hasText: 'De saison' }).boundingBox()).height >= 44)
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth), 0)
  }
  await page.getByRole('searchbox').fill('pommes')
  assert.deepEqual(await ids(), duMois[10].slice(0, 3))
  await page.getByLabel('Catégorie').selectOption('Fêtes')
  await page.getByText('Aucune recette ne correspond.').waitFor()
  await page.getByRole('button', { name: 'Effacer les filtres' }).click()
  assert.equal(await filtre.isChecked(), false)
  for (const { id } of attendus) {
    await page.evaluate((x) => { location.hash = `#/recette/${x}` }, id)
    await page.getByRole('heading', { level: 1, name: attendus.find((a) => a.id === id).nom, exact: true }).waitFor()
    await page.getByText(`Saison : ${saisons[id] ?? 'Toute l\'année'}`, { exact: true }).waitFor()
  }
  await contexte.close()
}
