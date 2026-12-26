
import type { Realisation } from '../../types'
import { sae101 } from './sae-1-01'
import { sae102 } from './sae-1-02'
import { sae105 } from './sae-1-05'
import { sae201 } from './sae-2-01'
import { sae202 } from './sae-2-02'
import { sae203 } from './sae-2-03'
import { sae205 } from './sae-2-05'
import { etudeAmpere } from './etude-ampere'
import { maquetteS3 } from './maquette-s3'

// Pour ajouter une réalisation : crée un fichier sur le modèle de sae-1-01.ts et ajoute-le à cette liste.
export const realisations: Realisation[] = [
  sae101,
  sae102,
  sae105,
  sae201,
  sae202,
  sae203,
  sae205,
  etudeAmpere,
  maquetteS3,
]

export const getRealisation = (slug: string) => realisations.find((r) => r.slug === slug)
