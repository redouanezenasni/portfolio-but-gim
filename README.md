# Portfolio BUT GIM — parcours ISP

Site statique en React, TypeScript, Tailwind CSS, Lucide et React Router. Aucun backend, aucune base de données.

## Lancer le site en local

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # produit le dossier dist/
npm run preview    # teste la version de production
```

Le routage utilise le « # » (HashRouter) et `base: './'` : le dossier `dist/` se dépose tel quel sur Netlify, GitHub Pages, Vercel ou un hébergement classique, à la racine comme dans un sous-dossier.

## Où modifier quoi

| Je veux… | Fichier |
| --- | --- |
| Changer mon identité, mes logiciels, la navigation | `src/data/profil.ts` |
| Éditer les 5 compétences (appris, difficultés, progression) | `src/data/competences.ts` |
| Ajouter une SAÉ ou un projet | copier `src/data/realisations/sae-1-01.ts`, puis l’ajouter à `src/data/realisations/index.ts` |
| Modifier la page Projet GIM’ÉOLE (dont le bilan personnel) | `src/data/gimeole.ts` |
| Remplir l’autoévaluation | `src/data/autoevaluation.ts` |
| Modifier la chronologie S1 à S6 | `src/data/semestres.ts` |

## Ajouter des photos

1. Dépose l’image dans `public/images/` (ex. `sae-1-01-resistance.jpg`).
2. Dans la fiche de données, ajoute `src` à la photo : `{ label: 'Résistance entartrée', src: 'images/sae-1-01-resistance.jpg' }`.
3. Photo de l’accueil : `photoAccueil` dans `src/data/profil.ts`.

Tant que `src` est vide, un emplacement « Photo à ajouter » est affiché.

## Ajouter un PDF

Dépose-le dans `public/documents/`, puis ajoute une preuve dans la fiche : `{ label: '…', fichier: 'documents/mon-fichier.pdf', type: 'pdf' }`. Il apparaît dans la fiche de la réalisation, dans la fiche de compétence liée et dans l’autoévaluation.

## Points à vérifier dans tes comptes rendus

- **SAÉ 2.03** : les voyants V1 et V2 sont inversés selon les sections (V1 = trop-plein en 1.5 et 1.7, V1 = réservoir vide en 2.2, 2.4 et 2.6). Le site ne détaille pas cette attribution.
- **SAÉ 2.03** : la conclusion renvoie à un « tableau d’essais » qui ne figure pas dans le PDF. Le site ne présente donc pas les essais comme validés.
- **SAÉ 2.01** : le compte rendu écrit que les apprentissages critiques AC11.01 à AC11.03 sont « pleinement validés ». Le site écrit seulement qu’ils sont visés.
- **SAÉ 2.05** : intitulée « Contrôler et mesurer », elle est présentée « Sécuriser » dans le diaporama ; elle est rattachée à C5, à confirmer.
- **Étude Ampere Douai et maquette S3** : rattachement aux compétences laissé « à confirmer ».
- **Bons de travail** : le BT-002 est signé par un autre étudiant ; le site reprend les noms tels qu’ils figurent dans le compte rendu.
- Les textes « Ce que j’ai appris », « Difficultés » et « Progression » sont des brouillons tirés de tes documents : relis-les.
