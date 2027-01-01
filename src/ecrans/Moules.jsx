import { useState } from 'react'
import { Avis, Liste } from '../champs.jsx'
import { retirerMoule } from '../lib/etat.js'
import { fmtN } from '../lib/format.js'
import { DIMENSIONS, FORMES, defautsMoule, formeDe, nettoyerMoule, volumeDe } from '../lib/moules.js'

const DIMS = {
  rond: (m) => `Ø ${fmtN(m.diametre)} cm`,
  carre: (m) => `${fmtN(m.cote)} × ${fmtN(m.cote)} cm`,
  rectangle: (m) => `${fmtN(m.longueur)} × ${fmtN(m.largeur)} cm`,
  couronne: (m) => `couronne Ø ${fmtN(m.diametre)} cm, trou ${fmtN(m.trou)} cm`,
  empreintes: (m) => `${m.nombre} empreintes Ø ${fmtN(m.diametre)} cm`,
  autre: () => 'forme libre',
}
/** « Ø 24 cm, hauteur 5 cm, environ 2 262 ml, fond amovible » */
export const resumerMoule = (m) => [DIMS[m.forme](m), m.hauteur && `hauteur ${fmtN(m.hauteur)} cm`,
  volumeDe(m) && `${m.volume ? 'volume mesuré' : 'environ'} ${fmtN(Math.round(volumeDe(m)))} ml`, m.fondAmovible != null && (m.fondAmovible ? 'fond amovible' : 'fond fixe')].filter(Boolean).join(', ')
export const decrireMoule = (m) => `${m.nom} : ${resumerMoule(m)}`

const VIDE = { nom: '', forme: 'rond', fondAmovible: false }
const nombre = (t) => (t == null || String(t).trim() === '' ? undefined : Number(String(t).trim().replace(',', '.')))

const Champ = ({ label, ...props }) => <label className="champ"><span>{label}</span><input type="text" autoComplete="off" {...props} /></label>

function Formulaire({ moule, onValider, onAnnuler }) {
  const [v, setV] = useState(() => Object.fromEntries(Object.entries(moule).map(([k, x]) => [k, typeof x === 'number' ? String(x).replace('.', ',') : x])))
  const [erreurs, setErreurs] = useState([])
  const regler = (k) => (x) => setV((e) => ({ ...e, [k]: x }))
  const champs = [...formeDe(v).dims, ...(v.forme === 'autre' ? [] : ['hauteur']), 'volume']
  const valider = (e) => {
    e.preventDefault()
    const m = nettoyerMoule({ ...v, ...Object.fromEntries(champs.map((k) => [k, nombre(v[k])])) })
    const defauts = defautsMoule(m)
    setErreurs(defauts)
    if (!defauts.length) onValider(m)
  }
  return (
    <form onSubmit={valider}>
      <section>
        <h2>{moule.id ? 'Modifier le moule' : 'Nouveau moule'}</h2>
        <Champ label="Nom du moule" value={v.nom} onChange={(e) => regler('nom')(e.target.value)} />
        <Liste label="Forme" valeur={v.forme} options={FORMES} onChange={regler('forme')} />
        <div className="deux">
          {champs.map((k) => <Champ key={k} label={DIMENSIONS[k]} inputMode="decimal" value={v[k] ?? ''} onChange={(e) => regler(k)(e.target.value)} />)}
        </div>
        <Liste label="Fond" valeur={v.fondAmovible ? 'oui' : 'non'} onChange={(x) => regler('fondAmovible')(x === 'oui')}
          options={[{ id: 'non', nom: 'Fond fixe' }, { id: 'oui', nom: 'Fond amovible' }]} />
        <p className="aide">Dimensions intérieures. Le volume est facultatif si la hauteur est donnée. Pour un moule évasé, il est plus sûr de le mesurer : remplir d'eau à ras bord, 1 g d'eau vaut environ 1 ml. Empreintes : volume de l'ensemble.</p>
        <div role="alert">{erreurs.length > 0 && <Avis niveau="attention" titre="À compléter">{erreurs.map((e) => <p key={e}>{e}</p>)}</Avis>}</div>
        <div className="actions">
          <button className="bouton">Enregistrer</button>
          <button type="button" className="lien" onClick={onAnnuler}>Annuler</button>
        </div>
      </section>
    </form>
  )
}

export default function Moules({ etat, maj }) {
  const [edite, setEdite] = useState(null)
  const [aRetirer, setARetirer] = useState(null)
  const valider = (m) => {
    maj((e) => ({ moules: m.id ? e.moules.map((x) => (x.id === m.id ? m : x)) : [...e.moules, { ...m, id: crypto.randomUUID() }] }))
    setEdite(null)
  }
  if (edite) return <Formulaire key={edite.id ?? 'nouveau'} moule={edite} onValider={valider} onAnnuler={() => setEdite(null)} />
  return (
    <>
      <section>
        <p>Les moules enregistrés ici servent à recalculer une recette depuis sa fiche.</p>
        {!etat.moules.length && <p className="aide">Aucun moule enregistré.</p>}
        {etat.moules.map((m) => {
          const n = Object.values(etat.reglages).filter((r) => r.moule === m.id).length
          return (
            <div key={m.id} className="choisie" role="group" aria-label={m.nom}>
              <span><b>{m.nom}</b><small>{resumerMoule(m)}</small></span>
              {aRetirer === m.id ? (
                <div className="avis attention">
                  <span>Retirer ce moule ?{n > 0 && ` ${n} recette${n > 1 ? 's' : ''} réglée${n > 1 ? 's' : ''} dessus : retour aux quantités de référence.`}</span>
                  <div className="actions">
                    <button type="button" className="bouton" onClick={() => { maj((e) => retirerMoule(e, m.id)); setARetirer(null) }}>Oui, retirer</button>
                    <button type="button" className="lien" onClick={() => setARetirer(null)}>Garder</button>
                  </div>
                </div>
              ) : (
                <div className="actions">
                  <button type="button" className="lien" onClick={() => setEdite(m)}>Modifier</button>
                  <button type="button" className="lien" onClick={() => setARetirer(m.id)}>Retirer</button>
                </div>
              )}
            </div>
          )
        })}
        <button type="button" className="bouton large" onClick={() => setEdite(VIDE)}>Ajouter un moule</button>
      </section>
    </>
  )
}
