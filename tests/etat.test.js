import test from 'node:test'
import assert from 'node:assert/strict'
import { depart, exporter, exporterMoules, importer, importerMoules, reparer, retirerMoule } from '../src/lib/etat.js'
import { enMarche, lancer, restant, suspendre, termine } from '../src/lib/minuteurs.js'

const M = { id: 'm1', nom: 'Essai', forme: 'rond', diametre: 20, hauteur: 5, fondAmovible: true }
const plein = () => ({ ...depart(), favoris: ['a'], moules: [M], reglages: { a: { moule: 'm1' }, b: { portions: 6 } },
  courses: { recettes: ['a', 'b'], coches: { lait: '1 l' } }, restes: { coches: ['lait'], libres: ['pain sec'] }, patisserie: { a: { etape: 2, coches: ['0:1'] } } })

test('rechargement : tout est repris, l\'illisible est écarté', () => {
  assert.deepEqual(reparer(JSON.parse(JSON.stringify(plein()))), plein())
  for (const x of [null, 3, 'x', [], {}]) assert.deepEqual(reparer(x), depart())
  const r = reparer({ ...plein(), moules: [M, { ...M, id: 'm2', diametre: -1 }, null], reglages: { a: { moule: 'absent' }, b: { portions: 0 }, c: { portions: 3 } }, favoris: [1, 'a', 'a'] })
  assert.deepEqual([r.moules, r.reglages, r.favoris], [[M], { c: { portions: 3 } }, ['a']])
})

test('favoris et liste : aller-retour sans écraser', () => {
  const fichier = exporter(plein())
  assert.doesNotMatch(fichier, /diametre/)
  const { etat, ...bilan } = importer({ ...depart(), favoris: ['z'], reglages: { b: { portions: 2 } } }, fichier)
  assert.deepEqual(bilan, { favorisAjoutes: 1, recettesAjoutees: 2, sansMoule: 1 })
  assert.deepEqual([etat.favoris, etat.reglages, etat.courses], [['z', 'a'], { b: { portions: 2 } }, plein().courses])
  assert.deepEqual(importer({ ...depart(), moules: [M] }, fichier).etat.reglages, plein().reglages)
})

test('moules : aller-retour, doublons ignorés, identifiant en conflit renouvelé', () => {
  const fichier = exporterMoules(plein())
  assert.deepEqual(importerMoules(depart(), fichier).etat.moules, [M])
  const deja = importerMoules({ ...depart(), moules: [{ ...M, id: 'autre' }] }, fichier)
  assert.deepEqual([deja.ajoutes, deja.ignores], [0, 1])
  const conflit = importerMoules({ ...depart(), moules: [{ ...M, diametre: 26 }] }, fichier, () => 'neuf')
  assert.deepEqual(conflit.etat.moules.map((m) => [m.id, m.diametre]), [['m1', 26], ['neuf', 20]])
})

test('fichiers refusés avec un message clair', () => {
  for (const lire of [importer, importerMoules]) {
    assert.throws(() => lire(depart(), 'x'), /pas lisible/)
    assert.throws(() => lire(depart(), '{"format":"autre"}'), /pas une sauvegarde/)
  }
  assert.throws(() => importer(depart(), exporterMoules(plein())), /pas une sauvegarde/)
})

test('retirer un moule remet ses recettes à la référence', () => {
  assert.deepEqual(retirerMoule(plein(), 'm1'), { moules: [], reglages: { b: { portions: 6 } } })
})

test('minuteur : juste après une pause ou une mise en veille', () => {
  const m = lancer({ nom: 'x', duree: 60 }, 0)
  assert.equal(restant(m, 15000), 45)
  const p = suspendre(m, 15000)
  assert.equal(enMarche(p), false)
  assert.equal(restant(p, 999999), 45)
  assert.equal(termine(lancer(p, 100000), 144000), false)
  assert.equal(termine(lancer(p, 100000), 145000), true)
})
