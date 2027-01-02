# Pâtisserie

Application de pâtisserie, pensée pour le téléphone, installable et utilisable hors ligne.

## Aide développeur

### Règle des missions

**N'ajouter aucun ingrédient, ne changer aucune quantité ni durée d'une mission sans le signaler dans le rapport final.**

Les recettes arrivent par lots sourcés. Une valeur absente de la source ne s'invente pas : le champ reste vide s'il est facultatif, sinon la recette attend.

**Ne jamais remplacer une source donnée par la mission sans le signaler dans le rapport final.** Un lien mort est gardé et signalé.

### Commandes

| Commande | Effet |
|---|---|
| `npm run dev` | développement |
| `npm test` | tests de calcul, de données, de recherche, de restes et de courses |
| `npm run test:navigateur` | construit l'application et teste les parcours dans Chromium |
| `SITE=https://…/ npm run test:site` | contrôle le site publié |
| `npm run icones` | régénère les PNG depuis `public/icone.svg` |

Aspect : les couleurs sont en tête de `src/styles.css`. `--accent` sert aux aplats et aux traits, `--lien` au petit texte. `tests/aspect.js` contrôle contraste, zones tactiles de 44 px et débordement, que le téléphone soit en thème clair ou sombre : l'aspect est le même dans les deux cas.

Chaque envoi sur `master` lance les tests, puis publie sur GitHub Pages.

### Où ajouter quoi

| Quoi | Fichier |
|---|---|
| Catégorie | `src/donnees/categories.js` |
| Ingrédient utilisable, rayon, allergènes, règle de recalcul | `src/donnees/produits.js` |
| Rayon, unité | `src/donnees/referentiels.js` |
| Forme de moule | `FORMES` dans `src/lib/moules.js`, et `DIMS` dans `src/ecrans/Moules.jsx` |
| Recette | `src/donnees/recettes/<identifiant>.js`, puis `RECETTES` dans `index.js`, puis `FRAIS` dans `src/donnees/saisons.js` |
| Mois de saison d'un produit | `MOIS_PRODUITS` dans `src/donnees/saisons.js` |

Une recette entre au menu seulement si `statut` vaut `'validee'`, si elle a au moins une source liée et si le contrôle ne trouve aucun défaut. Un défaut fait aussi échouer `npm test`, donc la publication. Chaque défaut est nommé.

Chaque recette a aussi ses valeurs attendues dans `tests/attendus.js`, recopiées de la mission et non déduites de la fiche. Elles servent aux tests de calcul, aux parcours locaux et au contrôle du site publié.

### Recette

| Champ | Contenu |
|---|---|
| `id`, `nom` | identifiant stable en minuscules et tirets, nom affiché |
| `categories` | identifiants, la principale d'abord |
| `etiquettes` | textes libres, lus par la recherche |
| `portions` | portions de référence |
| `rendement` | si la référence n'est pas en portions simples : `{ nom, pluriel, pas, max, texte }` (g de crème, fonds de tarte) |
| `inclut` | `{ recette, etapes, apres, sans, part, facultatif }`, ou une liste (`etapes` : les n premières ou `[début, fin]` ; `apres` : les placer après n étapes propres ; `sans` : ingrédients non repris ; `part` : 0.5 pour une demi-quantité ; `facultatif: true` : base dont on peut se passer) : reprend les ingrédients et les premières étapes d'une autre recette, pour sa quantité de référence |
| `temps` | `{ preparation, cuisson, repos }` en minutes ou `[min, max]`, gestes sans minuteur compris, jamais plus courts que les durées des étapes ; `plus` : `['refroidissement']`, ce que la recette ne chiffre pas ; `total` si la source en donne un autre que la somme |
| `difficulte` | `facile`, `moyenne`, `difficile` |
| `ustensiles` | liste de textes |
| `moule` | `{ nom, forme, dimensions de la forme, hauteur, volume, fondAmovible, methode, unParPortion }` ; par surface, la hauteur peut manquer ; `unParPortion` : un moule par unité ; `methode` : `surface` (fonds de tarte, biscuits étalés) ou `volume` (pâtes versées, entremets) |
| `ingredients`, `etapes` | voir plus bas |
| `substitutions` | `{ ingredient, par, limites, allergenes }` |
| `conservation` | `{ temperatureAmbiante, refrigerateur, congelation }` |
| `sources` | `{ titre, auteur, url }` en https |
| `statut` | `a-valider` ou `validee` |
| `vigilance` | points de vigilance |
| `notes` | limites de la recette |

« Sans gluten » et « sans lactose » sont déduits des ingrédients, jamais déclarés.

### Saison

`FRAIS` donne les ingrédients frais principaux de chaque recette, `[]` pour « toute l'année » : une recette oubliée fait échouer `npm test`. La saison est faite des mois communs à ces ingrédients. Les mois viennent de l'ADEME ou du ministère de l'Agriculture, jamais d'une estimation. Zestes, cuillères de jus et décors facultatifs ne comptent pas. `MOIS_FETES` donne les mois d'une pâtisserie liée à une fête, et l'emporte.

### Ingrédient

`id`, `produit` (clé de `produits.js`), `quantite` (nombre, `[min, max]` ou `null`), `unite`, `mesure` (obligatoire si `quantite` vaut `null` : « un peu »), `groupe` (la préparation : pâte, crème…), `preparation`, `facultatif` (jamais compté comme manquant dans les restes), `pourMoule: true` (beurre et farine du moule, signalés à part dans les restes), `ou` (`{ nom, quantite, unite }` : autre choix, « ou 1 c. à café d'extrait »), `poidsUnite` (grammes par unité : affiche aussi le poids, pour la gélatine en feuilles), `achatPieces` (nombre de pièces à acheter quand la recette en prend une cuillère : jus de citron). Nom, rayon, allergènes et règle viennent du produit ; les écrire dans l'ingrédient les précise.

`regle` : un nom, ou `{ type, part, note }`. Sans `type`, celui du produit est gardé.

| Règle | Recalcul |
|---|---|
| `proportionnel` | par défaut |
| `levure`, `sel`, `arome` | hausse réduite (`part`), baisse proportionnelle, mention d'ajustement |
| `gelatine` | proportionnel, arrondi signalé |
| `oeuf` | arrondi à l'œuf entier, signalé |
| `fixe` | inchangé |

### Étape

`titre`, `texte`, `phase` (`preparation`, `cuisson`, `repos`), `ingredients`, `durees` (`[{ nom, minutes }]`, `nom` obligatoire s'il y en a plusieurs, `inclus: true` pour un repère compris dans une autre durée), `attente` (attente sans nombre dans la source : « une nuit au réfrigérateur »), `temperature` (`{ valeur, lieu }` en °C, `valeur` ou `[min, max]`), `signe` (signe de réussite).

- Chaque durée a son minuteur. Une durée écrite dans `texte` est refusée : la déclarer dans `durees`.
- Ne pas écrire de quantité dans `texte`, elle ne suivrait pas les portions : écrire `{identifiant}`.
- Dans `ingredients`, un identifiant reprend la quantité totale, `{ id, quantite }` une part de la quantité de référence (la somme des parts doit égaler le total), `{ id, mention }` ajoute une précision.

### Tests

Les données de `tests/fixtures` ne servent qu'au mode `essai`. Un test vérifie qu'elles sont absentes de la version publiée.
