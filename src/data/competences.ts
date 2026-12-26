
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
    appris: [],
    difficultes: [],
    progression: [],
  },
  {
    id: 'C3',
    titre: 'Organiser l’installation d’un système pluritechnique',
    presentation:
      'Compétence centrée sur la préparation et la réalisation du raccordement d’un équipement, puis la vérification de son fonctionnement.',
    implique: [
      'Préparer l’installation : fonctionnement attendu, composants, entrées/sorties, GRAFCET, schéma de commande (AC13.01).',
      'Exécuter une opération technique : programmer, câbler et vérifier sur un banc d’essai (AC13.02).',
    ],
    appris: [
      'Analyser un cahier des charges et repérer les entrées et sorties d’un automate (SAÉ 2.03).',
      'Écrire deux GRAFCET (fonctionnement normal et gestion des défauts) et les programmer sous PL7 Pro (SAÉ 2.03).',
      'Câbler un banc d’essai en 24 V continu et tester le fonctionnement par simulation des niveaux et des défauts (SAÉ 2.03).',
    ],
    difficultes: [],
    progression: [
      'Réaliser la partie puissance, non traitée dans la SAÉ 2.03 (pompes simulées par des sorties et des voyants).',
    ],
  },
  {
    id: 'C4',
    titre: 'Participer à la gestion des moyens techniques et humains d’un service',
    presentation:
      'Compétence 4 du référentiel. Le rattachement de l’étude documentaire sur Ampere Douai à cette compétence reste à confirmer.',
    implique: [],
    appris: [],
    difficultes: [],
    progression: [],
  },
  {
    id: 'C5',
    titre: 'Sécuriser le fonctionnement d’un système',
    presentation:
      'Compétence centrée sur la prévention : identifier les dangers, protéger les intervenants et préparer les contrôles qui garantissent un fonctionnement sûr.',
    implique: [
      'Identifier dangers, situations dangereuses et dommages pour chaque phase de vie d’un système.',
      'Choisir des protections adaptées (EPI, information, formation, protection intrinsèque).',
      'Préparer les mesures et la surveillance qui permettent de détecter une anomalie.',
    ],
    appris: [
      'Analyser les risques d’une machine à laver sur trois phases : mise en service, exploitation, maintenance (SAÉ 1.05).',
      'Relier une analyse de risque aux normes (ISO 12100, ISO 45001, NF C 18-510…) et aux conséquences d’un accident du travail (SAÉ 1.05).',
      'Choisir des instruments, des méthodes de mesure et des consignes de sécurité pour contrôler une éolienne (SAÉ 2.05).',
    ],
    difficultes: [],
    progression: [
      'Réaliser les mesures réelles prévues pendant la fabrication, l’assemblage et les essais de l’éolienne.',
    ],
  },
]

export const getCompetence = (id: string) => competences.find((c) => c.id === id)
export const idsCompetences: CompetenceId[] = competences.map((c) => c.id)
