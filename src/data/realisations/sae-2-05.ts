import type { Realisation } from '../../types'

export const sae205: Realisation = {
  slug: 'sae-2-05',
  code: 'SAÉ 2.05 – Contrôler et mesurer',
  titre: 'Projet GIM’ÉOLE : contrôle, mesure et surveillance de l’éolienne',
  semestre: 'S2',
  domaine: 'Contrôle et mesure',
  statut: 'Terminée',
  competences: ['C5'],
  noteCompetences:
    'L’intitulé de la SAÉ est « Contrôler et mesurer » ; le diaporama de soutenance la présente sous la compétence « Sécuriser ». À confirmer avec la grille de l’IUT.',
  pageDediee: { to: '/projet-gimeole', label: 'Ouvrir la page Projet GIM’ÉOLE' },
  resume:
    'Identification des grandeurs à contrôler sur l’éolienne, choix des instruments, méthodes de mesure, plan de mesure prévisionnel et plan de surveillance.',
  travaux: [
    'Identification des grandeurs dimensionnelles, mécaniques et électriques à contrôler.',
    'Choix des instruments : mètre, réglet, pied à coulisse, clé dynamométrique, dynamomètre, multimètre, tachymètre laser, anémomètre, pince ampèremétrique.',
    'Méthodes de contrôle, précision et fiabilité des mesures.',
    'Plan de mesure prévisionnel et plan de surveillance.',
  ],
  precisions: [
    'Les mesures réelles sur le prototype étaient prévues pour les phases ultérieures de fabrication et d’essais : aucune mesure n’a encore été effectuée.',
  ],
  equipe: ['Zainab Zeggai', 'Mohamed Yacine Merbah', 'Redouane Zenasni'],
  blocs: [
    { titre: 'Voir la page dédiée', paragraphes: ['Le plan de mesure et le plan de surveillance sont détaillés sur la page « Projet GIM’ÉOLE ».'] },
  ],
  preuves: [
    { label: 'Compte rendu SAÉ 2.05', fichier: 'documents/sae-2-05-gimeole-compte-rendu.pdf', type: 'pdf' },
    { label: 'Diaporama de soutenance SAÉ 2.05', fichier: 'documents/sae-2-05-gimeole-diaporama.pdf', type: 'pdf' },
  ],
  photos: [{ label: 'Instruments de mesure utilisés (photo à ajouter)' }],
}
