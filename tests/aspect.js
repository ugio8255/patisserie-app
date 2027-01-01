// Contrôle de l'aspect, en local comme sur le site publié : contraste, zones tactiles, débordement.
import assert from 'node:assert/strict'
import { MOBILE } from './outils.js'

const ETAT = async (page, adresse) => { // des écrans remplis : courses, restes, moule, minuteur
  await page.goto(`${adresse}#/recette/genoise`)
  await page.getByRole('button', { name: 'Ajouter aux courses' }).click()
  await page.getByRole('button', { name: 'Favori : Génoise' }).click()
  await page.goto(`${adresse}#/courses`)
  await page.locator('.case').first().click()
  await page.goto(`${adresse}#/restes`)
  for (const nom of ['Lait', 'Œufs entiers']) await page.getByRole('checkbox', { name: nom, exact: true }).check()
  await page.goto(`${adresse}#/moules`)
  await page.getByRole('button', { name: 'Ajouter un moule' }).click()
  await page.getByLabel('Nom du moule').fill('Moule témoin')
  await page.getByLabel('Diamètre', { exact: false }).first().fill('20')
  await page.getByLabel('Hauteur', { exact: false }).first().fill('5')
  await page.getByRole('button', { name: 'Enregistrer' }).click()
  await page.getByText('Moule témoin').waitFor()
  await page.goto(`${adresse}#/patisserie/genoise`)
  for (let i = 0; i < 20 && !await page.getByRole('button', { name: 'Démarrer' }).count(); i++) await page.getByRole('button', { name: 'Suivant' }).click()
  await page.getByRole('button', { name: 'Démarrer' }).first().click()
  await page.locator('.barre-minuteurs').waitFor()
}

/** Dans la page : défauts visibles de l'écran affiché. */
const relever = (largeur) => {
  const defauts = []
  const rgba = (c) => { const [r, v, b, a = 1] = c.match(/[\d.]+/g).map(Number); return { c: [r, v, b], a } }
  const lum = ({ c }) => c.map((x) => x / 255).map((x) => (x <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4)).reduce((s, x, i) => s + x * [0.2126, 0.7152, 0.0722][i], 0)
  const fondDe = (e) => { for (; e; e = e.parentElement) { const f = rgba(getComputedStyle(e).backgroundColor); if (f.a === 1) return f } return { c: [255, 255, 255] } }
  const visible = (e) => { const b = e.getBoundingClientRect(); return b.width > 1 && b.height > 1 && e.checkVisibility() }
  const nommer = (e) => `${e.tagName.toLowerCase()}.${e.className} « ${e.textContent.trim().slice(0, 40)} »`
  if (document.documentElement.scrollWidth > largeur) defauts.push(`débordement ${document.documentElement.scrollWidth} > ${largeur}`)
  for (const e of document.querySelectorAll('#root *')) {
    if (!visible(e)) continue
    const s = getComputedStyle(e)
    const b = e.getBoundingClientRect()
    if (b.right > largeur + 1 || b.left < -1) defauts.push(`hors écran : ${nommer(e)}`)
    if (e.matches('a, button, select, summary, label:has(input), input:not([type=checkbox], [type=file])') && (b.height < 43.9 || b.width < 43.9)) defauts.push(`zone ${Math.round(b.width)} × ${Math.round(b.height)} : ${nommer(e)}`)
    const ecrit = [...e.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim()) || e.matches('select, input[type=text], input[type=search]')
    if (!ecrit || e.closest(':disabled')) continue
    const [l1, l2] = [lum(rgba(s.color)), lum(fondDe(e))].sort((x, y) => y - x)
    const taille = parseFloat(s.fontSize)
    const grand = taille >= 24 || (taille >= 18.66 && Number(s.fontWeight) >= 700)
    const ratio = (l1 + 0.05) / (l2 + 0.05)
    if (ratio < (grand ? 3 : 4.5)) defauts.push(`contraste ${ratio.toFixed(2)} : ${nommer(e)}`)
    if (taille < 14) defauts.push(`texte de ${taille} px : ${nommer(e)}`)
  }
  return defauts
}

/** Mode pâtisserie, petit téléphone : tous les minuteurs d'une étape visibles sans défiler. */
export async function verifierMinuteurs(navigateur, adresse, recettes) {
  const contexte = await navigateur.newContext({ ...MOBILE, viewport: { width: 360, height: 640 } })
  const page = await contexte.newPage()
  page.setDefaultTimeout(10000)
  await page.goto(adresse)
  const marges = []
  for (const r of recettes) {
    await page.evaluate((id) => { location.hash = `#/patisserie/${id}` }, r.id)
    for (let n = 1; n <= r.etapes.length; n++) {
      await page.getByText(`Étape ${n} sur ${r.etapes.length} `).waitFor()
      const m = await page.evaluate(() => [...document.querySelectorAll('.minuteur')].map((x) => document.querySelector('.commandes').getBoundingClientRect().top - x.getBoundingClientRect().bottom))
      if (m.length) marges.push([Math.round(Math.min(...m)), `${r.id}, étape ${n}`])
      if (n < r.etapes.length) await page.getByRole('button', { name: 'Suivant' }).click()
    }
  }
  await contexte.close()
  return marges.sort((a, b) => a[0] - b[0])
}

/** Tous les écrans et toutes les fiches, dans un mode de couleur et une largeur. */
export async function verifierAspect(navigateur, adresse, ids, colorScheme, width) {
  const contexte = await navigateur.newContext({ ...MOBILE, viewport: { width, height: 800 }, colorScheme })
  const page = await contexte.newPage()
  page.setDefaultTimeout(10000)
  await ETAT(page, adresse)
  assert.equal(await page.evaluate(() => getComputedStyle(document.body).backgroundColor), 'rgb(247, 227, 234)', 'aspect forcé, quel que soit le thème du téléphone')
  assert.deepEqual(await page.locator('header').evaluate((e) => [getComputedStyle(e).backgroundColor, getComputedStyle(e.firstChild).color, Math.round(e.getBoundingClientRect().width)]), ['rgb(201, 79, 109)', 'rgb(255, 255, 255)', width], 'bandeau')
  const defauts = []
  for (const r of ['recettes', 'restes', 'courses', 'aide', 'moules', 'patisserie/genoise', ...ids.map((id) => `recette/${id}`)]) {
    await page.evaluate((h) => { location.hash = `#/${h}` }, r)
    await page.evaluate(() => new Promise((ok) => requestAnimationFrame(() => requestAnimationFrame(ok))))
    if (r === 'recettes') await page.locator('summary').click()
    if (r.startsWith('recette/')) await page.getByRole('link', { name: 'Mode pâtisserie' }).waitFor()
    defauts.push(...(await page.evaluate(relever, width)).map((d) => `${r} : ${d}`))
  }
  assert.deepEqual(defauts, [])
  assert.equal(await page.locator('meta[name=theme-color]').getAttribute('content'), '#c94f6d')
  const m = await (await page.request.get(`${adresse}manifest.webmanifest`)).json()
  assert.deepEqual([m.theme_color, m.background_color], ['#c94f6d', '#f7e3ea'])
  await contexte.close()
}
