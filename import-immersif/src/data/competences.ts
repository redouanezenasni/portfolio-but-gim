
import type { Competence, CompetenceId } from '../types'

// Les cinq compétences du référentiel BUT GIM.
export const competences: Competence[] = [
  {
    id: 'C1',
    titre: 'Maintenir en condition opérationnelle un système pluritechnique',
    presentation:
      'La maintenance consiste à comprendre le fonctionnement d’une machine, à repérer les éléments qui peuvent s’user ou tomber en panne et à prévoir les interventions nécessaires pour la garder en bon état.',
    implique: [
      'Comprendre comment fonctionne un système et identifier les différents éléments qui le composent (AC11.01).',
      'Repérer les pièces importantes à surveiller et prévoir les opérations de maintenance adaptées (AC11.02).',
      'Préparer une intervention en choisissant les outils nécessaires, les étapes à suivre et les règles de sécurité à respecter (AC11.03).',
    ],
    appris: [
      'Démonter une machine à laver, identifier ses composants et repérer un problème lié à l’accumulation de calcaire sur la résistance (SAÉ 1.01).',
      'Préparer une gamme de démontage et de remontage en indiquant les outils nécessaires, le temps prévu et les remarques utiles (SAÉ 1.01).',
      'Découvrir les différentes méthodes de maintenance : préventive systématique, conditionnelle, palliative et corrective (SAÉ 2.01).',
      'Participer à la création d’un plan de maintenance préventive et à la rédaction de bons de travail pour le projet GIM’ÉOLE (SAÉ 2.01).',
    ],
    difficultes: [
      'L’accès à la résistance de la machine à laver était difficile, ce qui a demandé de bien repérer les différentes étapes du démontage (SAÉ 1.01).',
      'Le repérage des câbles du pressostat n’était pas évident au début (SAÉ 1.01).',
    ],
    progression: [
      'J’aimerais mettre en pratique le plan de maintenance de GIM’ÉOLE sur le prototype réel, notamment pendant sa fabrication et les essais en soufflerie.',
    ],
  },
  {
    id: 'C2',
    titre: 'Améliorer un système pluritechnique',
    presentation:
      'Améliorer un système, c’est chercher à le faire évoluer pour qu’il réponde mieux à ses besoins. Cela peut passer par le remplacement d’un composant, l’adaptation d’un équipement ou la recherche d’une solution pour améliorer son fonctionnement.',
    implique: [
      'Comprendre les composants : identifier les différents éléments d’un système et comprendre leur rôle dans son fonctionnement (AC12.01).',
      'Remplacer un composant : suivre les étapes nécessaires pour démonter un ancien élément et installer un nouveau composant (AC12.02).',
      'Préparer une amélioration : rechercher les informations techniques nécessaires pour choisir et réaliser la mise à niveau du système (AC12.03).',
    ],
    
    appris: [
      'Comprendre le fonctionnement d’un démarrage moteur et découvrir l’intérêt d’utiliser un variateur électronique pour faire évoluer son fonctionnement (SAÉ 1.02).',
      'Comparer une installation existante avec une nouvelle solution technique, notamment à travers les schémas électriques avant et après modification (SAÉ 1.02).',
      'Découvrir les différences entre un système pneumatique et un système électrique pour déplacer une charge (SAÉ 2.02).',
      'Comparer plusieurs solutions techniques, comme le moteur pas à pas et le servomoteur, en tenant compte des contraintes de l’installation (SAÉ 2.02).',
      'Réaliser des calculs de dimensionnement et comprendre leur importance dans le choix d’un nouvel équipement (SAÉ 2.02).',
    ],
    difficultes: [
      'Comprendre le fonctionnement de certains composants électriques et leur rôle dans le démarrage du moteur (SAÉ 1.02).',
      'Identifier les modifications nécessaires entre le schéma électrique initial et celui avec le variateur (SAÉ 1.02).',
      'Comprendre les caractéristiques techniques des différentes solutions d’actionnement et savoir les comparer (SAÉ 2.02).',
      'Réaliser et interpréter les calculs de dimensionnement pour vérifier si la solution choisie répond aux contraintes imposées (SAÉ 2.02).',
    ],
    progression: [
      'M’améliorer dans la lecture et la réalisation de schémas électriques.',
      'Être plus à l’aise dans le choix d’une solution technique en comparant ses avantages, ses limites et son coût.',
      'Progresser dans les calculs de dimensionnement et apprendre à mieux justifier mes choix techniques.',
    ],

  },
  
  {
    id: 'C3',
    titre: 'Organiser l’installation d’un système pluritechnique',
    presentation:
      'Organiser l’installation d’un système, c’est préparer les différents éléments avant de les mettre en service. Il faut comprendre le fonctionnement attendu, identifier les composants nécessaires, préparer les schémas et prévoir les opérations à réaliser.',
    implique: [
      'Préparer une installation en identifiant les composants, les entrées et les sorties, et en définissant le fonctionnement attendu à l’aide d’outils adaptés (AC13.01).',
      'Réaliser les opérations nécessaires à l’installation : programmation, câblage et vérification du fonctionnement sur un banc d’essai (AC13.02).',
    ],
    appris: [
      'Analyser le cahier des charges d’une installation et identifier les composants nécessaires à l’automatisation d’une perceuse à colonne (SAÉ 1.03).',
      'Étudier les circuits électriques de puissance et de commande, ainsi que les dispositifs de protection et de sécurité (SAÉ 1.03).',
      'Participer à la préparation des schémas électriques et du plan d’implantation de l’armoire (SAÉ 1.03).',
      'Lire un cahier des charges et identifier les entrées et les sorties nécessaires au fonctionnement d’un système automatisé (SAÉ 2.03).',
      'Construire deux GRAFCET pour décrire le fonctionnement normal du système et la gestion des défauts (SAÉ 2.03).',
      'Programmer le fonctionnement de l’installation avec le logiciel PL7 Pro (SAÉ 2.03).',
      'Vérifier le fonctionnement du programme en simulant les niveaux d’eau et différentes situations de défaut à l’aide de voyants (SAÉ 2.03).',
    ],
    difficultes: [
      'Comprendre le fonctionnement global de la perceuse à colonne et identifier le rôle des différents composants électriques (SAÉ 1.03).',
      'Comprendre l’organisation des circuits de puissance et de commande et les dispositifs de sécurité (SAÉ 1.03).',
      'Traduire le cahier des charges en étapes de fonctionnement claires pour construire le GRAFCET (SAÉ 2.03).',
      'Bien comprendre les transitions et les conditions nécessaires au passage d’une étape à une autre (SAÉ 2.03).',
      'Repérer les entrées et les sorties de l’automate pour réaliser correctement le câblage (SAÉ 2.03).',
    ],
    progression: [
      'M’améliorer dans la lecture et la réalisation de schémas électriques.',
      'Gagner en autonomie dans la préparation, le câblage et le raccordement des équipements.',
      'Être davantage capable de diagnostiquer et de corriger les défauts d’une installation automatisée.',
    ],
  },

  {
    id: 'C4',
    titre: 'Participer à la gestion des moyens techniques et humains d’un service',
    presentation:
      'Cette compétence consiste à comprendre comment un service s’organise pour fonctionner correctement. Il faut prendre en compte les personnes, les équipements, les interventions et les informations nécessaires pour assurer le bon déroulement des activités.',
    implique: [
      'Utiliser un vocabulaire technique adapté pour communiquer et présenter des informations dans un contexte industriel (AC14.01).',
      'Traiter et organiser des informations techniques afin de les exploiter et de répondre aux besoins d’un service (AC14.04).',
    ],
    appris: [
      'Découvrir comment un service maintenance s’organise au sein d’une entreprise industrielle à travers l’étude d’Ampere Douai (SAÉ 2.04).',
      'Comprendre les différents niveaux de maintenance ainsi que les stratégies préventive, corrective et prédictive (SAÉ 2.04).',
      'Découvrir le rôle de la GMAO dans le suivi des interventions et la gestion des informations de maintenance (SAÉ 2.04).',
      'Comprendre l’importance de la planification et de la gestion des pièces détachées pour limiter les interruptions de production (SAÉ 2.04).',
      'Sélectionner, trier et organiser des informations techniques pour les présenter clairement sur une affiche réalisée en groupe (SAÉ 2.04).',
      'Utiliser un vocabulaire adapté pour expliquer l’organisation et les méthodes de maintenance industrielle (SAÉ 2.04).',
    ],
    difficultes: [
      'Trier les nombreuses informations recueillies par le groupe pour ne conserver que les éléments les plus importants pour l’affiche.',
      'Comprendre certaines notions liées à l’organisation de la maintenance industrielle et les reformuler avec des mots simples.',
      'Organiser les informations de manière claire pour que l’affiche soit compréhensible et agréable à lire.',
    ],
    progression: [
      'Approfondir ma compréhension de l’organisation d’un service maintenance et des relations entre les différents services d’une entreprise.',
      'M’améliorer dans le traitement et l’analyse d’informations techniques provenant de différentes sources.',
      'Gagner en aisance pour présenter des informations techniques à l’oral et utiliser un vocabulaire professionnel adapté.',
    ],
  },

  {
    id: 'C5',
    titre: 'Sécuriser le fonctionnement d’un système',
    presentation:
      'Compétence centrée sur la prévention : identifier les dangers, protéger les intervenants et préparer les contrôles qui garantissent un fonctionnement sûr.',
    implique: [
  'Identifier les dangers et les situations dangereuses liés à un système, en tenant compte de ses différentes phases de vie (AC15.01).',
  'Choisir les moyens de prévention et de protection adaptés pour limiter les risques et permettre aux personnes d’intervenir en sécurité (AC15.02).',
  'Utiliser les outils et les méthodes adaptés pour réaliser des mesures et des contrôles permettant de vérifier le bon fonctionnement d’un système (AC15.03).',
],
    appris: [
  'Analyser les risques liés à une machine à laver en étudiant trois phases : la mise en service, l’exploitation et la maintenance (SAÉ 1.05).',
  'Comprendre l’intérêt des normes de sécurité, et faire le lien entre les risques professionnels et leurs conséquences (SAÉ 1.05).',
  'Identifier les instruments de mesure, les méthodes de contrôle et les consignes de sécurité nécessaires pour vérifier une éolienne dans le cadre du projet GIM’ÉOLE (SAÉ 2.05).',
],
    difficultes: [
    'Identifier tous les dangers possibles sur les différentes phases de vie d’une machine à laver.',
    'Évaluer les risques et choisir les mesures de prévention les plus adaptées.',
    'Choisir les instruments de mesure adaptés aux contrôles à réaliser sur l’éolienne.',
    'Comprendre comment interpréter les résultats des mesures pour vérifier le fonctionnement du système.',
  ],
    progression: [
  'Réaliser les mesures réelles prévues pendant la fabrication et l’assemblage de l’éolienne.',
  'Gagner en autonomie dans le choix et l’utilisation des instruments de mesure et de contrôle.',
  'M’améliorer dans l’interprétation des résultats pour repérer les anomalies et vérifier que le système fonctionne correctement.',
],
  },
]

export const getCompetence = (id: string) => competences.find((c) => c.id === id)
export const idsCompetences: CompetenceId[] = competences.map((c) => c.id)
