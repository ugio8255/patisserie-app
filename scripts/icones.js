// Régénère les PNG à partir de public/icone.svg : npm run icones
import { readFileSync } from 'node:fs'
import { chromium } from 'playwright-core'

const svg = readFileSync('public/icone.svg', 'utf8')
const plein = svg.replace(' rx="14"', '') // fond jusqu'aux bords
// Masquable : le dessin tient dans le cercle central, le fond couvre tout.
const masque = plein.replace(/(<rect width="64"[^>]*>)([\s\S]*)<\/svg>/, '$1<g transform="translate(32 32) scale(.78) translate(-32 -33)">$2</g></svg>')

const navigateur = await chromium.launch()
for (const [nom, taille, dessin] of [
  ['icone-192', 192, svg], ['icone-512', 512, svg], ['icone-apple', 180, plein], ['icone-masque-192', 192, masque], ['icone-masque-512', 512, masque],
]) {
  const page = await navigateur.newPage({ viewport: { width: taille, height: taille } })
  await page.setContent(`<style>*{margin:0}svg{display:block;width:100vw;height:100vh}</style>${dessin}`)
  await page.screenshot({ path: `public/${nom}.png`, omitBackground: true })
  await page.close()
}
await navigateur.close()
