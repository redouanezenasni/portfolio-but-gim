
import type { SemestreId } from '../types'

export interface Semestre {
  id: SemestreId
  annee: string
  etat: 'terminé' | 'en cours' | 'à venir'
  resume?: string
}

export const semestres: Semestre[] = [
  {
    id: 'S1',
    annee: 'BUT 1',
    etat: 'terminé',
    resume: 'Découverte de la maintenance industrielle à travers les premières interventions techniques et l’analyse des risques.',
  },
  {
    id: 'S2',
    annee: 'BUT 1',
    etat: 'terminé',
    resume: 'Approfondissement des connaissances avec le projet GIM’ÉOLE, l’automatisme et l’étude de l’organisation de la maintenance.',
  },
  {
    id: 'S3',
    annee: 'BUT 2',
    etat: 'en cours',
    resume: 'Développement des compétences en systèmes pluritechniques, notamment à travers l’étude d’une maquette didactique pneumatique.',
  },
  {
    id: 'S4',
    annee: 'BUT 2',
    etat: 'à venir',
  },
  {
    id: 'S5',
    annee: 'BUT 3',
    etat: 'à venir',
  },
  {
    id: 'S6',
    annee: 'BUT 3',
    etat: 'à venir',
  },
]
