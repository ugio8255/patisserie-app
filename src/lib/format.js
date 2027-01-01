import { UNITES } from '../donnees/referentiels.js'

const nf = new Intl.NumberFormat('fr-FR', { maximumFractionDigits: 2 })
const FRACTIONS = { 0.25: '¼', 0.5: '½', 0.75: '¾' }

export const net = (x) => Math.round(x * 1e6) / 1e6
export const fmtN = (n) => nf.format(n)

function fmtNombre(n, unite) {
  const entier = Math.floor(n)
  const fraction = UNITES[unite]?.pas && FRACTIONS[net(n - entier)]
  return fraction ? `${entier ? `${fmtN(entier)} ` : ''}${fraction}` : fmtN(n)
}

/** Masse et volume : passe à l'unité supérieure à partir de 1000 g ou ml. */
function lisible({ min, max, unite }) {
  if (unite === 'l' && max < 1) return { min: min * 1000, max: max * 1000, unite: 'ml' }
  const grande = { g: 'kg', ml: 'l' }[unite]
  return grande && min >= 1000 ? { min: min / 1000, max: max / 1000, unite: grande } : { min, max, unite }
}

export function fmtQuantite(q) {
  if (!q) return ''
  const { min, max, unite } = lisible(q)
  const a = fmtNombre(min, unite), b = fmtNombre(max, unite)
  const u = UNITES[unite]
  const nom = u ? (max >= 2 && u.pluriel) || u.nom : unite
  return `${a === b ? a : `${a} à ${b}`}${nom ? ` ${nom}` : ''}`
}

export function fmtDuree(min) {
  if (min > 0 && min < 1) return `${Math.round(min * 60)} s`
  if (min < 10 && min % 1) return `${Math.floor(min)} min ${Math.round((min % 1) * 60)}`
  const m = Math.round(min)
  const h = Math.floor(m / 60)
  const reste = m % 60
  if (!h) return `${reste} min`
  return reste ? `${h} h ${String(reste).padStart(2, '0')}` : `${h} h`
}

/** Durée seule ou fourchette [min, max]. */
export const fmtPlage = (d) => (Array.isArray(d) && d[0] !== d[1] ? `${fmtDuree(d[0])} à ${fmtDuree(d[1])}` : fmtDuree([d].flat()[0]))

export function fmtChrono(secondes) {
  const s = Math.max(0, Math.ceil(secondes))
  const h = Math.floor(s / 3600)
  const mm = String(Math.floor(s / 60) % 60).padStart(2, '0')
  const ss = String(s % 60).padStart(2, '0')
  return h ? `${h}:${mm}:${ss}` : `${mm}:${ss}`
}
