import type { Realisation } from '../../types'

export const sae204: Realisation = {
  slug: 'sae-2-04',
  code: 'SAÉ 2.04 – Gestion de la maintenance',
  titre: 'Management et maintenance industrielle chez Ampere Douai',
  semestre: 'S2',
  domaine: 'Management de la maintenance',
  statut: 'Terminée',
  competences: ['C4'],
  resume:
    'Travail documentaire sur le management et la maintenance industrielle chez Ampere Douai, présenté sous forme d’affiche (juin 2026).',
  travaux: [
    'Présentation du site (carrosserie-montage 100 % électrique) et de l’organisation de la maintenance.',
    'Les cinq niveaux de maintenance, les trois stratégies (préventive, corrective, prédictive) et un processus de pilotage en six étapes.',
    'Pilotage des interventions : GMAO, magasin de pièces, planification, marche dégradée.',
    'Un exemple d’amélioration continue et des indicateurs clés.',
  ],
  precisions: [
  'Il s’agit d’une étude documentaire sur l’organisation de la maintenance industrielle chez Ampere Douai.',
  'La visite du site et les échanges avec l’interlocuteur ont été réalisés par deux membres du groupe. Ils nous ont ensuite transmis leurs notes, les réponses obtenues et les photos pour que nous puissions exploiter ces informations ensemble.',
  'J’ai participé au travail collectif d’analyse des informations et à la réalisation de l’affiche. Je n’ai pas participé directement à la visite de l’usine.',
],
  equipe: ['Redouane Zenasni', 'Mohamed Merbah', 'Melvinn Carry', 'Brice Nougaret'],
  blocs: [
    {
      titre: 'Les cinq niveaux de maintenance présentés',
      tableau: {
        entetes: ['Niveau', 'Description', 'Intervenant principal'],
        lignes: [
          ['1', 'Contrôle simple et opérations courantes', 'Opérateur de ligne'],
          ['2', 'Dépannage courant', 'Technicien de maintenance'],
          ['3', 'Diagnostic complexe et réparation', 'Technicien spécialisé'],
          ['4', 'Travaux lourds / rénovation partielle', 'Équipe spécialisée ou atelier'],
          ['5', 'Rénovation complète / reconstruction', 'Constructeur ou prestataire'],
        ],
      },
    },
    {
      titre: 'Exemple d’amélioration continue décrit sur l’affiche',
      paragraphes: [
        'Problème : démontage difficile des tuyaux sur les armoires de peinture, outils inadaptés, temps d’intervention trop long.',
        'Décision : remontée du besoin par les techniciens, écoute de l’équipe, achat de clés adaptées. Gain indiqué : temps d’intervention divisé par 3.',
      ],
    },
    {
  titre: 'Ce que j’ai appris',
  liste: [
    'Comprendre comment un service maintenance organise ses interventions.',
    'Différencier les cinq niveaux de maintenance et les stratégies préventive, corrective et prédictive.',
    'Comprendre le rôle de la GMAO dans le suivi des interventions.',
    'Identifier l’importance de la gestion des pièces détachées et de la planification.',
    'Comprendre les échanges entre les équipes de maintenance et de production.',
    'Sélectionner et organiser des informations techniques pour les présenter clairement.',
  ],
},
    {
      titre: 'Sources',
      paragraphes: ['Photographie © Renault Group ; icônes de la bibliothèque Canva (mentions portées sur l’affiche).'],
    },
  ],
  preuves: [{ label: 'Affiche de l’étude documentaire', fichier: 'documents/etude-ampere-douai.pdf', type: 'pdf' }],
  photos: [{ label: 'Affiche en situation de présentation (à ajouter)' }],
}
