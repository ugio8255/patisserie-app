// Préparation commune des parcours : un navigateur par fichier, une page neuve par test.
import { after, afterEach, before, beforeEach } from 'node:test'
import assert from 'node:assert/strict'
import { MOBILE, net, ouvrirNavigateur, servir } from '../outils.js'

export let page, site
let navigateur, erreurs
/** dossier : « dist-essai » (données de test) ou « dist » (version à publier). */
export function preparer(dossier, port) {
  before(async () => {
    navigateur = await ouvrirNavigateur()
    site = await servir(dossier, port)
  })
  after(async () => { await navigateur.close(); await site.fermer().catch(() => {}) })
  beforeEach(async () => {
    page = await (await navigateur.newContext({ ...MOBILE, permissions: ['clipboard-read', 'clipboard-write'] })).newPage()
    page.setDefaultTimeout(5000)
    erreurs = []
    page.on('pageerror', (e) => erreurs.push(e.message))
    page.on('console', (m) => m.type() === 'error' && erreurs.push(m.text()))
  })
  afterEach(async () => { await page.context().close(); assert.deepEqual(erreurs, []) })
}

export const ouvrir = (chemin = '') => page.goto(`${site.url}${chemin}`)
export const cartes = () => page.locator('.cartes b').allTextContents()
export const bouton = (name) => page.getByRole('button', { name, exact: true })
export const coche = (name) => page.getByRole('checkbox', { name, exact: true })
export const ligne = async (nom) => net(await page.locator('.lignes li', { hasText: nom }).first().innerText())
export const onglet = (name) => page.getByRole('link', { name, exact: true }).click()
export const ajouterMoule = async (champs, options = {}) => {
  await bouton('Ajouter un moule').click()
  for (const [k, v] of Object.entries(options)) await page.getByLabel(k).selectOption(v)
  for (const [k, v] of Object.entries(champs)) await page.getByLabel(k, { exact: true }).fill(v)
  await bouton('Enregistrer').click()
}
