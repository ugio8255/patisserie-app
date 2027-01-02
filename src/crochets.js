import { useCallback, useEffect, useState, useSyncExternalStore } from 'react'
import { CLE, depart, reparer } from './lib/etat.js'
import { moisDe } from './lib/saisons.js'

function charger() {
  try {
    return reparer(JSON.parse(localStorage.getItem(CLE)))
  } catch {
    return depart() // stockage indisponible ou illisible
  }
}

export function useEtat() {
  const [etat, setEtat] = useState(charger)
  const [sauve, setSauve] = useState(true)
  useEffect(() => {
    try {
      localStorage.setItem(CLE, JSON.stringify(etat))
      setSauve(true)
    } catch {
      setSauve(false)
    }
  }, [etat])
  /** Valeurs à remplacer, ou fonction qui les calcule depuis l'état courant. */
  const maj = useCallback((v) => setEtat((e) => ({ ...e, ...(typeof v === 'function' ? v(e) : v) })), [])
  return { etat, maj, sauve }
}

// Adresses « #/ecran/recette » : le bouton Retour du téléphone fonctionne.
const suivre = (f) => {
  window.addEventListener('hashchange', f)
  return () => window.removeEventListener('hashchange', f)
}
export function useRoute() {
  const hash = useSyncExternalStore(suivre, () => window.location.hash)
  const [ecran = '', id = ''] = hash.replace(/^#\/?/, '').split('/')
  return { ecran: ecran || 'recettes', id }
}

// Une application installée reste ouverte des jours : le mois est relu à chaque retour au premier plan.
const suivreRetour = (f) => {
  document.addEventListener('visibilitychange', f)
  return () => document.removeEventListener('visibilitychange', f)
}
/** Mois courant du téléphone, de 1 à 12. */
export const useMois = () => useSyncExternalStore(suivreRetour, () => moisDe(new Date()))

/** Heure courante, rafraîchie seulement quand c'est utile. */
export function useMaintenant(actif) {
  const [t, setT] = useState(() => Date.now())
  useEffect(() => {
    if (!actif) return
    setT(Date.now())
    const i = setInterval(() => setT(Date.now()), 250)
    return () => clearInterval(i)
  }, [actif])
  return t
}

/** Garde l'écran allumé tant que le composant est affiché, si le navigateur le permet. */
export function useEcranAllume() {
  useEffect(() => {
    let verrou, fini = false
    const demander = async () => {
      if (document.visibilityState !== 'visible') return
      try {
        verrou = await navigator.wakeLock?.request('screen')
        if (fini) verrou?.release()
      } catch { /* refusé, par exemple en économie d'énergie */ }
    }
    demander()
    document.addEventListener('visibilitychange', demander)
    return () => {
      fini = true
      document.removeEventListener('visibilitychange', demander)
      verrou?.release()
    }
  }, [])
}
