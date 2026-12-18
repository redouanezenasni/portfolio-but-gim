// Contenu de la page « Projet GIM’ÉOLE ». Tout provient des comptes rendus SAÉ 2.01 et SAÉ 2.05.
export const presentation = {
  paragraphes: [
    'GIM’ÉOLE est un concours inter-équipes : concevoir et assembler une éolienne soumise à des essais en soufflerie pouvant atteindre 65 km/h. Tout arrêt non planifié pendant les passes d’essai pénalise le score de l’équipe.',
    'Le projet est une réalisation transversale. La SAÉ 2.01 (maintenir) vise la disponibilité et la fiabilité de l’éolienne ; la SAÉ 2.05 (contrôler et mesurer) prépare les contrôles à faire pendant la fabrication, l’assemblage et les essais.',
  ],
  equipe: ['Zainab Zeggai', 'Mohamed Yacine Merbah', 'Redouane Zenasni'],
  etat: 'Au moment des comptes rendus, l’éolienne est encore en phase de conception : le plan de maintenance est un plan à appliquer et les mesures sont prévisionnelles.',
}

export const energies = [
  { nom: 'Énergie cinétique', texte: 'Le flux d’air de la soufflerie (65 km/h) applique une pression dynamique sur les pales.' },
  { nom: 'Énergie mécanique de rotation', texte: 'Les pales captent ce flux et le convertissent en couple transmis à l’arbre.' },
  { nom: 'Énergie électrique', texte: 'L’alternateur convertit la puissance mécanique de rotation en énergie électrique.' },
]

export const contraintes = [
  ['Volume global maximum', '1370 × 800 × 800 mm : aucun élément ne doit sortir de cette enveloppe.'],
  ['Exposition au flux d’air', 'Cube supérieur de 800 mm de côté, exposé sur un côté choisi aléatoirement lors de la mise en place.'],
  ['Base technique', '780 × 780 × 400 mm : fixations et raccordements électriques.'],
  ['Épaisseur du châssis', '40 mm maximum (hauteur des montants du chariot et longueur des vis).'],
]

export const chaineCinematique = ['Pale', 'Moyeu', 'Arbre de transmission', 'Courroie / poulies', 'Alternateur']

export const composants = [
  { sousSysteme: 'Mécanique', organe: 'Pales (×3)', reference: 'Impression 3D', fonction: 'Capter l’énergie cinétique du vent et la convertir en couple de rotation' },
  { sousSysteme: 'Mécanique', organe: 'Moyeu', reference: 'Alésage H7/h6 sur arbre Ø20', fonction: 'Transmettre le couple des pales à l’arbre principal' },
  { sousSysteme: 'Mécanique', organe: 'Arbre de transmission', reference: 'Acier C45 — Ø20 mm', fonction: 'Relier mécaniquement le moyeu à la poulie motrice' },
  { sousSysteme: 'Mécanique', organe: 'Roulements (×2)', reference: 'SKF 6004-2RS — Ø20 int.', fonction: 'Guider l’arbre en rotation avec un frottement minimal' },
  { sousSysteme: 'Mécanique', organe: 'Courroie crantée', reference: 'Profil HTD 3M — L = 300 mm', fonction: 'Transmettre le mouvement de l’arbre vers l’alternateur par obstacle (engrènement)' },
  { sousSysteme: 'Mécanique', organe: 'Poulies (×2)', reference: 'D1 = 60 (arbre) / D2 = 30 (alternateur)', fonction: 'Multiplier la vitesse de rotation pour l’alternateur' },
  { sousSysteme: 'Structurel', organe: 'Châssis principal', reference: 'Aluminium — ép. 40 mm max, gabarit 1370×800×800 mm', fonction: 'Supporter l’ensemble et résister aux charges aérodynamiques' },
  { sousSysteme: 'Structurel', organe: 'Vis d’ancrage (×4)', reference: 'H-M16×2-100 classe 10.9', fonction: 'Fixer l’éolienne au chariot de la soufflerie' },
  { sousSysteme: 'Structurel', organe: 'Supports de paliers', reference: 'Alliage Al — usinés', fonction: 'Maintenir les roulements et assurer l’alignement de l’arbre' },
  { sousSysteme: 'Électrique', organe: 'Alternateur', reference: 'Sortie DC cible : 24 à 28 V, courant max. 60 A', fonction: 'Convertir l’énergie mécanique en énergie électrique' },
  { sousSysteme: 'Électrique', organe: 'Câblage et connectique', reference: 'Câble > 1,5 m et prise mâle Legrand Hypra 52944', fonction: 'Acheminer la puissance vers le coffret de raccordement en sécurité' },
]

