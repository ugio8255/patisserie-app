// Aspect de la version à publier, dans les deux modes et sur petit téléphone.
import test, { after, before, describe } from 'node:test'
import { RECETTES } from '../../src/donnees/recettes/index.js'
import { verifierAspect } from '../aspect.js'
import { ouvrirNavigateur, servir } from '../outils.js'

let site, navigateur
before(async () => { [site, navigateur] = await Promise.all([servir('dist', 4495), ouvrirNavigateur()]) })
after(async () => { await navigateur.close(); await site.fermer() })
describe('aspect', { concurrency: 2 }, () => {
  for (const [mode, nom] of [['light', 'clair'], ['dark', 'sombre']]) {
    for (const largeur of [320, 390]) {
      test(`aspect : mode ${nom}, ${largeur} px, contraste, zones tactiles, aucun débordement`, () => verifierAspect(navigateur, site.url, RECETTES.map((r) => r.id), mode, largeur))
    }
  }
})
