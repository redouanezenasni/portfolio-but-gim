import type { Realisation } from '../../types'

export const etudeAmpere: Realisation = {
  slug: 'etude-ampere-douai',
  code: 'Étude documentaire',
  titre: 'Management et maintenance industrielle chez Ampere Douai',
  semestre: 'S2',
  domaine: 'Management de la maintenance',
  statut: 'Terminée',
  competences: [],
  noteCompetences: 'Rattachement aux compétences à confirmer.',
  resume:
    'Travail documentaire sur le management et la maintenance industrielle chez Ampere Douai, présenté sous forme d’affiche (juin 2026).',
  travaux: [
    'Présentation du site (carrosserie-montage 100 % électrique) et de l’organisation de la maintenance.',
    'Les cinq niveaux de maintenance, les trois stratégies (préventive, corrective, prédictive) et un processus de pilotage en six étapes.',
    'Pilotage des interventions : GMAO, magasin de pièces, planification, marche dégradée.',
    'Un exemple d’amélioration continue et des indicateurs clés.',
  ],
  precisions: [
    'Il s’agit d’une étude documentaire. Elle ne constitue ni une expérience professionnelle ni une visite du site.',
    'Travail d’équipe : Redouane Zenasni, Mohamed Merbah, Melvinn Carry, Brice Nougaret.',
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
      titre: 'Sources',
      paragraphes: ['Photographie © Renault Group ; icônes de la bibliothèque Canva (mentions portées sur l’affiche).'],
    },
  ],
  preuves: [{ label: 'Affiche de l’étude documentaire', fichier: 'documents/etude-ampere-douai.pdf', type: 'pdf' }],
  photos: [{ label: 'Affiche en situation de présentation (à ajouter)' }],
}
