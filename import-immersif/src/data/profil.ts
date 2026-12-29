// Informations personnelles : modifie uniquement ce fichier pour mettre à jour l’identité du site.
export const profil = {
  nom: 'Redouane Zenasni',
  prenom: 'Redouane',
  formation: 'BUT Génie Industriel et Maintenance (GIM)',
  etablissement: 'IUT de Tremblay-en-France — Université Paris 8',
  annee: 'Deuxième année',
  parcours: 'Ingénierie des Systèmes Pluritechniques (ISP)',
  semestre: 'S3',
  anneeUniversitaire: '2026-2027',
  titreSite: 'Portfolio – Génie Industriel & Maintenance',
  sousTitre: 'Parcours Ingénierie des Systèmes Pluritechniques',
  accroche: "Étudiant en deuxième année de BUT Génie Industriel et Maintenance, je vous présente mon parcours, les compétences développées au fil de ma formation et les projets techniques auxquels j'ai participé.",
  domainesInteret: ['Mécanique', 'Maintenance industrielle', 'Automatisme', 'Conception industrielle'],
  objectif: 'Poursuivre mes études en école d’ingénieurs après le BUT.',
  // Photo de profil ou photo industrielle : dépose le fichier dans public/images/ puis renseigne son chemin.
  photoAccueil: undefined as string | undefined,
}

export const logiciels = [
  { nom: 'PL7 Pro' },
  { nom: 'QElectroTech' },
  { nom: 'Power BI' },
  { nom: 'Schémaplic' },
  { nom: 'WinRelais' },
  { nom: 'Microsoft Word' },
  { nom: 'Microsoft Excel' },
  { nom: 'Microsoft PowerPoint' },
  { nom: 'Canva' },
] as { nom: string; niveau?: string }[]

// Outils rencontrés dans les SAÉ (aucun niveau déclaré).
export const outilsSAE = [{ nom: 'PL7 Pro', contexte: 'Programmation d’un automate — SAÉ 2.03' }]

export const navigation = [
  { to: '/accueil', label: 'Accueil' },
  { to: '/a-propos', label: 'À propos' },
  { to: '/evolution', label: 'Parcours' },
  { to: '/competences', label: 'Compétences' },
  { to: '/realisations', label: 'Réalisations (SAÉ)' },
  { to: '/documents', label: 'Documents' },
]
