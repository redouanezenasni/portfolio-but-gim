import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import PageHeader from '../components/PageHeader'
import PhotoSlot from '../components/PhotoSlot'
import DocLink from '../components/DocLink'
import Notice from '../components/Notice'
import DataTable from '../components/DataTable'
import CompetenceChip from '../components/CompetenceChip'
import { getRealisation } from '../data/realisations'
import NotFound from './NotFound'

export default function RealisationDetail() {
  const { slug } = useParams()
  const r = slug ? getRealisation(slug) : undefined
  if (!r) return <NotFound />

  return (
    <>
      <PageHeader titre={r.titre}>
        <p className="mt-4 font-titre text-xl text-cyan">{r.code}</p>
        <div className="mt-4 flex flex-wrap items-center gap-2 text-gris-600">
          <span className="rounded-md bg-white/15 px-2 py-0.5 font-semibold text-white">{r.semestre}</span>
          <span>{r.domaine}</span>
          <span>· {r.statut}</span>
        </div>
        <Link to="/realisations" className="mt-6 inline-flex items-center gap-2 text-gris-600 hover:text-white">
          <ArrowLeft aria-hidden className="h-4 w-4" /> Toutes les réalisations
        </Link>
      </PageHeader>

      <div className="mx-auto max-w-4xl space-y-10 px-4 py-12 sm:px-6">
        <section className="space-y-4">
          <p className="text-lg">{r.resume}</p>
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-medium">Compétences :</span>
            {r.competences.length ? r.competences.map((c) => <CompetenceChip key={c} id={c} />) : <span className="italic text-nuit-500">à confirmer</span>}
          </div>
          {r.noteCompetences && <Notice><p>{r.noteCompetences}</p></Notice>}
          <p className="text-nuit-500">Équipe : {r.equipe.join(', ')}</p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold">Travaux réalisés</h2>
          <ul className="mt-3 list-disc space-y-2 pl-6 marker:text-cyan-deep">{r.travaux.map((t) => <li key={t}>{t}</li>)}</ul>
        </section>

        <section className="space-y-3">
          <h2 className="text-2xl font-semibold">À préciser</h2>
          {r.precisions.map((p) => <Notice key={p}><p>{p}</p></Notice>)}
        </section>

        {r.blocs.map((b) => (
          <section key={b.titre} className="space-y-3">
            <h2 className="text-2xl font-semibold">{b.titre}</h2>
            {b.paragraphes?.map((p) => <p key={p}>{p}</p>)}
            {b.liste && <ul className="list-disc space-y-2 pl-6 marker:text-cyan-deep">{b.liste.map((l) => <li key={l}>{l}</li>)}</ul>}
            {b.tableau && <DataTable entetes={b.tableau.entetes} lignes={b.tableau.lignes} legende={b.titre} />}
          </section>
        ))}

        {r.pageDediee && (
          <Link to={r.pageDediee.to} className="btn-nuit">{r.pageDediee.label} <ArrowRight aria-hidden className="h-4 w-4" /></Link>
        )}

        <section>
          <h2 className="text-2xl font-semibold">Mes preuves</h2>
          <ul className="mt-3 grid gap-3 sm:grid-cols-2">
            {r.preuves.map((p) => <li key={p.fichier}><DocLink preuve={p} /></li>)}
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-semibold">Photographies</h2>
          <p className="mt-2 text-nuit-500">Emplacements temporaires : les photos seront ajoutées dans <code>public/images/</code> puis référencées dans la fiche de données.</p>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {r.photos.map((p) => <PhotoSlot key={p.label} {...p} />)}
          </div>
        </section>
      </div>
    </>
  )
}
