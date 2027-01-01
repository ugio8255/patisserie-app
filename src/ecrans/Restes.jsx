import { useState } from 'react'
import { PLACARD_MAX } from '../donnees/produits.js'
import { Avis, Pastilles } from '../champs.jsx'
import { MENU } from '../menu.js'
import { chercherRestes, produitsProposes, reconnaitre } from '../lib/restes.js'
import { Resume } from './Recettes.jsx'

const TITRES = ['Faisable tout de suite', 'Il manque 1 ingrédient', 'Il manque 2 ingrédients', 'Il manque 3 ingrédients']

export default function Restes({ etat, maj }) {
  const [saisie, setSaisie] = useState('')
  const [message, setMessage] = useState('')
  const { coches, libres } = etat.restes
  const regler = (v) => maj((e) => ({ restes: { ...e.restes, ...v } }))
  const rayons = produitsProposes(MENU)
  const resultats = chercherRestes(MENU, etat.restes)
  const rien = !coches.length && !libres.length

  const ajouter = (e) => {
    e.preventDefault()
    const texte = saisie.trim()
    if (!texte) return
    const { id, choix } = reconnaitre(texte, MENU)
    if (choix) { setMessage(`« ${texte} » est trop vague. Cocher plutôt : ${choix.map((c) => c.nom).join(', ')}.`); return }
    if (id) regler({ coches: [...new Set([...coches, id])] })
    else regler({ libres: [...new Set([...libres, texte])] })
    setMessage(id ? '' : `« ${texte} » est gardé, mais aucune recette présente ne l'utilise.`)
    setSaisie('')
  }

  return (
    <>
      <section>
        <h2>Ce que vous avez</h2>
        <form className="saisie" onSubmit={ajouter}>
          <label className="champ"><span>Saisir un ingrédient</span>
            <input type="text" value={saisie} onChange={(e) => setSaisie(e.target.value)} autoComplete="off" list="produits" enterKeyHint="done" /></label>
          <button className="bouton">Ajouter</button>
          <datalist id="produits">{rayons.flatMap((r) => r.produits).map((p) => <option key={p.id} value={p.nom} />)}</datalist>
        </form>
        <p role="status" className="aide">{message}</p>
        {libres.length > 0 && <Pastilles legende="Saisis par vous" options={libres.map((t) => ({ id: t, nom: t }))} valeurs={libres} onChange={(v) => regler({ libres: v })} />}
        {rayons.map((r) => <Pastilles key={r.id} legende={r.nom} options={r.produits} valeurs={coches} onChange={(v) => regler({ coches: v })} />)}
        {!rayons.length && <p className="aide">Recettes à venir. Les ingrédients à cocher apparaîtront avec les premières recettes.</p>}
        <button type="button" className="bouton secondaire" disabled={rien} onClick={() => { regler({ coches: [], libres: [] }); setMessage('') }}>Tout décocher</button>
      </section>

      {MENU.length > 0 && rien && <section><p className="aide">Cocher au moins un ingrédient pour voir les recettes possibles.</p></section>}
      {MENU.length > 0 && !rien && !resultats.length && <section><p className="aide">Aucune recette à trois ingrédients près avec ces restes.</p></section>}
      <div className="contenu" aria-live="polite">
        {TITRES.map((titre, n) => {
          const groupe = resultats.filter((x) => x.manquants.length === n)
          return groupe.length > 0 && (
            <section key={titre}>
              <h2>{titre}</h2>
              <ul className="cartes">
                {groupe.map(({ r, manquants, facultatifs, moule, aSeparer }) => (
                  <li key={r.id}><a href={`#/recette/${r.id}`}>
                    <b>{r.nom}</b>
                    <small className={n ? "manque" : "tout"}>{n ? `Il vous manque : ${manquants.join(', ')}` : 'Vous avez tout'}</small>
                    {aSeparer && <small>Œufs entiers à séparer</small>}
                    {facultatifs.length > 0 && <small>Facultatif : {facultatifs.join(', ')}</small>}
                    {moule.length > 0 && <small>Pour graisser le moule : {moule.join(', ')}</small>}
                    <Resume r={r} />
                  </a></li>
                ))}
              </ul>
            </section>
          )
        })}
      </div>

      <Avis titre="Ce qui est supposé présent">
        <p>Sel, eau, sucre et farine de blé, jusqu'à {PLACARD_MAX} g de chacun des deux derniers. Au-delà, ils sont à cocher.</p>
        <p>Jamais supposés : lait, œufs, beurre, crème, chocolat, fruits frais, et tout le reste.</p>
        <p>Les quantités que vous avez ne sont pas vérifiées : comparer avec la fiche avant de commencer.</p>
      </Avis>
    </>
  )
}
