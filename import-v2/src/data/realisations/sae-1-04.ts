
import type { Realisation } from '../../types'

export const sae104: Realisation = {
  slug: 'sae-1-04',
  code: 'SAÉ 1.04',
  titre: 'Identifier les contraintes organisationnelles d’une entreprise',
  semestre: 'S1',
  domaine: 'Organisation et maintenance',
  statut: 'Terminée',
  competences: ['C4'],
  resume:
    'Dans cette SAÉ, nous avons visité une entreprise afin de découvrir l’organisation de son service informatique et maintenance. Nous avons réalisé une vidéo de présentation à partir de cette visite et d’un échange avec les professionnels.',
  travaux: [
    'Visite de l’entreprise en groupe de trois étudiants.',
    'Préparation des questions pour guider l’échange avec les professionnels.',
    'Découverte de l’organisation du service informatique et de ses missions.',
    'Montage de la vidéo présentant les informations recueillies.',
  ],
  precisions: [
    'Le travail a été réalisé en groupe de trois.',
    'Les deux autres membres du groupe ont trouvé l’entreprise et se sont chargés du tournage.',
    'J’ai préparé les questions de l’entretien et réalisé le montage vidéo.',
    'La visite de l’entreprise a été effectuée ensemble par les trois membres du groupe.',
  ],
  equipe: [
    'Redouane Zenasni',
    'Deux autres étudiants du groupe',
  ],
  blocs: [
    {
      titre: 'Présentation de l’entreprise et du service',
      paragraphes: [
        'La vidéo présente l’entreprise TUI France et s’intéresse notamment à l’organisation de son service informatique.',
        'Elle aborde les missions du service, son organisation, les outils utilisés et les relations avec les autres équipes.',
      ],
    },
    {
      titre: 'Réalisation de la vidéo',
      paragraphes: [
        'Après la visite et la collecte des informations, les éléments recueillis ont été organisés pour construire une présentation vidéo.',
        'Ma contribution a principalement porté sur la préparation des questions et le montage de la vidéo.',
      ],
    },
  ],
  preuves: [
    {
      label: 'Vidéo de présentation de la SAÉ 1.04',
      fichier: 'videos/sae-1-04.mp4',
      type: 'video',
      note: 'Vidéo de groupe — durée : environ 3 minutes',
    },
  ],
  photos: [],
}
