// Parcours complet de chaque recette, sur la version à publier.
import { after, before } from 'node:test'
import { ATTENDUS } from '../attendus.js'
import { parcourirRecettes, servir } from '../outils.js'

let site
before(async () => { site = await servir('dist', 4494) })
after(() => site.fermer())
parcourirRecettes(ATTENDUS, () => site.url, 'parcours complet')
