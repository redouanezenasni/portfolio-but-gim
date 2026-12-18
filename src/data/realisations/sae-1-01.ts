import type { Realisation } from '../../types'

export const sae101: Realisation = {
  slug: 'sae-1-01',
  code: 'SAÉ 1.01 – Maintenir',
  titre: 'Intervention élémentaire sur une machine à laver Thomson AC11SP',
  semestre: 'S1',
  domaine: 'Maintenance industrielle',
  statut: 'Terminée',
  competences: ['C1'],
  misEnAvant: true,
  resume:
    'Étude du fonctionnement d’une machine à laver, démontage, identification des composants, recherche d’éléments défaillants et intervention de maintenance.',
  travaux: [
    'Étude du fonctionnement (fonction : laver, rincer et essorer ; principe d’action mécanique, thermique et chimique).',
    'Démontage et identification des composants : moteur, transmission poulies-courroie, résistance, pompe de vidange.',
    'Recherche d’éléments défaillants : accumulation massive de calcaire sur le thermoplongeur, d’où une maintenance corrective.',
    'Remplacement de la résistance, avec rédaction des gammes de démontage et de montage.',
  ],
  precisions: ['Travail réalisé en équipe avec Mohamed Yacine et Wesnerson, en BUT 1 (2025-2026).'],
  equipe: ['Redouane', 'Mohamed Yacine', 'Wesnerson'],
  blocs: [
    {
      titre: 'Composants étudiés',
      tableau: {
        entetes: ['Composant', 'Fonction', 'Point de maintenance relevé'],
        lignes: [
          ['Moteur', 'Convertir l’énergie électrique en énergie mécanique et entraîner le tambour (vitesse variable, double sens)', 'Surveillance de l’usure des charbons'],
          ['Transmission poulies-courroie', 'Transmettre la rotation du moteur au tambour, réduire la vitesse et augmenter le couple', '—'],
          ['Résistance', 'Convertir l’énergie électrique en énergie thermique pour chauffer le bain lessiviel', 'Sensible au calcaire, risque de surchauffe interne'],
          ['Pompe de vidange', 'Évacuer les eaux usées et de rinçage hors de la cuve (une hélice chasse l’eau)', 'Vérifier le filtre, qui peut être bloqué par des pièces de monnaie'],
        ],
      },
    },
    {
      titre: 'Préparation de l’intervention',
      liste: [
        'Fermer le robinet d’arrivée d’eau et débrancher la prise de la machine.',
        'Risques identifiés : coupures (tôles tranchantes) et écrasement (moteur lourd) ; port des gants obligatoire.',
        'Outillage choisi : tournevis cruciforme PZ2, clé plate 10 mm, clé à pipe 8 mm.',
      ],
    },
    {
      titre: 'Gammes réalisées',
      paragraphes: [
        'Deux gammes sont présentées : « Accès à la résistance » (débrancher la résistance, dévisser les fixations, tirer la résistance) et « Vider l’eau de la machine » (enlever le cache, enlever le capuchon).',
      ],
    },
    {
      titre: 'Difficultés techniques rencontrées',
      liste: ['Accès difficile à la résistance.', 'Repérage des câbles du pressostat.'],
    },
  ],
  preuves: [
    { label: 'Diaporama de la SAÉ 1.01', fichier: 'documents/sae-1-01-machine-a-laver.pdf', type: 'pdf' },
  ],
  photos: [
    { label: 'Machine à laver Thomson AC11SP (vue d’ensemble)' },
    { label: 'Résistance entartrée avant remplacement' },
    { label: 'Dépose de la résistance en cours' },
  ],
}
