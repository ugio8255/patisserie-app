import { CATEGORIES } from '../donnees/categories.js'
import { ALLERGENES, DIFFICULTES, REGIMES } from '../donnees/referentiels.js'
import { Avis, Liste, Portions } from '../champs.jsx'
import { PORTIONS } from '../lib/etat.js'
import { fmtN, fmtPlage, fmtQuantite } from '../lib/format.js'
import { LIMITES } from '../lib/moules.js'
import { appliquerReglage, recalculer, texteEtape } from '../lib/recalcul.js'
import { allergenes, allergenesPossibles, plageTotale, regimes } from '../lib/recettes.js'
import { nomDe } from '../lib/texte.js'
import { Etoile } from './Recettes.jsx'
import { decrireMoule } from './Moules.jsx'

const noms = (liste, ids) => ids.map((id) => nomDe(liste, id)).join(', ')
export const reglageDe = (etat, r) => appliquerReglage(r, etat.reglages[r.id], etat.moules)
export const reglerRecette = (maj, id, reglage) => maj((e) => {
  const { [id]: _, ...autres } = e.reglages
  return { reglages: reglage ? { ...autres, [id]: reglage } : autres }
})
export const ecrirePortions = ({ portions, moule }) => (moule ? `environ ${fmtN(Math.round(portions * 2) / 2)} portions, ${moule.nom}` : `${fmtN(portions)} portion${portions >= 2 ? 's' : ''}`)

export function Ingredient({ ing, calcul: { quantite, notes }, mention }) {
  const details = [mention, ing.preparation, ing.facultatif && 'facultatif', ...notes].filter(Boolean)
  return (
    <>
      <span>{ing.nom}{details.length > 0 && <small>{details.join(' · ')}</small>}</span>
      <b>{quantite ? fmtQuantite(quantite) : ing.mesure}</b>
    </>
  )
}

