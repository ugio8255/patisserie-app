// Parcours complet de chaque recette sur le site publié : SITE=https://… npm run test:site
import { ATTENDUS } from '../attendus.js'
import { parcourirRecettes } from '../outils.js'

parcourirRecettes(ATTENDUS, () => process.env.SITE, 'site publié')
