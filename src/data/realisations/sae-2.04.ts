
import type { Realisation } from '../../types'

export const sae204: Realisation = {
  slug: 'sae-2-04',
  code: 'SAÉ 2.04 – Gestion d’un service',
  titre: 'Management et maintenance industrielle chez Ampere Douai',
  semestre: 'S2',
  domaine: 'Organisation / Maintenance',
  statut: 'Terminée',
  competences: ['C4'],
  misEnAvant: true,
  resume:
    'Étude de l’organisation du service maintenance chez Ampere Douai : fonctionnement des équipes, stratégies de maintenance, gestion des interventions et moyens techniques pour limiter les arrêts de production.',
  travaux: [
    'Recherche et exploitation des informations disponibles sur Ampere Douai.',
    'Analyse de l’organisation du service maintenance et du rôle du chef d’équipe.',
    'Étude des différents niveaux et stratégies de maintenance utilisés dans l’industrie.',
    'Sélection et organisation des informations importantes à présenter.',
    'Participation à la rédaction et à la réalisation de l’affiche du groupe.',
  ],
  precisions: [
    'La visite de l’usine et les échanges avec l’interlocuteur ont été réalisés par deux autres membres du groupe. Les informations recueillies nous ont ensuite été transmises pour réaliser le travail collectif.',
    'Ma participation a principalement porté sur l’exploitation des informations, l’analyse du sujet et la réalisation de l’affiche.',
    'L’étude est documentaire : elle présente l’organisation de la maintenance chez Ampere Douai à partir des informations recueillies par le groupe.',
  ],
  equipe: [
    'Redouane Zenasni',
    'Mohamed Merbah',
    'Melvinn Carry',
    'Brice Nougaret',
  ],
  blocs: [
    {
      titre: 'Présentation de l’étude',
      paragraphes: [
        'Cette SAÉ porte sur l’organisation de la maintenance industrielle chez Ampere Douai. Le sujet consiste à comprendre comment le service maintenance s’organise pour anticiper les pannes et sécuriser la production.',
        'L’étude s’intéresse notamment aux personnes, aux méthodes et aux moyens techniques nécessaires pour assurer la disponibilité des équipements.',
      ],
    },
    {
      titre: 'Organisation du service maintenance',
      paragraphes: [
        'L’affiche présente le rôle du chef d’équipe maintenance, qui encadre les collaborateurs et participe à l’organisation des interventions.',
        'Elle met également en évidence les relations entre les équipes de maintenance, la production et les autres moyens du service.',
      ],
    },
    {
      titre: 'Stratégies et niveaux de maintenance',
      paragraphes: [
        'Nous avons étudié les cinq niveaux de maintenance ainsi que plusieurs stratégies : la maintenance corrective, préventive et prédictive.',
        'L’objectif est de comprendre comment anticiper les défaillances, choisir les interventions adaptées et limiter les interruptions de production.',
      ],
    },
    {
      titre: 'Gestion des moyens et des interventions',
      paragraphes: [
        'L’étude aborde l’utilisation de la GMAO pour suivre les interventions et conserver les informations liées à la maintenance.',
        'Elle présente aussi l’importance de la planification, de la gestion du magasin de pièces détachées et du suivi des indicateurs de performance.',
      ],
    },
    {
      titre: 'Ce que j’ai retenu',
      liste: [
        'Comprendre comment un service maintenance répartit les rôles et les responsabilités.',
        'Mieux connaître les différentes stratégies de maintenance.',
        'Comprendre l’intérêt de la GMAO pour organiser et suivre les interventions.',
        'Voir l’importance de la communication entre les équipes de maintenance et la production.',
        'Apprendre à sélectionner et présenter des informations techniques de façon claire.',
      ],
    },
  ],
  preuves: [
    {
      label: 'Affiche SAÉ 2.04 – Ampere Douai',
      fichier: 'documents/etude-ampere-douai.pdf',
      type: 'pdf',
    },
  ],
  photos: [],
}