export const elementsCritiques = [
  ['Alternateur', 'Réalise la conversion finale en énergie électrique.'],
  ['Courroie crantée', 'Assure la transmission de puissance entre l’arbre et l’alternateur.'],
  ['Roulements', 'Guident l’arbre pour qu’il tourne sans point dur.'],
]

export const defaillances = {
  intro:
    'Le compte rendu rattache les modes de défaillance aux structures imprimées en 3D (délaminage, fatigue mécanique) et définit des seuils de déclenchement pour la maintenance conditionnelle.',
  lignes: [
    ['Courroie', 'Fissure, usure anormale des crans, désalignement visuel', 'Remplacement de la courroie'],
    ['Roulement', 'Bruit anormal (craquement, sifflement) en rotation à vide', 'Remplacement du roulement'],
    ['Pale', 'Vibration excessive lors des essais à basse vitesse', 'Rééquilibrage ou remplacement de la pale'],
    ['Vis de fixation', 'Jeu ou desserrage constaté', 'Resserrage ou remplacement des vis'],
    ['Fil de mesure', 'Coupure pendant un essai', 'Dépannage palliatif (ruban isolant), réparation définitive ensuite'],
  ],
  bonsDeTravail: [
    {
      id: 'BT-GIM-2026-001',
      date: '02/06/2026',
      priorite: 'Moyen',
      probleme: 'Une pale bouge un peu : les vis de fixation se sont légèrement desserrées.',
      travail: 'Resserrage des vis à la clé Allen, puis contrôle à la main de toutes les pales. Main-d’œuvre : 15 min.',
      realisePar: 'Mohamed Yacine Merbah',
    },
    {
      id: 'BT-GIM-2026-002',
      date: '05/06/2026',
      priorite: 'Critique',
      probleme: 'Lors d’un essai à vide, l’énergie produite diminue : la courroie est défectueuse.',
      travail: 'Consignation mécanique, dépose de la courroie, nettoyage, pose d’une courroie neuve (25,99 €) et réglage de sa tension. Main-d’œuvre : 1 h 30.',
      realisePar: 'Mamoudou Ndao',
    },
  ],
}

export const strategie = {
  objectifs: 'Maximiser le TBF (temps de bon fonctionnement) entre deux passes et minimiser le MTTR en cas d’incident.',
  formes: [
    ['Préventive systématique', 'À intervalles fixes (avant chaque passe ou après X essais). Ex. : resserrage des 4 vis H-M16×2-100 à 180 N·m avant chaque passage en soufflerie ; flèche de courroie < 3 mm sous 10 N.'],
    ['Préventive conditionnelle', 'Déclenchée par un seuil ou un symptôme observé (fissure, bruit, vibration).'],
    ['Corrective palliative', 'Dépannage provisoire pour finir la passe en cours.'],
    ['Corrective curative', 'Réparation définitive, ex. remplacement d’une pale brisée par une pale de rechange imprimée en 3D.'],
  ],
}

export const planMaintenance = {
  entetes: ['N°', 'Opération', 'Attendu', 'Fréquence', 'Moyens', 'Temps'],
  lignes: [
    ['1', 'Vérifier l’état général de la structure', 'Absence de corrosion ou déformation', 'Avant chaque passe', 'Contrôle visuel', '2 min'],
    ['2', 'Contrôler la fixation du mât', 'Absence de jeu mécanique', 'Avant chaque passe', 'Clés plates ou à cliquet', '2 min'],
    ['3', 'Vérifier l’état des câbles électriques', 'Isolation intacte', 'Après chaque session', 'Lampe, multimètre', '5 min'],
    ['4', 'Examiner chaque pale individuellement', 'Absence de fissure', 'Avant chaque passe', 'Contrôle visuel', '2 min'],
    ['5', 'Vérifier le serrage de fixation des pales', 'Absence de jeu entre pales et moyeu', 'Avant chaque passe', 'Clé Allen', '5 min'],
    ['6', 'Vérifier l’équilibrage visuel du rotor', 'Rotation régulière', 'Avant chaque passe', 'Contrôle visuel', '1 min'],
    ['7', 'Contrôler les roulements en tournant le rotor à la main', 'Rotation fluide, sans à-coups', 'Après chaque session', 'Contrôle manuel', '3 min'],
    ['8', 'Lubrification des roulements', 'Amélioration de la rotation', 'Avant stockage prolongé', 'Lubrifiant en spray / graisse', '25 min'],
    ['9', 'Contrôle des connexions électriques', 'Connexions serrées', 'Après chaque session', 'Tournevis isolé', '5 min'],
    ['10', 'Resserrer l’ensemble de la visserie', 'Vis bien serrées sur l’ensemble du système', 'Tous les 3 essais', 'Clés adaptées', '15 min'],
    ['11', 'Inspection de la courroie', 'Aspect correct, absence de bruits anormaux', 'Avant chaque passe', 'Contrôle visuel / réglet', '3 min'],
    ['12', 'Remplacer les vis endommagées', 'Visserie en bon état', 'Conditionnel (si besoin)', 'Jeu de visserie, clés', '5 min'],
    ['13', 'Inspection visuelle des connectiques', 'Absence de traces de surchauffe', 'Après chaque session', 'Lampe d’inspection', '5 min'],
    ['14', 'Vérifier la tension produite en rotation', 'Tension cohérente (24 à 28 V)', 'Pendant les essais', 'Multimètre', '10 min'],
    ['15', 'Nettoyer les contacts électriques', 'Contacts propres', 'Avant stockage prolongé', 'Nettoyant contacts', '15 min'],
    ['16', 'Remplacement d’une pale', 'Bonne fixation de la pale neuve', 'Conditionnel (si rupture)', 'Pale de rechange, clé Allen', '20 min'],
    ['17', 'Remplacement de la courroie', 'Bonne mise en tension', 'Conditionnel (si usure)', 'Courroie neuve, clés', '1 h 30'],
    ['18', 'Remplacement du rotor', 'Rotation fluide et régulière', 'Conditionnel (panne majeure)', 'Rotor de rechange, clés', '1 h 30'],
  ],
}

