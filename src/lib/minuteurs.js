// Un minuteur garde son heure de fin : il reste juste après un rechargement ou une mise en veille.
export const lancer = (m, maintenant) => ({ nom: m.nom, duree: m.duree, fin: maintenant + (m.reste ?? m.duree) * 1000 })
export const suspendre = (m, maintenant) => ({ nom: m.nom, duree: m.duree, reste: restant(m, maintenant) })
export const restant = (m, maintenant) => (m.fin != null ? Math.max(0, (m.fin - maintenant) / 1000) : m.reste ?? m.duree)
export const enMarche = (m) => m.fin != null
export const termine = (m, maintenant) => enMarche(m) && m.fin <= maintenant
