import { useState } from 'react'
import { PLACARD_MAX } from '../donnees/produits.js'
import { UNITES } from '../donnees/referentiels.js'
import { SOURCES } from '../donnees/sources.js'
import { exporter, exporterMoules, importer, importerMoules } from '../lib/etat.js'
import { fmtN } from '../lib/format.js'
import { LIMITES, SEUIL_EPAISSEUR } from '../lib/moules.js'
import { PARTS } from '../lib/recalcul.js'
import { telecharger } from '../telecharger.js'
import { Avis } from '../champs.jsx'
import { Sources } from './Fiche.jsx'

const pct = (x) => `${fmtN(x * 100)} %`
const ML_CAC = 5 // contenance usuelle de la cuillère à café de mesure

/** Exportation et importation par fichier. lire : texte → { etat, bilan }. */
function Transfert({ titre, objet, intro, exporterTexte, nom, lire, maj, vide }) {
  const [message, setMessage] = useState(null)
  const choisir = async (e) => {
    const champ = e.target
    const fichier = champ.files[0]
    if (!fichier) return
    try {
      const { etat, bilan } = lire(await fichier.text())
      maj(etat)
      setMessage({ titre: 'Importation faite', texte: bilan })
    } catch (err) {
      setMessage({ niveau: 'attention', titre: 'Importation impossible', texte: err.message })
    }
    champ.value = '' // permet de choisir à nouveau le même fichier
  }
  return (
    <section>
      <h2>{titre}</h2>
      <p>{intro}</p>
      <div role="status">{message && <Avis niveau={message.niveau} titre={message.titre}>{message.texte}</Avis>}</div>
      <div className="actions">
        <button type="button" className="bouton" disabled={vide} onClick={() => telecharger(exporterTexte(), nom, 'application/json')}>Exporter {objet}</button>
        <label className="bouton secondaire">Importer {objet}<input className="sr" type="file" accept=".json,application/json" onChange={choisir} /></label>
      </div>
    </section>
  )
}

