import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import PageHeader from '../components/PageHeader'
import Notice from '../components/Notice'
import DataTable from '../components/DataTable'
import KinematicChain from '../components/KinematicChain'
import PhotoSlot from '../components/PhotoSlot'
import DocLink from '../components/DocLink'
import Vide from '../components/Vide'
import * as g from '../data/gimeole'
import { getRealisation } from '../data/realisations'

const sections = [
  ['presentation', '1. Présentation'],
  ['fonctionnement', '2. Fonctionnement'],
  ['cinematique', '3. Chaîne cinématique'],
  ['composants', '4. Composants'],
  ['defaillances', '5. Défaillances'],
  ['maintenance', '6. Plan de maintenance'],
  ['mesure', '7. Plan de mesure'],
  ['surveillance', '8. Plan de surveillance'],
  ['bilan', '9. Bilan personnel'],
]

function Bloc({ id, titre, children }: { id: string; titre: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`t-${id}`} className="scroll-mt-32 space-y-4">
      <h2 id={`t-${id}`} className="text-3xl font-semibold">{titre}</h2>
      {children}
    </section>
  )
}

export default function Gimeole() {
  const aller = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  const docs = [getRealisation('sae-2-01'), getRealisation('sae-2-05')].flatMap((r) => r?.preuves ?? [])

  return (
    <>
      <PageHeader titre="Projet GIM’ÉOLE" intro="Une éolienne pour des essais en soufflerie : un projet transversal qui associe la maintenance (SAÉ 2.01) et le contrôle et la mesure (SAÉ 2.05)." />
      <nav aria-label="Sections de la page" className="sticky top-[57px] z-30 border-b border-gris-600 bg-white">
        <ul className="mx-auto flex max-w-6xl gap-2 overflow-x-auto px-4 py-2 sm:px-6">
          {sections.map(([id, label]) => (
            <li key={id} className="shrink-0">
              <button type="button" onClick={() => aller(id)} className="rounded-lg px-3 py-1.5 text-sm font-medium hover:bg-gris">{label}</button>
            </li>
          ))}
        </ul>
      </nav>

      <div className="mx-auto max-w-5xl space-y-16 px-4 py-12 sm:px-6">
        <Bloc id="presentation" titre="1. Présentation du projet">
          {g.presentation.paragraphes.map((p) => <p key={p} className="text-lg">{p}</p>)}
          <p className="text-nuit-500">Équipe : {g.presentation.equipe.join(', ')}</p>
          <Notice><p>{g.presentation.etat}</p></Notice>
          <div className="grid gap-3 sm:grid-cols-2">
            {docs.map((d) => <DocLink key={d.fichier} preuve={d} />)}
          </div>
          <p className="text-sm text-nuit-500">Fiches détaillées : <Link to="/realisations/sae-2-01" className="lien">SAÉ 2.01</Link> et <Link to="/realisations/sae-2-05" className="lien">SAÉ 2.05</Link>.</p>
        </Bloc>

        <Bloc id="fonctionnement" titre="2. Fonctionnement de l’éolienne">
          <div className="grid gap-4 md:grid-cols-3">
            {g.energies.map((e) => (
              <div key={e.nom} className="carte p-4">
                <h3 className="text-lg font-semibold">{e.nom}</h3>
                <p className="mt-1 text-nuit-700">{e.texte}</p>
              </div>
            ))}
          </div>
          <h3 className="text-xl font-semibold">Contraintes du concours</h3>
          <DataTable entetes={['Contrainte', 'Valeur']} lignes={g.contraintes} legende="Contraintes dimensionnelles du concours" />
        </Bloc>

        <Bloc id="cinematique" titre="3. Chaîne cinématique">
          <KinematicChain etapes={g.chaineCinematique} />
          <p>Le vent fait tourner les pales ; le moyeu transmet le couple à l’arbre ; la courroie et les poulies multiplient la vitesse pour l’alternateur.</p>
        </Bloc>

        <Bloc id="composants" titre="4. Identification des composants">
          <p>L’éolienne se décompose en trois sous-systèmes : mécanique, structurel et électrique.</p>
          <DataTable entetes={['Sous-système', 'Organe', 'Référence', 'Fonction principale']} lignes={g.composants.map((c) => [c.sousSysteme, c.organe, c.reference, c.fonction])} legende="Nomenclature de l’éolienne" />
          <h3 className="text-xl font-semibold">Éléments critiques</h3>
          <p>Ce sont les constituants sans lesquels la fonction principale (produire de l’énergie électrique à partir d’énergie mécanique) ne peut pas être assurée.</p>
          <DataTable entetes={['Élément', 'Pourquoi il est critique']} lignes={g.elementsCritiques} legende="Éléments critiques" />
        </Bloc>

        <Bloc id="defaillances" titre="5. Analyse des défaillances">
          <p>{g.defaillances.intro}</p>
          <DataTable entetes={['Organe', 'Symptôme ou seuil', 'Action prévue']} lignes={g.defaillances.lignes} legende="Défaillances et actions" />
          <h3 className="text-xl font-semibold">Stratégie de maintenance</h3>
          <p>{g.strategie.objectifs}</p>
          <DataTable entetes={['Forme', 'Principe']} lignes={g.strategie.formes} legende="Formes de maintenance" />
          <h3 className="text-xl font-semibold">Bons de travail rédigés</h3>
          <div className="grid gap-4 md:grid-cols-2">
            {g.defaillances.bonsDeTravail.map((b) => (
              <article key={b.id} className="carte space-y-2 p-4">
                <h4 className="text-lg font-semibold">{b.id}</h4>
                <p className="text-sm text-nuit-500">{b.date} · Priorité : {b.priorite}</p>
                <p><span className="font-semibold">Demande :</span> {b.probleme}</p>
                <p><span className="font-semibold">Travail :</span> {b.travail}</p>
                <p className="text-sm text-nuit-500">Travail réalisé par : {b.realisePar}</p>
              </article>
            ))}
          </div>
        </Bloc>

        <Bloc id="maintenance" titre="6. Plan de maintenance préventive">
          <p>18 opérations dont la fréquence est indexée sur le rythme des essais en soufflerie : avant chaque passe, après chaque session, ou selon le nombre d’essais.</p>
          <DataTable entetes={g.planMaintenance.entetes} lignes={g.planMaintenance.lignes} legende="Plan de maintenance préventive" />
        </Bloc>

        <Bloc id="mesure" titre="7. Plan de mesure">
          <Notice><p>{g.planMesure.avertissement}</p></Notice>
          <DataTable entetes={['Grandeurs', 'À contrôler', 'Instruments prévus']} lignes={g.planMesure.grandeurs} legende="Grandeurs à contrôler et instruments" />
          <DataTable entetes={['Phase', 'Mesures prévues']} lignes={g.planMesure.phases} legende="Plan de mesure prévisionnel" />
          <p>{g.planMesure.precision}</p>
        </Bloc>

        <Bloc id="surveillance" titre="8. Plan de surveillance">
          <div className="grid gap-4 md:grid-cols-3">
            {g.planSurveillance.phases.map(([titre, items]) => (
              <div key={titre} className="carte p-4">
                <h3 className="text-lg font-semibold">{titre}</h3>
                <ul className="mt-2 list-disc space-y-1 pl-5 marker:text-cyan-deep">{items.map((i) => <li key={i}>{i}</li>)}</ul>
              </div>
            ))}
          </div>
          <h3 className="text-xl font-semibold">Actions possibles en cas d’anomalie</h3>
          <ul className="grid list-disc gap-1 pl-5 marker:text-cyan-deep sm:grid-cols-2">{g.planSurveillance.anomalies.map((a) => <li key={a}>{a}</li>)}</ul>
          <p>{g.planSurveillance.arret}</p>
        </Bloc>

        <Bloc id="bilan" titre="9. Bilan personnel">
          {g.bilanPersonnel.length ? g.bilanPersonnel.map((p) => <p key={p} className="text-lg">{p}</p>) : <Vide texte="À rédiger : mon rôle dans l’équipe, ce que j’ai appris et ce que je referais autrement." />}
        </Bloc>

        <section aria-labelledby="galerie" className="space-y-4">
          <h2 id="galerie" className="text-3xl font-semibold">Galerie, schémas et documents</h2>
          <p className="text-nuit-500">Les modélisations SolidWorks et le croquis de la soufflerie figurent dans les comptes rendus PDF ; leurs images seront ajoutées ici.</p>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {g.galerie.map((p) => <PhotoSlot key={p.label} label={p.label} />)}
          </div>
        </section>
      </div>
    </>
  )
}