export const planMesure = {
  avertissement:
    'Plan prévisionnel : l’éolienne étant en phase de conception, aucune de ces mesures n’a encore été effectuée sur le prototype.',
  grandeurs: [
    ['Dimensionnelles', 'Pales, moyeu, arbre, poulies, châssis ; respect de l’enveloppe du concours', 'Mètre, réglet, pied à coulisse'],
    ['Mécaniques', 'Serrage des fixations, tension de courroie, alignement des poulies, rotation de l’arbre, jeu des roulements', 'Clé dynamométrique, dynamomètre + réglet, réglet'],
    ['Électriques', 'Continuité des câbles, tension produite, courant fourni', 'Multimètre, pince ampèremétrique (courant continu)'],
    ['Essais en soufflerie', 'Vitesse du vent, vitesse de rotation du rotor, tension, éventuellement courant ; échauffement anormal', 'Anémomètre, tachymètre laser, thermomètre'],
  ],
  phases: [
    ['Pendant la fabrication', 'Comparer les dimensions des pièces aux plans pour détecter une erreur avant l’assemblage.'],
    ['Pendant l’assemblage', 'Serrage des fixations, alignement des poulies, tension de la courroie, positionnement des pales, rotation de l’arbre.'],
    ['Avant la mise en service', 'Contrôle général (pales, châssis, courroie, connexions, continuité) : mise en service autorisée seulement sans défaut important.'],
    ['Pendant les futurs essais', 'Vitesse du vent, vitesse de rotation, tension produite, éventuellement courant et puissance ; valeurs relevées plusieurs fois et reportées dans un tableau.'],
  ],
  precision:
    'Précision : proximité de la valeur mesurée et de la valeur réelle. Fiabilité : confiance accordée au résultat. Les résultats seront consignés dans une fiche de contrôle (élément, grandeur, instrument, valeur attendue, valeur mesurée, conformité).',
}

export const planSurveillance = {
  phases: [
    ['Avant chaque essai', ['État et serrage des pales', 'Fixation du châssis', 'État et tension de la courroie', 'Alignement des poulies', 'Rotation libre de l’arbre', 'État des câbles et connexions']],
    ['Pendant les essais', ['Vitesse de rotation', 'Tension électrique produite', 'Stabilité du châssis', 'Bruits et vibrations anormaux', 'Comportement de la courroie']],
    ['Après les essais', ['Contrôle visuel : pales, courroie, roulements, fixations, câblage', 'Absence de jeu, de trace de frottement ou d’échauffement anormal']],
  ] as [string, string[]][],
  anomalies: ['Resserrer une fixation', 'Régler ou remplacer la courroie', 'Réaligner les poulies', 'Remplacer une pale endommagée', 'Réparer un câble', 'Contrôler les roulements'],
  arret: 'L’essai doit être arrêté en cas de bruit important, de forte vibration ou de déplacement de la structure. Anomalies et interventions sont notées dans une fiche de suivi.',
}

// Bilan personnel : à rédiger toi-même. Tant que la liste est vide, la page affiche « À rédiger ».
export const bilanPersonnel: string[] = []

export const galerie = [
  { label: 'Pale modélisée sous SolidWorks par l’équipe' },
  { label: 'Moyeu modélisé sous SolidWorks par l’équipe' },
  { label: 'Pale assemblée avec le moyeu' },
  { label: 'Schéma des dimensions du concours (croquis soufflerie)' },
  { label: 'Impressions 3D des pales (photo à ajouter)' },
  { label: 'Prototype assemblé (photo à ajouter)' },
]
