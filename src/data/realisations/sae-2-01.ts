import type { Realisation } from '../../types'

export const sae201: Realisation = {
  slug: 'sae-2-01',
  code: 'SAÉ 2.01 – Maintenir',
  titre: 'Projet GIM’ÉOLE : maintenance d’une éolienne en soufflerie',
  semestre: 'S2',
  domaine: 'Maintenance industrielle',
  statut: 'Terminée',
  competences: ['C1'],
  pageDediee: { to: '/projet-gimeole', label: 'Ouvrir la page Projet GIM’ÉOLE' },
  resume:
    'Étude de l’éolienne du concours GIM’ÉOLE : chaîne cinématique, composants critiques, stratégie de maintenance, plan de maintenance préventive et bons de travail.',
  travaux: [
    'Étude de l’éolienne et analyse de la chaîne cinématique.',
    'Identification des composants critiques et des modes de défaillance.',
    'Choix d’une stratégie de maintenance (préventive systématique et conditionnelle, corrective palliative et curative).',
    'Plan de maintenance préventive de 18 opérations et rédaction de bons de travail.',
  ],
  precisions: [
    'Le compte rendu est celui d’un premier mois de développement : l’éolienne est encore en phase de conception.',
    'Le compte rendu vise les apprentissages critiques AC11.01 à AC11.03 ; leur validation relève de l’IUT.',
  ],
  equipe: ['Zainab Zeggai', 'Mohamed Yacine Merbah', 'Redouane Zenasni'],
  blocs: [
    { titre: 'Voir la page dédiée', paragraphes: ['Le détail complet (cinématique, composants, défaillances, plan de maintenance) se trouve sur la page « Projet GIM’ÉOLE ».'] },
  ],
  preuves: [
    { label: 'Compte rendu SAÉ 2.01', fichier: 'documents/sae-2-01-gimeole-compte-rendu.pdf', type: 'pdf' },
    { label: 'Diaporama de soutenance SAÉ 2.01', fichier: 'documents/sae-2-01-gimeole-diaporama.pdf', type: 'pdf' },
  ],
  photos: [{ label: 'Prototype GIM’ÉOLE (photo à ajouter)' }],
}
