export type CompetenceId = 'C1' | 'C2' | 'C3' | 'C4' | 'C5'
export type SemestreId = 'S1' | 'S2' | 'S3' | 'S4' | 'S5' | 'S6'

export interface Competence {
  id: CompetenceId
  titre: string
  presentation: string
  implique: string[]
  appris: string[]
  difficultes: string[]
  progression: string[]
}

export interface Preuve {
  label: string
  /** chemin relatif à public/, ex. 'documents/sae-1-01.pdf' */
  fichier: string
  type: 'pdf' | 'image' | 'video'
  note?: string
}

export interface Photo {
  /** Nom de l’emplacement affiché tant qu’aucune image n’est fournie */
  label: string
  /** chemin relatif à public/, ex. 'images/sae-1-01-moteur.jpg'. Laisser vide = emplacement temporaire */
  src?: string
  alt?: string
}

export interface Bloc {
  titre: string
  paragraphes?: string[]
  liste?: string[]
  tableau?: { entetes: string[]; lignes: string[][] }
}

export interface Realisation {
  slug: string
  code: string
  titre: string
  semestre: SemestreId
  domaine: string
  statut: 'Terminée' | 'En cours'
  competences: CompetenceId[]
  /** Précision affichée quand le rattachement aux compétences est à confirmer ou nuancé */
  noteCompetences?: string
  resume: string
  travaux: string[]
  precisions: string[]
  equipe: string[]
  blocs: Bloc[]
  preuves: Preuve[]
  photos: Photo[]
  misEnAvant?: boolean
  /** Lien vers une page détaillée du site, ex. '/projet-gimeole' */
  pageDediee?: { to: string; label: string }
}
