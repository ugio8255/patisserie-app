// Saisons : valeurs écrites à la main, filtre avec un mois forcé.
import test from 'node:test'
import assert from 'node:assert/strict'
import { FRAIS, MOIS_PRODUITS } from '../src/donnees/saisons.js'
import { RECETTES } from '../src/donnees/recettes/index.js'
import { SOURCES } from '../src/donnees/sources.js'
import { MENU } from '../src/menu.js'
import { depart, reparer } from '../src/lib/etat.js'
import { filtrer } from '../src/lib/recettes.js'
import { ecrireMois, moisDe, saisonDe, touteLAnnee } from '../src/lib/saisons.js'
import { SAISONS } from './attendus.js'

const noms = (mois, f = {}) => filtrer(MENU, { saison: true, mois, ...f }).filter((r) => !touteLAnnee(r)).map((r) => r.nom)

test('chaque recette a une saison déclarée, avec des produits qu\'elle utilise', () => {
  assert.deepEqual(Object.keys(FRAIS), RECETTES.map((r) => r.id))
  for (const r of MENU) {
    for (const p of FRAIS[r.id]) assert.ok(MOIS_PRODUITS[p] && r.ingredients.some((i) => i.produit === p && !i.facultatif), `${r.id} : ${p}`)
    assert.ok(saisonDe(r).length, r.id)
  }
})

test('saison de chaque recette', () => {
  for (const r of MENU) assert.equal(ecrireMois(saisonDe(r)), SAISONS[r.id] ?? 'Toute l\'année', r.id)
  assert.equal(MENU.filter((r) => !touteLAnnee(r)).length, Object.keys(SAISONS).length)
})

test('filtre : les douze mois forcés', () => {
  const pommes = ['Tarte aux pommes', 'Crumble aux pommes', 'Tarte Tatin']
  const attendus = { 1: 11, 2: 11, 3: 8, 4: 3, 5: 2, 6: 4, 7: 4, 8: 5, 9: 4, 10: 4, 11: 4, 12: 4 }
  for (const [mois, n] of Object.entries(attendus)) assert.equal(noms(Number(mois)).length, n, `mois ${mois}`)
  assert.deepEqual(noms(10).map((n) => pommes.some((p) => n.startsWith(p))), [true, true, true, false]) // puis la tarte aux poires
  const annee = MENU.filter(touteLAnnee).length
  for (let m = 1; m <= 12; m++) assert.equal(filtrer(MENU, { saison: true, mois: m }).length, annee + attendus[m])
  assert.equal(filtrer(MENU, { mois: 1 }).length, MENU.length) // sans le filtre, le mois ne change rien
})

test('filtre combiné avec la recherche et une catégorie', () => {
  assert.equal(filtrer(MENU, { saison: true, mois: 6, recherche: 'pommes' }).length, 0)
  assert.equal(noms(10, { recherche: 'pommes' }).length, 3)
  assert.ok(noms(10, { categorie: 'tartes' }).length > 0)
  for (const r of filtrer(MENU, { saison: true, mois: 10, categorie: 'tartes' })) assert.ok(r.categories.includes('tartes'))
})

test('écriture des mois et mois du téléphone', () => {
  assert.equal(ecrireMois([1, 2, 11, 12]), 'novembre à février')
  assert.equal(ecrireMois([1, 12]), 'décembre et janvier')
  assert.equal(ecrireMois([5, 9]), 'mai, septembre')
  assert.equal(moisDe(new Date(2027, 0, 31, 23, 59)), 1)
  assert.equal(moisDe(new Date(2027, 1, 1)), 2)
})

test('filtre gardé sur l\'appareil, éteint par défaut ; sources officielles', () => {
  assert.equal(depart().filtres.saison, false)
  assert.equal(reparer({ filtres: { saison: true } }).filtres.saison, true)
  assert.equal(reparer({ filtres: { saison: 'oui' } }).filtres.saison, false)
  for (const url of ['https://impactco2.fr/outils/fruitsetlegumes', 'https://agriculture.gouv.fr/panier-de-saison-les-produits-de-lhiver']) assert.ok(SOURCES.some((s) => s.url === url))
})
