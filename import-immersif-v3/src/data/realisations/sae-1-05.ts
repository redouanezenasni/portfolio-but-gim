import type { Realisation } from '../../types'

export const sae105: Realisation = {
  slug: 'sae-1-05',
  code: 'SAÉ 1.05 – Sécuriser',
  titre: 'Évaluer les risques d’une intervention simple sur une machine à laver',
  semestre: 'S1',
  domaine: 'Sécurité et prévention des risques',
  statut: 'Terminée',
  competences: ['C5'],
  resume:
    'Évaluation des risques liés à une intervention sur une machine à laver : dangers, dommages potentiels, protections, et analyse des différentes phases de vie du système.',
  travaux: [
    'Identification des dangers, des situations dangereuses et des dommages sur trois phases de vie : mise en service, exploitation quotidienne, interventions de maintenance.',
    'Étude des protections : moyens, type de protection (EPI, information et formation…) et pistes d’amélioration.',
    'Étude des dommages : conséquences sociales, économiques et pénales d’un accident du travail.',
    'Recensement des règles et normes de sécurité applicables.',
  ],
  precisions: ['Travail réalisé en équipe avec Mohamed Yacine et Wesnerson, en BUT 1 (2025-2026).'],
  equipe: ['Redouane', 'Mohamed Yacine', 'Wesnerson'],
  blocs: [
    {
      titre: 'Dangers identifiés par phase de vie',
      tableau: {
        entetes: ['Phase', 'Dangers', 'Exemples de dommages'],
        lignes: [
          ['Mise en service', 'Charges lourdes ; électricité ; outillage à la main', 'Écrasement, lumbago ; électrisation, brûlures ; coupure, perforation'],
          ['Exploitation', 'Produits chimiques ; sol glissant ; thermique', 'Brûlures chimiques, irritation ; entorse, fracture, traumatisme crânien ; brûlures thermiques'],
          ['Maintenance', 'Charges lourdes ; sol glissant ; électricité ; outillage et objets tranchants ; cinétique', 'Écrasement ; chutes ; électrocution ; coupure, hémorragie ; amputation, arrachement'],
        ],
      },
    },
    {
      titre: 'Exemples de protections étudiées',
      liste: [
        'Charges lourdes : chaussures de sécurité, formation, travail en équipe ; amélioration possible par chariot élévateur ou à roulettes.',
        'Électricité : mise hors tension, gants, habilitation électrique ; amélioration possible par tapis isolant ou disjoncteur différentiel.',
        'Risque cinétique : consigne et panneau « ne pas toucher » ; protection intrinsèque en coupant l’énergie.',
      ],
    },
    {
      titre: 'Normes et références citées',
      liste: [
        'ISO 45001 (dangers), ISO 12100 (situations dangereuses, dommages).',
        'NF C 15-100 (installations électriques), NF C 18-510 (sécurité électrique).',
        'NF X35-109 / INRS 6099 (manutention manuelle de charge), INRS ED 770 (produits chimiques dangereux).',
        'Code de la Sécurité sociale (accident du travail) ; cours de sécurité de M. Derradji.',
      ],
    },
  ],
  preuves: [{ label: 'Diaporama de la SAÉ 1.05', fichier: 'documents/sae-1-05-securiser.pdf', type: 'pdf' }],
  photos: [{ label: 'Poste de travail de la SAÉ 1.05 (à ajouter)' }],
}
