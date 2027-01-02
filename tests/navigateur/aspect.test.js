// Aspect de la version à publier, que le téléphone soit en thème clair ou sombre, et sur petit téléphone.
import test, { after, before, describe } from 'node:test'
import { RECETTES } from '../../src/donnees/recettes/index.js'
import assert from 'node:assert/strict'
import { MENU } from '../../src/menu.js'
import { verifierAspect, verifierMinuteurs } from '../aspect.js'
import { ATTENDUS, SAISONS } from '../attendus.js'
import { ouvrirNavigateur, servir, verifierSaisons } from '../outils.js'

let site, navigateur
before(async () => { [site, navigateur] = await Promise.all([servir('dist', 4495), ouvrirNavigateur()]) })
after(async () => { await navigateur.close(); await site.fermer() })
describe('aspect', { concurrency: 2 }, () => {
  test('mode pâtisserie : minuteurs visibles sans défiler sur petit téléphone', async () => {
    assert.deepEqual((await verifierMinuteurs(navigateur, site.url, MENU)).filter(([m]) => m < 0), [])
  })
  test('saisons : filtre avec le mois forcé, recherche, catégorie, ligne sur chaque fiche', () => verifierSaisons(navigateur, site.url, ATTENDUS, SAISONS))
  for (const [mode, nom] of [['light', 'clair'], ['dark', 'sombre']]) {
    for (const largeur of [320, 390]) {
      test(`aspect : téléphone en thème ${nom}, ${largeur} px, contraste, zones tactiles, aucun débordement`, () => verifierAspect(navigateur, site.url, RECETTES.map((r) => r.id), mode, largeur))
    }
  }
})
