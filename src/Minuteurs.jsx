import { useEffect } from 'react'
import { useMaintenant } from './crochets.js'
import { enMarche, lancer, restant, suspendre, termine } from './lib/minuteurs.js'
import { fmtChrono } from './lib/format.js'

let audio
/** À appeler depuis un appui : les navigateurs bloquent le son sinon. */
function preparerSon() {
  try {
    audio ??= new AudioContext()
    audio.resume()
  } catch { /* pas de son sur cet appareil */ }
}
function sonner() {
  navigator.vibrate?.([300, 150, 300])
  if (audio?.state !== 'running') return
  const o = audio.createOscillator(), g = audio.createGain()
  o.frequency.value = 880
  g.gain.setValueAtTime(0.25, audio.currentTime)
  g.gain.exponentialRampToValueAtTime(0.001, audio.currentTime + 0.6)
  o.connect(g).connect(audio.destination)
  o.start()
  o.stop(audio.currentTime + 0.6)
}

const poser = (maj, cle, m) => maj((e) => ({ minuteurs: { ...e.minuteurs, [cle]: m } }))
const retirer = (maj, cle) => maj((e) => ({ minuteurs: Object.fromEntries(Object.entries(e.minuteurs).filter(([k]) => k !== cle)) }))

/** Minuteur d'une étape. minutes : durée proposée par la recette. */
export function Minuteur({ cle, nom, etiquette, minutes, etat, maj }) {
  const m = etat.minuteurs[cle] ?? { nom, duree: Math.round(minutes * 60) }
  const t = useMaintenant(enMarche(m))
  const fini = termine(m, t)
  return (
    <div className={fini ? 'minuteur fini' : 'minuteur'} role="group" aria-label={`Minuteur : ${nom}`}>
      {etiquette && <span className="etiquette">{etiquette}</span>}
      <span className="chrono" role="timer">{fmtChrono(restant(m, t))}</span>
      {!fini && (enMarche(m)
        ? <button type="button" className="bouton" onClick={() => poser(maj, cle, suspendre(m, Date.now()))}>Pause</button>
        : <button type="button" className="bouton" onClick={() => { preparerSon(); poser(maj, cle, lancer(m, Date.now())) }}>{m.reste != null ? 'Reprendre' : 'Démarrer'}</button>)}
      {etat.minuteurs[cle] && <button type="button" className="lien" onClick={() => retirer(maj, cle)}>{fini ? 'Arrêter' : 'Remettre à zéro'}</button>}
    </div>
  )
}

/** Rappel des minuteurs lancés, sur tous les écrans, et sonnerie. */
export function BarreMinuteurs({ etat, maj }) {
  const actifs = Object.entries(etat.minuteurs).filter(([, m]) => enMarche(m))
  const t = useMaintenant(actifs.length > 0)
  const sonne = actifs.some(([, m]) => termine(m, t))
  useEffect(() => {
    if (!sonne) return
    sonner()
    const i = setInterval(sonner, 2000)
    const stop = setTimeout(() => clearInterval(i), 60000)
    return () => { clearInterval(i); clearTimeout(stop) }
  }, [sonne])
  if (!actifs.length) return null
  return (
    <div className="barre-minuteurs">
      {actifs.map(([cle, m]) => (termine(m, t)
        ? <p key={cle} role="alert" className="fini"><span>Terminé : {m.nom}</span><button type="button" className="bouton" onClick={() => retirer(maj, cle)}>Arrêter</button></p>
        : <p key={cle}><span>{m.nom}</span><b>{fmtChrono(restant(m, t))}</b></p>))}
    </div>
  )
}
