
import type { Realisation } from '../../types'

export const sae102: Realisation = {
  slug: 'sae-1-02',
  code: 'SAÉ 1.02 – Améliorer',
  titre: 'Remplacement d’un démarrage moteur par un variateur électronique',
  semestre: 'S1',
  domaine: 'Électrotechnique',
  statut: 'Terminée',
  competences: ['C2'],
  resume:
    'Étude du remplacement d’un démarrage direct bidirectionnel par un variateur électronique afin de faire évoluer la commande et le fonctionnement d’un moteur.',
  travaux: [
    'Étude du fonctionnement du système de démarrage moteur existant.',
    'Identification des composants électriques et des protections.',
    'Comparaison du démarrage direct et d’une solution avec variateur électronique.',
    'Réalisation des schémas électriques avant et après modification.',
    'Préparation des étapes de remplacement et prise en compte des règles de sécurité.',
  ],
  precisions: [
    'Le travail porte sur l’étude et la préparation d’une modification de l’installation.',
    'Ne pas confondre l’étude de la solution avec une modification réellement réalisée sur une installation.',
  ],
  equipe: [],
  blocs: [
    {
      titre: 'Objectif de la SAÉ',
      paragraphes: [
        'Étudier une solution permettant de remplacer un démarrage direct bidirectionnel par un variateur électronique.',
        'Cette étude permet de comprendre les changements à apporter à une installation électrique et les avantages attendus de cette évolution.',
      ],
    },
  ],
  preuves: [
    {
      label: 'Document de la SAÉ 1.02',
      fichier: 'documents/SAE 1.02 .pptx.pdf',
      type: 'pdf',
    },
  ],
  photos: [],
}