export default function Aide({ etat, maj }) {
  const lireListe = (texte) => {
    const r = importer(etat, texte)
    return { etat: r.etat, bilan: `Favoris ajoutés : ${r.favorisAjoutes}. Recettes ajoutées aux courses : ${r.recettesAjoutees}. Rien n'a été écrasé.${r.sansMoule ? ` Réglages ignorés faute du moule : ${r.sansMoule}. Importer d'abord les moules, puis ce fichier.` : ''}` }
  }
  const lireMoules = (texte) => {
    const r = importerMoules(etat, texte)
    return { etat: r.etat, bilan: `Moules ajoutés : ${r.ajoutes}. Déjà présents : ${r.ignores}.${r.illisibles ? ` Illisibles, ignorés : ${r.illisibles}.` : ''}` }
  }
  return (
    <>
      <section>
        <h2>Recalcul des portions</h2>
        <p>La recette de référence ne change jamais. Seules les quantités affichées suivent les portions ou le moule.</p>
        <dl>
          <div><dt>Ingrédients principaux</dt><dd>Proportionnels.</dd></div>
          <div><dt>Levure chimique</dt><dd>À la hausse, {pct(PARTS.levure)} de l'augmentation est appliquée. À la baisse, proportionnelle. À peser.</dd></div>
          <div><dt>Sel et arômes puissants</dt><dd>À la hausse, {pct(PARTS.sel)} de l'augmentation est appliquée. À la baisse, proportionnels. Goûter et ajuster.</dd></div>
          <div><dt>Gélatine</dt><dd>Proportionnelle : en mettre moins empêcherait de prendre. Les feuilles sont arrondies à la demi-feuille, avec le calcul exact à côté.</dd></div>
          <div><dt>Œufs</dt><dd>Arrondis à l'œuf entier, avec le calcul exact à côté. Un écart de plus de 15 % est signalé.</dd></div>
          <div><dt>Temps de cuisson</dt><dd>Jamais multipliés. Les durées restent celles de référence, avec la mention « à surveiller ».</dd></div>
        </dl>
        <p className="aide">Quand une hausse est réduite, le calcul proportionnel est aussi affiché. Ces pourcentages sont des choix de prudence de l'application, pas des mesures. Une recette peut donner sa propre règle.</p>
      </section>
      <section>
        <h2>Temps affichés</h2>
        <p>Préparation, cuisson et repos comptent les durées des étapes et une estimation des gestes sans minuteur. Ils ne sont jamais plus courts que les minuteurs. Ce que la recette ne chiffre pas est écrit à côté du total : refroidissement, nuit au réfrigérateur.</p>
        <p>Les filtres de temps ne comptent pas un refroidissement non chiffré. Une recette qui demande une nuit au froid n'apparaît dans aucun filtre de temps.</p>
      </section>
      <section>
        <h2>Saison</h2>
        <p>Les mois sont ceux des ingrédients frais principaux, en France métropolitaine. Le filtre « De saison ce mois-ci » suit la date du téléphone.</p>
        <ul className="puces">
          <li>Farine, sucre, beurre, œufs, lait, chocolat, fruits secs et conserves ne comptent pas. Une recette sans ingrédient frais de saison est faisable toute l'année : le filtre la montre à part, après celles du mois.</li>
          <li>Un fruit qui parfume seulement ne compte pas non plus : zeste, cuillère de jus, décor facultatif.</li>
          <li>Fruits rouges : mois communs à la framboise, à la groseille et au cassis. Surgelés, ils se trouvent toute l'année.</li>
          <li>Bugnes et beignets de carnaval suivent la tradition, non un produit : de janvier à mars, de l'Épiphanie au Carême. Papassini et mostaccioli aussi : novembre et décembre, de la Toussaint à Noël.</li>
          <li>Ce sont des repères : la récolte varie selon la région, la variété et l'année.</li>
        </ul>
      </section>
      <section>
        <h2>Changement de moule</h2>
        <p>Chaque recette indique sa méthode, selon le type de préparation.</p>
        <dl>
          <div><dt>Par surface</dt><dd>Fonds de tarte, biscuits étalés. {LIMITES.surface}</dd></div>
          <div><dt>Par volume</dt><dd>Pâtes versées, entremets. {LIMITES.volume}</dd></div>
        </dl>
        <p>Si l'épaisseur change de plus de {pct(SEUIL_EPAISSEUR)}, un avertissement prévient que la cuisson sera différente. L'application ne calcule pas de nouvelle durée.</p>
        <a className="lien" href="#/moules">Mes moules</a>
      </section>
      <section>
        <h2>Restes du frigo</h2>
        <ul className="puces">
          <li>Les ingrédients proposés sont ceux des recettes présentes.</li>
          <li>Supposés présents : sel, eau, sucre et farine de blé, jusqu'à {PLACARD_MAX} g de chacun des deux derniers.</li>
          <li>Jamais supposés : lait, œufs, beurre, crème, chocolat, fruits frais, et tout le reste.</li>
          <li>Des œufs entiers comptent aussi pour les blancs et les jaunes, avec la mention « à séparer ». L'inverse n'est pas vrai.</li>
          <li>Seules les recettes qui utilisent au moins un ingrédient coché apparaissent, jusqu'à trois ingrédients manquants.</li>
          <li>Un ingrédient facultatif ne compte jamais comme manquant : il est signalé à part. Le beurre qui sert seulement à graisser le moule aussi.</li>
          <li>Les quantités disponibles ne sont pas vérifiées.</li>
        </ul>
      </section>
      <section>
        <h2>Conversions</h2>
        <table>
          <tbody>
            <tr><th scope="row">1 c. à café</th><td>{ML_CAC} ml</td></tr>
            <tr><th scope="row">1 c. à soupe</th><td>{UNITES.cas.facteur * ML_CAC} ml, soit {UNITES.cas.facteur} c. à café</td></tr>
            <tr><th scope="row">1 cl</th><td>{UNITES.cl.facteur} ml</td></tr>
            <tr><th scope="row">1 l</th><td>{UNITES.l.facteur / UNITES.cl.facteur} cl, soit {fmtN(UNITES.l.facteur)} ml</td></tr>
            <tr><th scope="row">1 kg</th><td>{fmtN(UNITES.kg.facteur)} g</td></tr>
            <tr><th scope="row">°F en °C</th><td>(°F − 32) ÷ 1,8</td></tr>
          </tbody>
        </table>
        <p className="aide">Cuillères de mesure rases. Un volume ne donne pas un poids : cela dépend de l'ingrédient.</p>
      </section>
      <section>
        <h2>Températures de référence</h2>
        <table>
          <tbody>
            <tr><th scope="row">Réfrigérateur</th><td>0 à +4 °C</td></tr>
            <tr><th scope="row">Congélateur</th><td>−18 °C</td></tr>
          </tbody>
        </table>
        <p className="aide">Source : fiche Anses citée plus bas. Les températures de cuisson, de crème ou de chocolat figureront dans chaque recette, avec sa source.</p>
      </section>
      <section>
        <h2>Conservation</h2>
        <ul className="puces">
          <li>Pâtisseries à base de crème et préparations maison : moins de 3 jours au réfrigérateur, sauf indication plus courte.</li>
          <li>Au réfrigérateur dans les 2 heures, jamais une nuit à température ambiante.</li>
          <li>Grande quantité : la répartir en petites portions pour qu'elle refroidisse plus vite.</li>
          <li>Ne pas recongeler un produit décongelé, le consommer rapidement.</li>
        </ul>
        <p className="aide">Repères de la fiche Anses citée plus bas. La fiche d'une recette peut être plus stricte, en particulier avec des œufs crus.</p>
      </section>
      <section>
        <h2>Minuteurs</h2>
        <p>Un minuteur garde l'heure exacte même si l'application se recharge. La sonnerie demande que l'application reste ouverte et l'écran allumé : le téléphone peut la bloquer en veille.</p>
      </section>
      <Transfert titre="Sauvegarde des favoris et de la liste" objet="les favoris et la liste" nom="patisserie-favoris-liste.json" maj={maj}
        intro="Favoris, liste de courses et portions réglées restent sur cet appareil. Un fichier permet de les reprendre ailleurs."
        exporterTexte={() => exporter(etat)} lire={lireListe} />
      <Transfert titre="Sauvegarde et transfert des moules" objet="les moules" nom="patisserie-moules.json" maj={maj} vide={!etat.moules.length}
        intro={etat.moules.length ? `Moules enregistrés sur cet appareil : ${etat.moules.length}.` : 'Aucun moule à exporter pour le moment.'}
        exporterTexte={() => exporterMoules(etat)} lire={lireMoules} />
      <section>
        <h2>Sources et limites</h2>
        <Sources liste={SOURCES} />
        <ul className="puces">
          <li>Seules les recettes sourcées et validées entrent au menu. La source figure sur chaque fiche.</li>
          <li>Les allergènes viennent des ingrédients déclarés. L'application ne connaît ni les traces ni la composition des marques.</li>
          <li>« Sans gluten » et « sans lactose » sont déduits des ingrédients. Dans le doute, la mention n'apparaît pas.</li>
        </ul>
      </section>
    </>
  )
}
