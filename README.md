# Pâtisserie

Application de pâtisserie, pensée pour le téléphone, installable et utilisable hors ligne.

## Aide développeur

### Règle des missions

**N'ajouter aucun ingrédient, ne changer aucune quantité ni durée d'une mission sans le signaler dans le rapport final.**

Les recettes arrivent par lots sourcés. Une valeur absente de la source ne s'invente pas : le champ reste vide s'il est facultatif, sinon la recette attend.

### Commandes

| Commande | Effet |
|---|---|
| `npm run dev` | développement |
| `npm test` | tests de calcul, de données, de recherche, de restes et de courses |
| `npm run test:navigateur` | construit l'application et teste les parcours dans Chromium |
| `SITE=https://…/ npm run test:site` | contrôle le site publié |
| `npm run icones` | régénère les PNG depuis `public/icone.svg` |

Chaque envoi sur `master` lance les tests, puis publie sur GitHub Pages.

### Où ajouter quoi

| Quoi | Fichier |
|---|---|
| Catégorie | `src/donnees/categories.js` |
| Ingrédient utilisable, rayon, allergènes, règle de recalcul | `src/donnees/produits.js` |
| Rayon, unité | `src/donnees/referentiels.js` |
| Forme de moule | `FORMES` dans `src/lib/moules.js`, et `DIMS` dans `src/ecrans/Moules.jsx` |
| Recette | `src/donnees/recettes/<identifiant>.js`, puis `RECETTES` dans `index.js` |

Une recette entre au menu seulement si `statut` vaut `'validee'`, si elle a au moins une source liée et si le contrôle ne trouve aucun défaut. Un défaut fait aussi échouer `npm test`, donc la publication. Chaque défaut est nommé.

Après le premier lot, les contrôles « aucune recette » (`verifierSansRecette`) sont à remplacer par le contrôle des recettes attendues.

### Recette

| Champ | Contenu |
|---|---|
| `id`, `nom` | identifiant stable en minuscules et tirets, nom affiché |
| `categories` | identifiants, la principale d'abord |
| `etiquettes` | textes libres, lus par la recherche |
| `portions` | portions de référence |
| `temps` | `{ preparation, cuisson, repos }` en minutes ou `[min, max]`, `total` si la source en donne un autre que la somme |
| `difficulte` | `facile`, `moyenne`, `difficile` |
| `ustensiles` | liste de textes |
| `moule` | `{ nom, forme, dimensions de la forme, hauteur, volume, fondAmovible, methode }` ; `methode` : `surface` (fonds de tarte, biscuits étalés) ou `volume` (pâtes versées, entremets) |
| `ingredients`, `etapes` | voir plus bas |
| `substitutions` | `{ ingredient, par, limites, allergenes }` |
| `conservation` | `{ temperatureAmbiante, refrigerateur, congelation }` |
| `sources` | `{ titre, auteur, url }` en https |
| `statut` | `a-valider` ou `validee` |
| `notes` | limites de la recette |

« Sans gluten » et « sans lactose » sont déduits des ingrédients, jamais déclarés.

### Ingrédient

`id`, `produit` (clé de `produits.js`), `quantite` (nombre, `[min, max]` ou `null`), `unite`, `mesure` (obligatoire si `quantite` vaut `null` : « un peu »), `groupe` (la préparation : pâte, crème…), `preparation`, `facultatif`. Nom, rayon, allergènes et règle viennent du produit ; les écrire dans l'ingrédient les précise.

`regle` : un nom, ou `{ type, part, note }`. Sans `type`, celui du produit est gardé.

| Règle | Recalcul |
|---|---|
| `proportionnel` | par défaut |
| `levure`, `sel`, `arome` | hausse réduite (`part`), baisse proportionnelle, mention d'ajustement |
| `gelatine` | proportionnel, arrondi signalé |
| `oeuf` | arrondi à l'œuf entier, signalé |
| `fixe` | inchangé |

### Étape

`titre`, `texte`, `phase` (`preparation`, `cuisson`, `repos`), `ingredients`, `durees` (`[{ nom, minutes }]`, `nom` obligatoire s'il y en a plusieurs), `temperature` (`{ valeur, lieu }` en °C), `signe` (signe de réussite).

- Chaque durée a son minuteur. Une durée écrite dans `texte` est refusée : la déclarer dans `durees`.
- Ne pas écrire de quantité dans `texte`, elle ne suivrait pas les portions : écrire `{identifiant}`.
- Dans `ingredients`, un identifiant reprend la quantité totale, `{ id, quantite }` une part de la quantité de référence (la somme des parts doit égaler le total), `{ id, mention }` ajoute une précision.

### Tests

Les données de `tests/fixtures` ne servent qu'au mode `essai`. Un test vérifie qu'elles sont absentes de la version publiée.
