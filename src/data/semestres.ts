import type { SemestreId } from '../types'

// Chronologie : les semestres sans réalisation s’affichent comme « étape à compléter ».
// Les réalisations d’un semestre sont rattachées automatiquement depuis data/realisations.ts.
export interface Semestre {
  id: SemestreId
  annee: string
  etat: 'terminé' | 'en cours' | 'à venir'
  resume?: string
}

export const semestres: Semestre[] = [
  { id: 'S1', annee: 'BUT 1', etat: 'terminé', resume: 'Premières interventions de maintenance et première analyse de risques.' },
  { id: 'S2', annee: 'BUT 1', etat: 'terminé', resume: 'Projet GIM’ÉOLE, automatisme et étude documentaire.' },
  { id: 'S3', annee: 'BUT 2', etat: 'en cours', resume: 'Analyse d’une maquette didactique pneumatique ; travaux en cours.' },
  { id: 'S4', annee: 'BUT 2', etat: 'à venir' },
  { id: 'S5', annee: 'BUT 3', etat: 'à venir' },
  { id: 'S6', annee: 'BUT 3', etat: 'à venir' },
]

export const connaissancesAcquises = [
  'Fonctionnement et maintenance élémentaire d’une machine à laver (moteur, transmission, résistance, pompe de vidange).',
  'Analyse de risques par phase de vie et lecture de normes de sécurité.',
  'Plan de maintenance préventive, bon de travail, stratégie de maintenance.',
  'Programmation d’un automate avec GRAFCET et PL7 Pro, câblage d’un banc d’essai.',
  'Choix d’instruments de mesure et rédaction d’un plan de mesure et de surveillance.',
  'Identification des constituants d’un système électropneumatique (SAÉ du S3, en cours).',
]

export const enCoursDeDeveloppement = [
  'Mise en fonctionnement et vérification des raccordements de la maquette pneumatique Parker / Festo.',
  'Passage des plans d’une éolienne à la fabrication, à l’assemblage et aux essais (GIM’ÉOLE).',
  'Utilisation de SolidWorks (niveau débutant).',
]

export const aApprofondir = ['Mécanique', 'Maintenance industrielle', 'Automatisme', 'Conception industrielle']
