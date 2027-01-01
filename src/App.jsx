import { useEffect } from 'react'
import { useEtat, useRoute } from './crochets.js'
import { trouver } from './menu.js'
import { BarreMinuteurs } from './Minuteurs.jsx'
import Recettes from './ecrans/Recettes.jsx'
import Restes from './ecrans/Restes.jsx'
import Fiche from './ecrans/Fiche.jsx'
import Patisserie from './ecrans/Patisserie.jsx'
import Courses from './ecrans/Courses.jsx'
import Moules from './ecrans/Moules.jsx'
import Aide from './ecrans/Aide.jsx'

const ONGLETS = { recettes: 'Recettes', restes: 'Restes du frigo', courses: 'Liste de courses', aide: 'Aide et sources' }
const ECRANS = { recettes: Recettes, restes: Restes, courses: Courses, aide: Aide, moules: Moules }
const TITRES = { ...ONGLETS, recettes: 'Pâtisserie', moules: 'Mes moules' }

export default function App() {
  const { etat, maj, sauve } = useEtat()
  const { ecran, id } = useRoute()
  useEffect(() => { window.scrollTo(0, 0) }, [ecran, id])

  const recette = trouver(id)
  const props = { etat, maj }
  const pasAPas = ecran === 'patisserie' && recette
  const actuel = Object.hasOwn(ECRANS, ecran) ? ecran : 'recettes'
  const Ecran = ECRANS[actuel]
  let titre = TITRES[actuel]
  let contenu = <Ecran {...props} />
  if (ecran === 'recette' || ecran === 'patisserie') {
    titre = recette?.nom ?? 'Recette introuvable'
    if (pasAPas) contenu = <Patisserie key={id} r={recette} {...props} />
    else if (recette) contenu = <Fiche key={id} r={recette} {...props} />
    else contenu = <section><p>Cette recette n'est pas au menu.</p><a className="bouton" href="#/recettes">Voir les recettes</a></section>
  }

  return (
    <div className={pasAPas ? 'mode-patisserie' : undefined}>
      <header><h1>{titre}</h1></header>
      <main>
        {!sauve && <p className="avis danger" role="alert">Sauvegarde impossible dans ce navigateur : les réglages seront perdus à la fermeture.</p>}
        <BarreMinuteurs {...props} />
        {contenu}
        {!pasAPas && <p className="version">Version {__APP_VERSION__}</p>}
      </main>
      {!pasAPas && (
        <nav aria-label="Écrans">
          {Object.entries(ONGLETS).map(([k, nom]) => <a key={k} href={`#/${k}`} aria-current={k === actuel ? 'page' : undefined}>{nom}</a>)}
        </nav>
      )}
    </div>
  )
}