/** Durées, température et signe de réussite, communs à la fiche et au mode pâtisserie. */
export function Reperes({ s, change }) {
  return (
    <>
      {(s.durees || s.temperature) && (
        <p className="mesures">
          {s.durees?.map((d, i) => <span key={i} className="duree">{d.nom && `${d.nom} : `}{fmtPlage(d.minutes)}{change && s.phase === 'cuisson' && ' · à surveiller'}</span>)}
          {s.temperature && <span>{s.temperature.lieu} : {s.temperature.valeur} °C</span>}
        </p>
      )}
      {s.signe && <p className="signe"><b>C'est réussi quand :</b> {s.signe}</p>}
    </>
  )
}

const Puces = ({ titre, liste }) => liste?.length > 0 && (
  <section><h2>{titre}</h2><ul className="puces">{liste.map((x) => <li key={x}>{x}</li>)}</ul></section>
)
const Definitions = ({ paires }) => (
  <dl>{paires.filter(([, v]) => v).map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
)

/** Ce qui change avec le moule ou les portions : méthode, limites et avertissements. */
export function AvisMoule({ r, reglage: { f, moule, passage } }) {
  if (moule) {
    if (passage.erreur) return <Avis niveau="attention" titre="Recalcul impossible pour ce moule"><p>{passage.erreur}</p><p>Les quantités affichées sont celles de référence.</p></Avis>
    return (
      <>
        <Avis titre={`Recalcul par ${r.moule.methode} : quantités × ${fmtN(f)}`}><p>{LIMITES[r.moule.methode]}</p></Avis>
        {passage.avis.length > 0 && <Avis niveau="attention" titre="Moule et cuisson">{passage.avis.map((a) => <p key={a}>{a}</p>)}</Avis>}
      </>
    )
  }
  return f !== 1 && r.moule && (
    <Avis niveau="attention" titre="Moule et cuisson">
      <p>La recette est prévue pour {r.moule.nom} et {r.portions} portions. Dans ce même moule, l'épaisseur change, donc la cuisson aussi : les durées affichées restent celles de référence.</p>
    </Avis>
  )
}

export default function Fiche({ r, etat, maj }) {
  const reglage = reglageDe(etat, r)
  const { f, portions, moule } = reglage
  const regler = (v) => reglerRecette(maj, r.id, v)
  const auxCourses = etat.courses.recettes.includes(r.id)
  const groupes = [...new Set(r.ingredients.map((i) => i.groupe ?? ''))]
  const presents = allergenes(r), possibles = allergenesPossibles(r), sans = regimes(r)
  const c = r.conservation

  return (
    <>
      <section>
        <div className="entete">
          <p>{noms(CATEGORIES, r.categories)}</p>
          <Etoile r={r} etat={etat} maj={maj} />
        </div>
        <Definitions paires={[
          ['Préparation', fmtPlage(r.temps.preparation)], ['Cuisson', fmtPlage(r.temps.cuisson)], ['Repos', fmtPlage(r.temps.repos)],
          ['Total', fmtPlage(plageTotale(r))], ['Difficulté', nomDe(DIFFICULTES, r.difficulte)],
          ['Régime', REGIMES.filter((x) => sans[x.id]).map((x) => x.nom).join(', ')], ['Étiquettes', r.etiquettes?.join(', ')],
          ['Moule de référence', r.moule && decrireMoule(r.moule)],
        ]} />
        {f !== 1 && <p className="aide">Temps de la recette de référence : ils ne suivent pas les quantités.</p>}
        <a className="bouton large" href={`#/patisserie/${r.id}`}>Mode pâtisserie</a>
      </section>

      <section>
        <h2>Ingrédients</h2>
        <div className="entete">
          <span>Portions<small>Référence : {r.portions}</small></span>
          {moule ? <span>environ {fmtN(Math.round(portions * 2) / 2)}</span>
            : <Portions valeur={portions} onChange={(n) => regler({ portions: n })} {...PORTIONS} />}
        </div>
        {r.moule && (etat.moules.length > 0 ? (
          <Liste label="Moule utilisé" valeur={moule?.id ?? ''} onChange={(id) => regler(id ? { moule: id } : null)}
            options={[{ id: '', nom: `Référence : ${r.moule.nom}` }, ...etat.moules]} />
        ) : <a className="lien" href="#/moules">Enregistrer mes moules pour recalculer</a>)}
        {etat.reglages[r.id] && <button type="button" className="lien" onClick={() => regler(null)}>Revenir à la référence</button>}
        <AvisMoule r={r} reglage={reglage} />
        {groupes.map((g) => (
          <div key={g}>
            {g && <h3>{g}</h3>}
            <ul className="lignes">
              {r.ingredients.filter((i) => (i.groupe ?? '') === g).map((i) => <li key={i.id}><Ingredient ing={i} calcul={recalculer(i, f)} /></li>)}
            </ul>
          </div>
        ))}
        {auxCourses ? <a className="bouton large" href="#/courses">Voir la liste de courses</a> : (
          <button type="button" className="bouton large" onClick={() => maj((e) => ({ courses: { ...e.courses, recettes: [...e.courses.recettes, r.id] } }))}>Ajouter aux courses</button>
        )}
      </section>

      <Puces titre="Ustensiles" liste={r.ustensiles} />
      <section>
        <h2>Étapes</h2>
        <ol className="etapes">
          {r.etapes.map((s, n) => <li key={n}><h3>{s.titre}</h3><p>{texteEtape(r, n, f)}</p><Reperes s={s} change={f !== 1} /></li>)}
        </ol>
      </section>
      {r.substitutions?.length > 0 && (
        <section>
          <h2>Substitutions</h2>
          <ul className="puces">
            {r.substitutions.map((s) => (
              <li key={s.ingredient + s.par}><b>{r.ingredients.find((i) => i.id === s.ingredient).nom}</b> → {s.par}. {s.limites}
                {s.allergenes.length > 0 && ` Allergènes : ${noms(ALLERGENES, s.allergenes)}.`}</li>
            ))}
          </ul>
        </section>
      )}
      {c && (
        <section><h2>Conservation</h2><Definitions paires={[
          ['Température ambiante', c.temperatureAmbiante], ['Réfrigérateur', c.refrigerateur], ['Congélation', c.congelation]]} /></section>
      )}
      <section>
        <h2>Allergènes</h2>
        <p>{presents.length ? noms(ALLERGENES, presents) : 'Aucun des 14 allergènes réglementaires dans les ingrédients déclarés.'}</p>
        {possibles.length > 0 && <p>Possibles selon le produit choisi : {noms(ALLERGENES, possibles)}.</p>}
        <p className="aide">Vérifier l'étiquette de chaque produit : la composition et les traces varient selon les marques.</p>
      </section>
      <Puces titre="Limites" liste={r.notes} />
      <section>
        <h2>Source</h2>
        <p><span className="statut">Recette validée</span></p>
        <Sources liste={r.sources} />
      </section>
    </>
  )
}

export const Sources = ({ liste }) => (
  <ul className="puces">
    {liste.map((s) => (
      <li key={s.url}><a href={s.url} target="_blank" rel="noreferrer">{s.titre}</a>{s.auteur && `, ${s.auteur}`}{s.usage && <small>{s.usage}</small>}</li>
    ))}
  </ul>
)
