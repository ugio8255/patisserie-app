// Liste de courses : une ligne par produit, par rayon, quantités additionnées.
import { PRODUITS } from '../donnees/produits.js'
import { RAYONS, UNITES } from '../donnees/referentiels.js'
import { fmtN, fmtQuantite, net } from './format.js'
import { recalculer } from './recalcul.js'

const BASE = { masse: 'g', volume: 'ml', cuillere: 'cac' }
const exact = (n, unite) => fmtQuantite({ min: n, max: n, unite })
const lire = (unite, n) => (unite === 'cac' && n >= 3 && n % 1.5 === 0 ? exact(n / 3, 'cas') : exact(n, unite))

/** selection : [{ r, f }]. Une fourchette compte pour son maximum : mieux vaut en avoir assez. */
export function composerListe(selection) {
  const articles = new Map()
  for (const { r, f } of selection) {
    const separes = { blanc: 0, jaune: 0 } // pour cette recette : un même œuf donne son blanc et son jaune
    for (const ing of r.ingredients) {
      const p = PRODUITS[ing.produit]
      if (p.achat === false) continue
      const cle = p.oeuf ? 'oeufs' : ing.produit
      const a = articles.get(cle) ?? { cle, nom: p.oeuf ? 'Œufs' : p.achat ?? p.nom, rayon: p.rayon, facultatif: true, totaux: {}, mesures: new Set(), blanc: 0, jaune: 0 }
      articles.set(cle, a)
      a.facultatif &&= !!ing.facultatif
      const { quantite: q } = ing.achatPieces ? { quantite: { max: ing.achatPieces, unite: 'piece' } } : recalculer(ing, f) // un citron suffit pour son jus à la cuillère
      if (!q) { a.mesures.add(ing.mesure); continue }
      const u = UNITES[q.unite]
      const separe = p.oeuf && p.oeuf !== 'entier'
      if (separe && q.unite === 'piece') { separes[p.oeuf] += q.max; a[p.oeuf] += q.max; continue }
      const unite = `${BASE[u.famille] ?? q.unite}${separe ? `|${p.nom.toLowerCase()}` : ''}`
      a.totaux[unite] = net((a.totaux[unite] ?? 0) + q.max * (u.facteur ?? 1))
    }
    const oeufs = Math.max(separes.blanc, separes.jaune)
    if (oeufs) { const t = articles.get('oeufs').totaux; t.piece = (t.piece ?? 0) + oeufs }
  }
  const lignes = [...articles.values()].map(({ totaux, mesures, blanc, jaune, ...a }) => ({
    ...a,
    quantite: [...Object.entries(totaux).map(([cle, n]) => {
      const [unite, nom] = cle.split('|')
      return lire(unite, unite === 'piece' ? Math.ceil(n) : n) // un demi-citron ne s'achète pas
        + (nom ? ` de ${nom}` : '')
    }), ...mesures].join(' + '),
    detail: [blanc && `${fmtN(blanc)} blanc${blanc > 1 ? 's' : ''}`, jaune && `${fmtN(jaune)} jaune${jaune > 1 ? 's' : ''}`].filter(Boolean).join(' et '),
  }))
  return RAYONS
    .map((r) => ({ ...r, articles: lignes.filter((l) => l.rayon === r.id).sort((a, b) => a.nom.localeCompare(b.nom, 'fr')) }))
    .filter((r) => r.articles.length)
}

/** Une case cochée ne vaut que pour la quantité affichée alors : si elle change, l'article revient à acheter. */
export const estCoche = (coches, a) => coches[a.cle] === a.quantite

export const exporterTexte = (rayons, coches = {}) => ['Liste de courses', ...rayons.flatMap((r) => [
  '', r.nom, ...r.articles.map((a) => `${estCoche(coches, a) ? '[x]' : '[ ]'} ${a.nom} : ${a.quantite}${a.detail ? ` (pour ${a.detail})` : ''}${a.facultatif ? ' (facultatif)' : ''}`),
])].join('\n') + '\n'
