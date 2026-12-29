import type { Realisation } from '../../types'

export const maquetteS3: Realisation = {
  slug: 'maquette-pneumatique-s3',
  code: 'Travaux en cours – S3',
  titre: 'Analyse d’une maquette didactique Parker Pneumatic et d’une platine Festo Didactic',
  semestre: 'S3',
  domaine: 'Électropneumatique',
  statut: 'En cours',
  competences: [],
  noteCompetences: 'Rattachement aux compétences à confirmer (documents intitulés SAÉ 3.ISP.01 et SAÉ 3.ISP.02).',
  misEnAvant: true,
  resume:
    'Analyse visuelle d’un système d’assemblage de raccords porte-clés : une partie commande électrique (valise Parker) et une partie opérative pneumatique (platine Festo).',
  travaux: [
    'Observation visuelle de la maquette.',
    'Identification des composants de la partie commande électrique.',
    'Identification des composants de la partie opérative pneumatique.',
  ],
  precisions: [
    'Le fonctionnement réel, les échanges électriques entre l’automate et les distributeurs et les raccordements pneumatiques restent à vérifier dans les prochaines étapes.',
    'La documentation fournie sur CD-ROM n’a pas pu être consultée (CD non fonctionnel).',
  ],
  equipe: ['Ahsan Rauf', 'Redouane Zenasni', 'Mohamed Yacine Merbah'],
  blocs: [
    {
      titre: 'Partie commande (valise Parker Pneumatic, réf. 3C0C114)',
      liste: [
        'Automate Schneider Electric Twido, réf. TWDLMDA20DRT.',
        'Alimentation 24 V / 0 V, interrupteur général, quatre fusibles F1 à F4.',
        'Pupitre : arrêt d’urgence, voyant défaut, sélecteur de mode (automatique, cycle/cycle, manuel), boutons ARRÊT, DCY et REA/INIT CI, sélecteur de type de corps.',
      ],
    },
    {
      titre: 'Partie opérative (platine Festo Didactic)',
      liste: [
        'Filtre-régulateur avec manomètre Festo MS4-LFR-1/8-B6-ERM-AS (pression max. d’entrée 14 bar, de sortie 7 bar d’après l’étiquette).',
        'Au moins trois vérins horizontaux à double effet Festo (un repéré DSNU-20-100).',
        'Six distributeurs mécaniques à levier ou galet (séries RS-3-1/8 et ROS-3-1/8) et deux distributeurs manuels à bouton-poussoir.',
        'Îlot de distribution électropneumatique Télémécanique (repère PVL B1729), bobines en 24 V.',
      ],
    },
    {
      titre: 'Chaîne de fonctionnement générale (principe)',
      paragraphes: [
        'L’utilisateur agit sur le pupitre, l’automate traite l’information et commande les bobines de l’îlot, les distributeurs orientent l’air vers les vérins, et les capteurs renvoient les positions atteintes. Cette description est le principe général d’une commande électropneumatique : elle n’a pas encore été vérifiée sur la maquette.',
      ],
    },
  ],
  preuves: [{ label: 'Compte rendu d’analyse de la maquette', fichier: 'documents/maquette-pneumatique-s3.pdf', type: 'pdf' }],
  photos: [{ label: 'Valise Parker Pneumatic (à ajouter)' }, { label: 'Platine pneumatique Festo Didactic (à ajouter)' }],
}
