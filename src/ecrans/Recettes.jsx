import { useState } from 'react'
import { CATEGORIES } from '../donnees/categories.js'
import { ALLERGENES, DIFFICULTES, DUREES_FILTRE, REGIMES } from '../donnees/referentiels.js'
import { Liste, Pastilles } from '../champs.jsx'
import { MENU } from '../menu.js'
import { FILTRES, filtrer, plageTotale } from '../lib/recettes.js'
import { fmtDuree, fmtPlage } from '../lib/format.js'
import { nomDe } from '../lib/texte.js'

export function Etoile({ r, etat, maj }) {
  const actif = etat.favoris.includes(r.id)
  return (
    <button type="button" className="etoile" aria-pressed={actif} aria-label={`Favori : ${r.nom}`}
      onClick={() => maj((e) => ({ favoris: actif ? e.favoris.filter((x) => x !== r.id) : [...e.favoris, r.id] }))}>
      {actif ? '★' : '☆'}
    </button>
  )
}

/** Total affiché ; calculé depuis les étapes, il ne compte que les durées annoncées. */
export const ecrireTotal = (r) => [fmtPlage(plageTotale(r)), ...r.temps.attentes ?? []].join(' + ')
export const Resume = ({ r }) => <small>{r.temps.calcule && 'Durées annoncées : '}{ecrireTotal(r)} · {nomDe(DIFFICULTES, r.difficulte)}</small>

const Cartes = ({ recettes, ...props }) => (
  <ul className="cartes">
    {recettes.map((r) => (
      <li key={r.id}>
        <a href={`#/recette/${r.id}`}><b>{r.nom}</b><Resume r={r} /></a>
        <Etoile r={r} {...props} />
      </li>
    ))}
  </ul>
)

export default function Recettes({ etat, maj }) {
  const [recherche, setRecherche] = useState('')
  const f = CATEGORIES.some((c) => c.id === etat.filtres.categorie) ? etat.filtres : { ...etat.filtres, categorie: '' }
  const regler = (v) => maj({ filtres: { ...f, ...v } })
  const actifs = [f.temps, f.difficulte, f.favoris].filter(Boolean).length + f.regimes.length + f.sans.length
  const resultats = filtrer(MENU, { ...f, recherche, favorisIds: etat.favoris })
  const parcourir = !recherche.trim() && !actifs && !f.categorie
  const vide = !MENU.length || (f.categorie && !MENU.some((r) => r.categories.includes(f.categorie)))

  return (
    <>
      <section>
        <label className="champ">
          <span>Rechercher une recette ou un ingrédient</span>
          <input type="search" value={recherche} onChange={(e) => setRecherche(e.target.value)} autoComplete="off" enterKeyHint="search" />
        </label>
        <Liste label="Catégorie" valeur={f.categorie} onChange={(categorie) => regler({ categorie })}
          options={[{ id: '', nom: 'Toutes les catégories' }, ...CATEGORIES]} />
        <details>
          <summary>Filtres{actifs > 0 && ` (${actifs})`}</summary>
          <div className="contenu">
            <Liste label="Temps total" valeur={f.temps} onChange={(v) => regler({ temps: Number(v) })}
              options={[{ id: 0, nom: 'Peu importe' }, ...DUREES_FILTRE.map((d) => ({ id: d, nom: `${fmtDuree(d)} au plus` }))]} />
            <Liste label="Difficulté" valeur={f.difficulte} onChange={(difficulte) => regler({ difficulte })}
              options={[{ id: '', nom: 'Peu importe' }, ...DIFFICULTES]} />
            <Pastilles legende="Régime" options={REGIMES} valeurs={f.regimes} onChange={(regimes) => regler({ regimes })} />
            <Pastilles legende="Allergènes à éviter" options={ALLERGENES} valeurs={f.sans} onChange={(sans) => regler({ sans })} />
            <Pastilles legende="Sélection" options={[{ id: 'favoris', nom: 'Favoris seulement' }]} valeurs={f.favoris ? ['favoris'] : []} onChange={(v) => regler({ favoris: v.length > 0 })} />
            <p className="aide">Les filtres lisent les ingrédients déclarés. En cas d'allergie, vérifier aussi l'étiquette de chaque produit.</p>
          </div>
        </details>
        {(actifs > 0 || f.categorie) && <button type="button" className="lien" onClick={() => maj({ filtres: { ...FILTRES } })}>Effacer les filtres</button>}
      </section>

      {parcourir ? CATEGORIES.map((c) => {
        const recettes = MENU.filter((r) => r.categories.includes(c.id))
        return (
          <section key={c.id} className={recettes.length ? undefined : 'a-venir'}>
            <h2>{c.nom}</h2>
            {recettes.length ? <Cartes recettes={recettes} etat={etat} maj={maj} /> : <p className="aide">Recettes à venir</p>}
          </section>
        )
      }) : (
        <section aria-live="polite">
          <h2>{f.categorie ? nomDe(CATEGORIES, f.categorie) : 'Résultats'}</h2>
          {resultats.length ? <Cartes recettes={resultats} etat={etat} maj={maj} />
            : <p className="aide">{vide ? 'Recettes à venir' : 'Aucune recette ne correspond.'}</p>}
        </section>
      )}
      <a className="lien" href="#/moules">Mes moules{etat.moules.length > 0 && ` (${etat.moules.length})`}</a>
    </>
  )
}
