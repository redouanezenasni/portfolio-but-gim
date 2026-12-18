import type { Competence, CompetenceId } from '../types'

// Les cinq compétences du référentiel BUT GIM.
// Les champs « appris », « difficultés » et « progression » sont des brouillons tirés de mes comptes rendus :
// relis-les, corrige-les et complète-les avec tes propres mots. Un champ vide s’affiche « À compléter ».
export const competences: Competence[] = [
  {
    id: 'C1',
    titre: 'Maintenir en condition opérationnelle un système pluritechnique',
    presentation:
      'Compétence centrée sur la maintenance : comprendre un système, repérer ses organes critiques, choisir une stratégie de maintenance et intervenir correctement.',
    implique: [
      'Décomposer un système et en établir la nomenclature (AC11.01).',
      'Identifier les organes critiques et construire un plan de maintenance préventive (AC11.02).',
      'Formaliser les outils, les critères de réussite et les règles de sécurité d’une intervention (AC11.03).',
    ],
    appris: [
      'Démonter un sous-ensemble, repérer un élément défaillant (calcaire sur une résistance) et décider d’une maintenance corrective (SAÉ 1.01).',
      'Rédiger une gamme de démontage / montage avec outillage, temps et remarques (SAÉ 1.01).',
      'Distinguer maintenance préventive systématique, conditionnelle, palliative et curative (SAÉ 2.01).',
      'Construire un plan de maintenance préventive et renseigner des bons de travail (SAÉ 2.01).',
    ],
    difficultes: [
      'Accès difficile à la résistance de la machine à laver (SAÉ 1.01).',
      'Repérage des câbles du pressostat (SAÉ 1.01).',
    ],
    progression: [
      'Vérifier le plan de maintenance de GIM’ÉOLE sur le prototype réel, pendant la fabrication et les essais en soufflerie.',
    ],
  },
  {
    id: 'C2',
    titre: 'Améliorer un système pluritechnique',
    presentation:
      'Compétence 2 du référentiel. Aucune réalisation n’y est encore rattachée dans ce portfolio.',
    implique: [],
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
