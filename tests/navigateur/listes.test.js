// Restes, courses, sauvegardes et largeur d'écran, avec les données de test.
import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { net } from '../outils.js'
import { ajouterMoule, bouton, cartes, coche, onglet, ouvrir, page, site, preparer } from './commun.js'

preparer('dist-essai', 4492)

test('restes du frigo : lait + œufs, un, aucun, saisie, tout décocher, ouverture de la fiche', async () => {
  await ouvrir('#/restes')
  await page.getByText('Cocher au moins un ingrédient').waitFor()
  assert.equal(await page.locator('.cartes li').count(), 0)
  assert.equal(await page.getByRole('checkbox', { name: 'Sel' }).count(), 0)
  await coche('Lait').check()
  const resultats = async () => (await page.locator('.cartes li').allInnerTexts()).map(net)
  assert.deepEqual(await resultats(), ['Essai Lactée Il vous manque : Jaunes d\'œufs Facultatif, non coché : Framboises 4 h 25 · Moyenne'])
  await page.getByLabel('Saisir un ingrédient').fill('oeufs')
  await bouton('Ajouter').click()
  assert.ok(await coche('Œufs entiers').isChecked())
  assert.deepEqual(await resultats(), [
    'Essai Lactée Vous avez tout Œufs entiers à séparer Facultatif, non coché : Framboises 4 h 25 · Moyenne',
    'Essai Alpha Il vous manque : Beurre, Levure chimique 1 h à 1 h 05 · Facile',
    'Essai Tarte Il vous manque : Poudre d\'amandes, Sucre, Pommes Œufs entiers à séparer 1 h 10 · Facile'])
  assert.deepEqual(await page.locator('.contenu h2').allTextContents(), ['Faisable tout de suite', 'Il manque 2 ingrédients', 'Il manque 3 ingrédients'])
  await page.getByLabel('Saisir un ingrédient').fill('chocolat')
  await bouton('Ajouter').click()
  await page.getByText('est trop vague. Cocher plutôt : Chocolat noir.').waitFor()
  await page.getByLabel('Saisir un ingrédient').fill('pain sec')
  await bouton('Ajouter').click()
  await page.getByText('aucune recette présente ne l\'utilise').waitFor()
  await page.reload()
  assert.ok(await coche('pain sec').isChecked())
  assert.ok(await coche('Lait').isChecked())
  await page.getByText('Essai Lactée').click()
  await page.getByRole('heading', { name: 'Essai Lactée' }).waitFor()
  await onglet('Restes du frigo')
  await bouton('Tout décocher').click()
  assert.equal(await page.locator('.cartes li').count(), 0)
  assert.equal(await page.locator('input:checked').count(), 0)
  assert.ok(await bouton('Tout décocher').isDisabled())
})

test('courses : addition, cases, texte, rechargement', async () => {
  await ouvrir('#/courses')
  await page.getByLabel('Ajouter une recette').selectOption('Essai Lactée')
  await page.getByLabel('Ajouter une recette').selectOption('Essai Gélifiée')
  await page.getByLabel('Ajouter une recette').selectOption('Essai Alpha')
  const lait = page.locator('.case', { hasText: /^Lait/ })
  assert.equal(net(await lait.innerText()), 'Lait entier 800 ml')
  assert.equal(await page.locator('.case', { hasText: 'Eau' }).count(), 0)
  await lait.getByRole('checkbox').check()
  await page.reload()
  assert.ok(await lait.getByRole('checkbox').isChecked())
  await bouton('Copier la liste').click()
  await page.getByText('Liste copiée.').waitFor()
  assert.match(await page.evaluate(() => navigator.clipboard.readText()), /\[x\] Lait entier : 800\sml/)
  const [texte] = await Promise.all([page.waitForEvent('download'), bouton('Enregistrer en texte').click()])
  assert.match(readFileSync(await texte.path(), 'utf8'), /^Liste de courses\n/)
  await bouton('Augmenter : Portions : Essai Lactée').click()
  assert.equal(await lait.getByRole('checkbox').isChecked(), false) // quantité changée : à racheter
})

test('sauvegardes dans l\'Aide : favoris, liste et moules, sur un autre appareil', async () => {
  await ouvrir()
  await bouton('Favori : Essai Alpha').click()
  await page.goto(`${site.url}#/moules`)
  assert.equal(await page.locator('input[type=file]').count(), 0)
  await ajouterMoule({ 'Nom du moule': 'Haut essai', 'Diamètre (cm)': '20', 'Hauteur (cm)': '10' })
  await page.goto(`${site.url}#/recette/essai-alpha`)
  await page.getByLabel('Moule utilisé').selectOption('Haut essai')
  await bouton('Ajouter aux courses').click()
  await onglet('Aide et sources')
  await page.getByRole('heading', { name: 'Sauvegarde et transfert des moules' }).waitFor()
  const exporter = async (nom) => {
    const [f] = await Promise.all([page.waitForEvent('download'), bouton(nom).click()])
    return { name: f.suggestedFilename(), mimeType: 'application/json', buffer: readFileSync(await f.path()) }
  }
  const liste = await exporter('Exporter les favoris et la liste'), moules = await exporter('Exporter les moules')
  assert.deepEqual([liste.name, moules.name], ['patisserie-favoris-liste.json', 'patisserie-moules.json'])
  await page.evaluate(() => localStorage.clear())
  await page.goto('about:blank')
  await ouvrir('#/aide')
  assert.ok(await bouton('Exporter les moules').isDisabled())
  await page.getByLabel('Importer les moules').setInputFiles(liste)
  await page.getByText('Importation impossible').waitFor()
  await page.getByLabel('Importer les moules').setInputFiles(moules)
  await page.getByText('Moules ajoutés : 1.').waitFor()
  await page.getByLabel('Importer les favoris et la liste').setInputFiles(liste)
  await page.getByText('Favoris ajoutés : 1. Recettes ajoutées aux courses : 1.').waitFor()
  await onglet('Recettes')
  assert.equal(await bouton('Favori : Essai Alpha').getAttribute('aria-pressed'), 'true')
  await onglet('Liste de courses')
  assert.equal(net(await page.locator('.case', { hasText: 'Farine' }).innerText()), 'Farine de blé T45 ou T55 400 g')
})

test('aucun débordement horizontal, du petit téléphone à la tablette', async () => {
  for (const width of [320, 390, 768]) {
    await page.setViewportSize({ width, height: 800 })
    for (const ecran of ['recettes', 'recette/essai-alpha', 'recette/essai-gelifiee', 'patisserie/essai-alpha', 'restes', 'courses', 'moules', 'aide']) {
      await ouvrir(`#/${ecran}`)
      await page.locator('main > *').first().waitFor()
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth), 0, `${ecran} à ${width}`)
    }
  }
})
