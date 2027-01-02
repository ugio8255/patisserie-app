import { CATEGORIES } from '../donnees/categories.js'
import { ALLERGENES, DIFFICULTES, REGIMES } from '../donnees/referentiels.js'
import { Avis, Liste, Portions } from '../champs.jsx'
import { fmtN, fmtPlage, fmtQuantite } from '../lib/format.js'
import { LIMITES } from '../lib/moules.js'
import { alternative, appliquerReglage, enPoids, recalculer, texteEtape } from '../lib/recalcul.js'
import { allergenes, allergenesPossibles, regimes, rendementDe } from '../lib/recettes.js'
import { ecrireMois, saisonDe } from '../lib/saisons.js'
import { nomDe } from '../lib/texte.js'
import { trouver } from '../menu.js'
import { Etoile, ecrireTotal } from './Recettes.jsx'
import { decrireMoule } from './Moules.jsx'

const noms = (liste, ids) => ids.map((id) => nomDe(liste, id)).join(', ')
export const reglageDe = (etat, r) => appliquerReglage(r, etat.reglages[r.id], etat.moules)
export const reglerRecette = (maj, id, reglage) => maj((e) => {
  const { [id]: _, ...autres } = e.reglages
  return { reglages: reglage ? { ...autres, [id]: reglage } : autres }
})
const compter = (r, n) => { const { nom, pluriel = nom } = rendementDe(r); return `${fmtN(n)} ${n >= 2 ? pluriel : nom}` }
const enGrammes = (r) => rendementDe(r).nom.startsWith('g ')
const environ = (r, n) => { const pas = enGrammes(r) ? 10 : 0.5; return `environ ${compter(r, Math.round(n / pas) * pas)}` }
export const ecrirePortions = (r, { portions, moule }) => (moule ? `${environ(r, portions)}, ${moule.nom}` : compter(r, portions))
/** Réglage de la quantité : portions, grammes ou fonds selon la recette. */
export const Quantite = ({ r, valeur, onChange, label }) => {
  const { pas, max } = rendementDe(r)
  return <Portions label={label} valeur={valeur} pas={pas} max={max} unite={enGrammes(r) ? 'g' : undefined} onChange={onChange} />
}

export function Ingredient({ ing, f, calcul: { quantite, notes }, mention }) {
  const poids = enPoids(ing, quantite)
  const details = [poids && `soit ${poids}`, alternative(ing, f), mention, ing.preparation, ing.facultatif && 'facultatif', ...notes].filter(Boolean)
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
      {(s.durees || s.attente || s.temperature) && (
        <p className="mesures">
          {s.durees?.map((d, i) => <span key={i} className="duree">{d.nom && `${d.nom} : `}{fmtPlage(d.minutes)}{change && s.phase === 'cuisson' && ' · à surveiller'}</span>)}
          {s.attente && <span className="attente">{s.attente}</span>}
          {s.temperature && <span>{s.temperature.lieu} : {[s.temperature.valeur].flat().join(' à ')} °C</span>}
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
  return f !== 1 && r.moule && !r.moule.unParPortion && (
    <Avis niveau="attention" titre="Moule et cuisson">
      <p>La recette est prévue pour {rendementDe(r).texte} ({r.moule.nom}). Dans ce même moule, l'épaisseur change, donc la cuisson aussi : les durées affichées restent celles de référence.</p>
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
        <p><b>Saison :</b> {ecrireMois(saisonDe(r))}</p>
        <Definitions paires={[
          ...[['Préparation', 'preparation'], ['Cuisson', 'cuisson'], ['Repos', 'repos']].map(([nom, k]) => [nom, r.temps[k] !== 0 && fmtPlage(r.temps[k])]),
          ['En plus', [...r.temps.plus ?? [], ...r.temps.attentes].join(', ')], ['Total', ecrireTotal(r)], ['Difficulté', nomDe(DIFFICULTES, r.difficulte)],
          ['Régime', REGIMES.filter((x) => sans[x.id]).map((x) => x.nom).join(', ')], ['Étiquettes', r.etiquettes?.join(', ')],
          ['Moule de référence', r.moule && decrireMoule(r.moule)],
        ]} />
        <p className="aide">Préparation et cuisson comptent aussi les gestes sans minuteur : ce sont des estimations.</p>
        {f !== 1 && <p className="aide">Temps de la recette de référence : ils ne suivent pas les quantités.</p>}
        <a className="bouton large" href={`#/patisserie/${r.id}`}>Mode pâtisserie</a>
      </section>

      <section>
        <h2>Ingrédients</h2>
        <div className="entete">
          <span>{r.rendement ? 'Quantité' : 'Portions'}<small>Référence : {rendementDe(r).texte}</small></span>
          {moule ? <span>{environ(r, portions)}</span>
            : <Quantite r={r} label="Portions" valeur={portions} onChange={(n) => regler({ portions: n })} />}
        </div>
        {r.moule && (etat.moules.length > 0 ? (
          <Liste label="Moule utilisé" valeur={moule?.id ?? ''} onChange={(id) => regler(id ? { moule: id } : null)}
            options={[{ id: '', nom: `Référence : ${r.moule.nom}` }, ...etat.moules]} />
        ) : <a className="lien" href="#/moules">Enregistrer mes moules pour recalculer</a>)}
        {etat.reglages[r.id] && <button type="button" className="lien" onClick={() => regler(null)}>Revenir à la référence</button>}
        <AvisMoule r={r} reglage={reglage} />
        {[r.inclut ?? []].flat().map(({ recette }) => <a key={recette} className="lien" href={`#/recette/${recette}`}>Voir la recette : {trouver(recette).nom}</a>)}
        {groupes.map((g) => (
          <div key={g}>
            {g && <h3>{g}</h3>}
            <ul className="lignes">
              {r.ingredients.filter((i) => (i.groupe ?? '') === g).map((i) => <li key={i.id}><Ingredient ing={i} f={f} calcul={recalculer(i, f)} /></li>)}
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
      <Puces titre="Points de vigilance" liste={r.vigilance} />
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
