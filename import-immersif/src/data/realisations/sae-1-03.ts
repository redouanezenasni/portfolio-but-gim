
import type { Realisation } from '../../types'

export const sae103: Realisation = {
  slug: 'sae-1-03',
  code: 'SAÉ 1.03 – Préparer l’installation',
  titre: 'Préparer l’installation automatisée d’une perceuse à colonne',
  semestre: 'S1',
  domaine: 'Installation électrique et automatisme',
  statut: 'Terminée',
  competences: ['C3'],
  resume:
    'Étude d’une perceuse à colonne dont l’avance verticale doit être automatisée. Le travail consiste à analyser le besoin, identifier les composants nécessaires, préparer les schémas électriques et organiser l’installation.',
  travaux: [
    'Analyse du cahier des charges et compréhension du fonctionnement attendu de la perceuse.',
    'Identification des composants électriques, des moteurs, des protections et des capteurs de fin de course.',
    'Étude du fonctionnement de la commande et des dispositifs de sécurité, notamment l’arrêt d’urgence.',
    'Participation à la réalisation des schémas électriques avec Schemaplic.',
    'Participation à la préparation du plan d’implantation de l’armoire électrique.',
    'Travail en binôme sur la préparation de l’installation et les solutions techniques.',
  ],
  precisions: [
    'Le projet a été réalisé en binôme. Les différentes étapes de préparation ont été travaillées ensemble.',
    'Les schémas électriques réalisés sur WinRelais ont principalement été pris en charge par mon binôme.',
    'Le travail présenté porte sur l’étude et la préparation de l’installation ; il ne s’agit pas d’une installation complète mise en service.',
  ],
  equipe: ['Redouane Zenasni', 'Mohamed Yacine Merbah'],
  blocs: [
    {
      titre: 'Système étudié',
      paragraphes: [
        'Le système étudié est une perceuse à colonne utilisée pour réaliser des opérations de perçage, de pointage et d’alésage.',
        'L’objectif est d’automatiser son avance verticale tout en assurant la sécurité du fonctionnement grâce aux capteurs de fin de course, aux commandes du pupitre et à l’arrêt d’urgence.',
      ],
    },
    {
      titre: 'Préparation de l’installation',
      liste: [
        'Étude des circuits de puissance et de commande.',
        'Identification des protections électriques et des organes de commande.',
        'Prise en compte des capteurs de position pour gérer les déplacements.',
        'Préparation de l’organisation des composants dans l’armoire électrique.',
      ],
    },
    {
      titre: 'Travail en binôme',
      paragraphes: [
        'Nous avons travaillé ensemble sur l’analyse du système et la préparation de la solution. Mon binôme a principalement pris en charge la réalisation des schémas sur WinRelais.',
      ],
    },
  ],
  preuves: [
  {
    label: 'Compte rendu SAÉ 1.03',
    fichier: 'documents/SAE 1.03.pdf',
    type: 'pdf',
  },
  {
    label: 'Diaporama de présentation SAÉ 1.03',
    fichier: 'documents/SAE 1.03 diaporama.pdf',
    type: 'pdf',
  },
],
  photos: [
    { label: 'Perceuse à colonne étudiée (photo à ajouter)' },
    { label: 'Schéma électrique réalisé avec Schemaplic (à ajouter)' },
    { label: 'Plan d’implantation de l’armoire électrique (à ajouter)' },
  ],
}
