import { useEcranAllume } from '../crochets.js'
import { Case } from '../champs.jsx'
import { Minuteur } from '../Minuteurs.jsx'
import { enMarche, termine } from '../lib/minuteurs.js'
import { ingredientsEtape, minuteursEtape, texteEtape } from '../lib/recalcul.js'
import { AvisMoule, Ingredient, Reperes, ecrirePortions, reglageDe } from './Fiche.jsx'

/** Mode pâtisserie : une étape à la fois. */
export default function Patisserie({ r, etat, maj }) {
  useEcranAllume()
  const { etape = 0, coches = [] } = etat.patisserie[r.id] ?? {}
  const n = Math.min(etape, r.etapes.length - 1)
  const s = r.etapes[n]
  const reglage = reglageDe(etat, r)
  const { f } = reglage
  const regler = (v) => maj((e) => ({ patisserie: { ...e.patisserie, [r.id]: { etape: n, coches, ...e.patisserie[r.id], ...v } } }))
  const aller = (i) => { regler({ etape: i }); window.scrollTo(0, 0) }
  const basculer = (k) => regler({ coches: coches.includes(k) ? coches.filter((x) => x !== k) : [...coches, k] })
  const ingredients = ingredientsEtape(r, n, f)
  // Un minuteur en marche est gardé : il reste visible en haut et peut être arrêté là.
  const recommencer = () => {
    maj((e) => ({
      patisserie: { ...e.patisserie, [r.id]: { etape: 0, coches: [] } },
      minuteurs: Object.fromEntries(Object.entries(e.minuteurs).filter(([k, m]) => !k.startsWith(`${r.id}|`) || (enMarche(m) && !termine(m, Date.now())))),
    }))
    window.scrollTo(0, 0)
  }
  const finir = () => {
    maj((e) => ({ patisserie: Object.fromEntries(Object.entries(e.patisserie).filter(([id]) => id !== r.id)) }))
    window.location.hash = `#/recette/${r.id}`
  }

  return (
    <>
      <div className="entete">
        <p>Étape {n + 1} sur {r.etapes.length} · {ecrirePortions(r, reglage)}</p>
        <a className="lien" href={`#/recette/${r.id}`}>Quitter</a>
      </div>
      <button type="button" className="bouton secondaire" disabled={n === 0 && !coches.length} onClick={recommencer}>Recommencer</button>
      <progress value={n + 1} max={r.etapes.length} aria-label="Avancement" />
      <section className="etape">
        <h2>{s.titre}</h2>
        {minuteursEtape(s).map(({ nom, minutes }, i) => (
          <Minuteur key={`${n}-${i}`} cle={`${r.id}|${n}|${i}`} nom={nom ? `${s.titre} : ${nom}` : s.titre} etiquette={nom} minutes={minutes} etat={etat} maj={maj} />
        ))}
        {ingredients.length > 0 && (
          <div>
            <h3>Ingrédients de l'étape</h3>
            {ingredients.map(({ ing, ...calcule }, i) => (
              <Case key={i} coche={coches.includes(`${n}:${i}`)} onChange={() => basculer(`${n}:${i}`)}>
                <span className="ligne"><Ingredient ing={ing} f={f} {...calcule} /></span>
              </Case>
            ))}
          </div>
        )}
        <p className="grand">{texteEtape(r, n, f)}</p>
        <Reperes s={s} change={f !== 1} />
        {s.phase === 'cuisson' && <AvisMoule r={r} reglage={reglage} />}
      </section>
      <div className="commandes">
        <button type="button" className="bouton secondaire" disabled={n === 0} onClick={() => aller(n - 1)}>Précédent</button>
        {n < r.etapes.length - 1
          ? <button type="button" className="bouton" onClick={() => aller(n + 1)}>Suivant</button>
          : <button type="button" className="bouton" onClick={finir}>Terminer</button>}
      </div>
    </>
  )
}
