import type { CompetenceId } from '../types'

// Autoévaluation : À RENSEIGNER MANUELLEMENT après validation des modalités demandées par l’IUT.
// Aucun pourcentage n’est calculé. Une valeur vide s’affiche « À renseigner ».
// Les réalisations et les preuves, elles, sont reliées automatiquement depuis data/realisations.ts.
export interface AutoEvaluation {
  pointsForts: string[]
  difficultes: string[]
  objectifs: string[]
  positionnement: string // texte libre, ex. selon la grille de ton IUT
}

const vide = (): AutoEvaluation => ({ pointsForts: [], difficultes: [], objectifs: [], positionnement: '' })

export const autoevaluation: Record<CompetenceId, AutoEvaluation> = {
  C1: vide(),
  C2: vide(),
  C3: vide(),
  C4: vide(),
  C5: vide(),
}
