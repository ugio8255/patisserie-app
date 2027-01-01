export const normaliser = (s) => s.toLowerCase().replace(/œ/g, 'oe').replace(/æ/g, 'ae')
  .normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, ' ').trim()

/** Mots au singulier, pour rapprocher « cerise » et « Cerises ». */
export const mots = (s) => normaliser(s).split(' ').filter(Boolean).map((m) => (m.length > 3 ? m.replace(/[sx]$/, '') : m))
export const nomDe = (liste, id) => liste.find((x) => x.id === id)?.nom
