import type { Realisation } from '../../types'

export const sae203: Realisation = {
  slug: 'sae-2-03',
  code: 'SAÉ 2.03 – Organiser l’installation',
  titre: 'Réaliser et vérifier le raccordement d’un équipement automatisé',
  semestre: 'S2',
  domaine: 'Automatisme',
  statut: 'Terminée',
  competences: ['C3'],
  misEnAvant: true,
  resume:
    'Remplissage automatique d’un château d’eau avec trois pompes : analyse du cahier des charges, entrées/sorties, GRAFCET, programmation sous PL7 Pro, câblage et essais sur banc automatisé.',
  travaux: [
    'Analyse du cahier des charges et identification des composants (3 pompes, 4 capteurs de niveau, capteurs « réservoir vide » et « trop-plein », 2 voyants, 1 alarme).',
    'Identification des entrées et des sorties de l’automate.',
    'Écriture de deux GRAFCET : fonctionnement normal et gestion des défauts.',
    'Programmation sous PL7 Pro, câblage d’essai et essais sur le banc.',
  ],
  precisions: [
    'Les pompes étaient simulées par des sorties et des voyants ; la partie puissance n’a pas été réalisée.',
    'Le travail porte donc sur le circuit de commande. Certains contrôles ont été faits avec des raccordements temporaires.',
    'Le compte rendu conclut « sous réserve de la conformité des résultats relevés dans le tableau d’essais ».',
  ],
  equipe: ['Ahsan Rauf', 'Mohamed Yacine Merbah', 'Redouane Zenasni'],
  blocs: [
    {
      titre: 'Fonctionnement attendu',
      paragraphes: [
        'Plus le niveau d’eau monte, moins il y a de pompes en marche. Niveau 1 : trois pompes ; niveau 2 : deux ; niveau 3 : une ; niveau 4 : aucune.',
        'En cas de réservoir vide ou de trop-plein, un arrêt général est déclenché, l’alarme s’active et un voyant signale le défaut.',
      ],
    },
    {
      titre: 'Entrées de l’automate',
      tableau: {
        entetes: ['Entrée', 'Élément raccordé'],
        lignes: [
          ['%I1.0', 'Capteur niveau 1'],
          ['%I1.1', 'Capteur niveau 2'],
          ['%I1.2', 'Capteur niveau 3'],
          ['%I1.3', 'Capteur niveau 4'],
          ['%I1.4', 'Capteur réservoir vide'],
          ['%I1.5', 'Capteur trop-plein'],
        ],
      },
    },
    {
      titre: 'Sorties de l’automate',
      tableau: {
        entetes: ['Sortie', 'Élément raccordé'],
        lignes: [
          ['%Q2.1', 'Pompe 1'],
          ['%Q2.2', 'Pompe 2'],
          ['%Q2.3', 'Pompe 3'],
          ['%Q2.4', 'Voyant V1'],
          ['%Q2.5', 'Voyant V2'],
          ['%Q2.6', 'Alarme H1'],
        ],
      },
    },
    {
      titre: 'Matériel du banc d’essai',
      liste: ['Automate programmable TSX 3722', 'Alimentation 24 V continu', 'Logiciel PL7 Pro', 'Pupitre d’essai (entrées simulées et voyants)', 'Ordinateur pour la programmation et la visualisation'],
    },
  ],
  preuves: [{ label: 'Compte rendu SAÉ 2.03', fichier: 'documents/sae-2-03-chateau-eau.pdf', type: 'pdf' }],
  photos: [{ label: 'Banc d’essai câblé (photo à ajouter)' }, { label: 'Capture du programme PL7 Pro (à ajouter)' }],
}
