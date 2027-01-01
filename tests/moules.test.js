import test from 'node:test'
import assert from 'node:assert/strict'
import { RECETTES } from './fixtures/recettes.js'
import { composerMenu } from '../src/lib/recettes.js'
import { appliquerReglage } from '../src/lib/recalcul.js'
import { defautsMoule, nettoyerMoule, passerAuMoule, surfaceDe, volumeDe } from '../src/lib/moules.js'

const MENU = composerMenu(RECETTES)
const moule = (v) => ({ id: 'm', nom: 'Essai', forme: 'rond', hauteur: 5, fondAmovible: false, ...v })
const pres = (a, b) => assert.ok(Math.abs(a - b) < 1e-6, `${a} ≠ ${b}`)
const ref = moule({ diametre: 20 })

test('surface et volume de chaque forme', () => {
  pres(surfaceDe(ref), Math.PI * 100)
  pres(volumeDe(ref), Math.PI * 500)
  pres(volumeDe({ ...ref, volume: 1400 }), 1400)
  pres(surfaceDe(moule({ forme: 'carre', cote: 20 })), 400)
  pres(volumeDe(moule({ forme: 'rectangle', longueur: 25, largeur: 10, hauteur: 8 })), 2000)
  pres(surfaceDe(moule({ forme: 'couronne', diametre: 20, trou: 10 })), Math.PI * 75)
  pres(surfaceDe(moule({ forme: 'empreintes', diametre: 10, nombre: 4 })), Math.PI * 100)
})

test('par surface : même épaisseur, débordement et formes signalés', () => {
  const p = passerAuMoule(ref, moule({ diametre: 30, hauteur: 3 }), 'surface')
  pres(p.f, 2.25)
  pres(p.epaisseur, 1)
  assert.match(p.avis.join(' '), /déborder/)
  assert.doesNotMatch(p.avis.join(' '), /Épaisseur/)
  assert.match(passerAuMoule(ref, moule({ forme: 'carre', cote: 20 }), 'surface').avis.join(' '), /forme change/)
})

test('par volume : avertissement quand l\'épaisseur change', () => {
  const haut = passerAuMoule(ref, moule({ diametre: 20, hauteur: 7.5 }), 'volume')
  pres(haut.f, 1.5)
  assert.match(haut.avis.join(' '), /augmentée d'environ 50 %.*plus longue/)
  assert.match(passerAuMoule(ref, moule({ diametre: 20, hauteur: 4 }), 'volume').avis.join(' '), /réduite d'environ 20 %.*plus courte/)
  assert.deepEqual(passerAuMoule(ref, moule({ diametre: 24 }), 'volume').avis, []) // même hauteur, même forme
  assert.match(passerAuMoule(ref, moule({ forme: 'autre', volume: 1500 }), 'volume').avis.join(' '), /Épaisseur impossible à comparer/)
})

test('calcul impossible : dit, et quantités de référence gardées', () => {
  const libre = moule({ forme: 'autre', volume: 1500 })
  const r = appliquerReglage(MENU.find((x) => x.id === 'essai-tarte'), { moule: 'm' }, [libre])
  assert.match(r.passage.erreur, /dimensions du moule/)
  assert.equal(r.f, 1)
})

test('réglage par moule, moule disparu : retour à la référence', () => {
  const a = MENU.find((x) => x.id === 'essai-alpha')
  const r = appliquerReglage(a, { moule: 'm' }, [moule({ diametre: 20, hauteur: 10 })])
  pres(r.f, 2)
  pres(r.portions, 16)
  assert.equal(appliquerReglage(a, { moule: 'm' }, []).f, 1)
})

test('contrôle des moules saisis', () => {
  assert.deepEqual(defautsMoule(ref), [])
  for (const v of [{ nom: ' ' }, { diametre: 0 }, { diametre: NaN }, { hauteur: undefined }, { forme: 'inconnue' }, { fondAmovible: undefined }, { volume: -1 },
    { forme: 'couronne', trou: 20 }, { forme: 'empreintes', nombre: 2.5 }, { forme: 'autre' }]) assert.ok(defautsMoule({ ...ref, ...v }).length, JSON.stringify(v))
  assert.deepEqual(nettoyerMoule({ ...ref, cote: 3, intrus: 1 }), ref)
})
