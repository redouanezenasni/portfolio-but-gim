
import type { Realisation } from '../../types'

export const sae202: Realisation = {
  slug: 'sae-2-02',
  code: 'SAÉ 2.02 – Améliorer',
  titre: 'Remplacement d’un vérin pneumatique par un actionneur électrique',
  semestre: 'S2',
  domaine: 'Automatisme et mécanique',
  statut: 'Terminée',
  competences: ['C2'],
  resume:
    'Étude du remplacement d’un vérin pneumatique sur une station d’assemblage par une solution électrique adaptée aux contraintes de fonctionnement.',
  travaux: [
    'Étude du fonctionnement de la station d’assemblage et du vérin pneumatique existant.',
    'Analyse des contraintes : charge à déplacer, course et temps de cycle.',
    'Comparaison de plusieurs solutions, notamment le moteur pas à pas et le servomoteur.',
    'Étude d’une solution avec servomoteur et vis à billes.',
    'Réalisation de calculs de dimensionnement et étude des adaptations nécessaires.',
    'Comparaison des avantages et des limites de la solution envisagée.',
  ],
  precisions: [
    'La SAÉ porte sur une étude de remplacement et le choix d’une solution technique.',
    'La solution proposée reste à confirmer par des mesures réelles et un devis.',
  ],
  equipe: [],
  blocs: [
    {
      titre: 'Objectif de la SAÉ',
      paragraphes: [
        'Rechercher une alternative électrique au vérin pneumatique utilisé sur une station d’assemblage.',
        'L’étude consiste à vérifier qu’une nouvelle solution peut répondre aux contraintes mécaniques et temporelles de l’installation.',
      ],
    },
  ],
  preuves: [
    {
      label: 'Document de la SAÉ 2.02',
      fichier: 'documents/SAÉ 2.02 - Remplacement Vérin.pdf',
      type: 'pdf',
    },
  ],
  photos: [],
}
