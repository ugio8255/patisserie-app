import { useState } from 'react'
import { Case, Portions } from '../champs.jsx'
import { MENU, trouver } from '../menu.js'
import { composerListe, estCoche, exporterTexte } from '../lib/courses.js'
import { PORTIONS } from '../lib/etat.js'
import { telecharger } from '../telecharger.js'
import { ecrirePortions, reglageDe, reglerRecette } from './Fiche.jsx'

export default function Courses({ etat, maj }) {
  const [message, setMessage] = useState('')
  const { recettes, coches } = etat.courses
  const choisies = recettes.map(trouver).filter(Boolean)
  const restantes = MENU.filter((r) => !recettes.includes(r.id))
  const rayons = composerListe(choisies.map((r) => ({ r, f: reglageDe(etat, r).f })))
  const regler = (v) => maj((e) => ({ courses: { ...e.courses, ...v } }))
  const cocher = (a) => {
    const { [a.cle]: _, ...autres } = coches
    regler({ coches: estCoche(coches, a) ? autres : { ...autres, [a.cle]: a.quantite } })
  }
  const copier = async () => {
    try {
      await navigator.clipboard.writeText(exporterTexte(rayons, coches))
      setMessage('Liste copiée.')
    } catch {
      setMessage('Copie impossible ici : utiliser « Enregistrer en texte ».')
    }
  }

  return (
    <>
      <section>
        <h2>Recettes choisies</h2>
        {!choisies.length && <p className="aide">{MENU.length ? 'Aucune recette choisie.' : 'Recettes à venir. La liste se remplira à partir des recettes choisies.'}</p>}
        {choisies.map((r) => {
          const reglage = reglageDe(etat, r)
          return (
            <div key={r.id} className="choisie">
              <a href={`#/recette/${r.id}`}>{r.nom}</a>
              {reglage.moule ? <span>{ecrirePortions(reglage)}</span>
                : <Portions label={`Portions : ${r.nom}`} valeur={reglage.portions} {...PORTIONS} onChange={(portions) => reglerRecette(maj, r.id, { portions })} />}
              <button type="button" className="lien" aria-label={`Retirer : ${r.nom}`} onClick={() => regler({ recettes: recettes.filter((x) => x !== r.id) })}>Retirer</button>
            </div>
          )
        })}
        {restantes.length > 0 && (
          <label className="champ">
            <span>Ajouter une recette</span>
            <select value="" onChange={(e) => regler({ recettes: [...recettes, e.target.value] })}>
              <option value="" disabled>Choisir…</option>
              {restantes.map((r) => <option key={r.id} value={r.id}>{r.nom}</option>)}
            </select>
          </label>
        )}
      </section>
      {rayons.map((r) => (
        <section key={r.id}>
          <h2>{r.nom}</h2>
          <div>
            {r.articles.map((a) => (
              <Case key={a.cle} coche={estCoche(coches, a)} onChange={() => cocher(a)} detail={a.quantite}>{a.nom}{a.detail && <small>pour {a.detail}</small>}{a.facultatif && <small>facultatif</small>}</Case>
            ))}
          </div>
        </section>
      ))}
      {rayons.length > 0 && (
        <section>
          <button type="button" className="bouton large" onClick={copier}>Copier la liste</button>
          <div className="actions">
            <button type="button" className="lien" onClick={() => telecharger(exporterTexte(rayons, coches), 'courses-patisserie.txt', 'text/plain')}>Enregistrer en texte</button>
            <button type="button" className="lien" onClick={() => regler({ coches: {} })}>Tout décocher</button>
            <button type="button" className="lien" onClick={() => regler({ recettes: [], coches: {} })}>Vider la liste</button>
          </div>
          <p role="status" className="aide">{message}</p>
        </section>
      )}
    </>
  )
}
