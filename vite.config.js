import { execSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import { readdirSync, readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Génère dist/sw.js à partir de src/sw.js, avec la liste des fichiers à garder
// hors ligne et une version qui change dès que l'un d'eux change.
function serviceWorker() {
  return {
    name: 'service-worker',
    apply: 'build',
    enforce: 'post',
    generateBundle: {
      order: 'post',
      handler(_, bundle) {
        const modele = readFileSync('src/sw.js', 'utf8')
        const empreinte = createHash('sha256').update(modele)
        const publics = readdirSync('public')
        for (const f of publics) empreinte.update(f).update(readFileSync(`public/${f}`))
        const produits = Object.values(bundle)
        for (const f of produits) empreinte.update(f.fileName).update(f.type === 'chunk' ? f.code : f.source)
        const fichiers = ['./', ...publics, ...produits.map((f) => f.fileName).filter((f) => f !== 'index.html')]
        this.emitFile({
          type: 'asset',
          fileName: 'sw.js',
          source: modele
            .replace('__VERSION__', empreinte.digest('hex').slice(0, 12))
            .replace('__FICHIERS__', JSON.stringify(fichiers)),
        })
      },
    },
  }
}

// Marqueur de version, visible dans l'app et dans le HTML servi.
function version() {
  const { version: v } = JSON.parse(readFileSync('package.json', 'utf8'))
  let commit = process.env.GITHUB_SHA
  try {
    commit ??= execSync('git rev-parse HEAD', { stdio: ['ignore', 'pipe', 'ignore'] }).toString()
  } catch { /* hors dépôt git */ }
  return commit ? `${v} (${commit.slice(0, 7)})` : v
}
const VERSION = version()
const balise = {
  name: 'marqueur-version',
  transformIndexHtml: () => [{ tag: 'meta', attrs: { name: 'version', content: VERSION }, injectTo: 'head' }],
}

// Chemins relatifs : l'app fonctionne aussi sous /patisserie-app/ (GitHub Pages).
export default defineConfig(({ mode }) => ({
  base: './',
  define: { __APP_VERSION__: JSON.stringify(VERSION) },
  plugins: [react(), balise, serviceWorker()],
  // Mode « essai » : données génériques des tests, jamais dans la version publiée.
  resolve: { alias: mode !== 'essai' ? [] : [
    { find: /^\.\.?\/donnees\/recettes\/index\.js$/, replacement: resolve('tests/fixtures/recettes.js') },
  ] },
}))
