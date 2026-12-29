import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import type { Realisation } from '../types'
import PhotoSlot from './PhotoSlot'
import CompetenceChip from './CompetenceChip'

export default function RealisationCard({ r }: { r: Realisation }) {
  const photo = r.photos[0]
  return (
    <article className="carte flex flex-col overflow-hidden">
      <div className="p-3 pb-0">
        <PhotoSlot label={photo?.label ?? r.titre} src={photo?.src} alt={photo?.alt} ratio="aspect-video" />
      </div>
      <div className="flex flex-1 flex-col gap-3 p-5 pt-2">
        <div className="flex flex-wrap items-center gap-2 text-sm">
          <span className="rounded-md bg-gris px-2 py-0.5 font-semibold">{r.semestre}</span>
          <span className="text-nuit-500">{r.domaine}</span>
          {r.statut === 'En cours' && <span className="rounded-md bg-cyan px-2 py-0.5 font-semibold text-nuit">En cours</span>}
        </div>
        <h3 className="text-xl font-semibold leading-snug">
          <span className="block text-base font-medium text-cyan-deep">{r.code}</span>
          {r.titre}
        </h3>
        <p className="text-nuit-700">{r.resume}</p>
        <div className="mt-auto flex flex-wrap items-center gap-2 pt-2">
          <span className="text-sm text-nuit-500">Compétences :</span>
          {r.competences.length ? (
            r.competences.map((c) => <CompetenceChip key={c} id={c} />)
          ) : (
            <span className="text-sm italic text-nuit-500">à confirmer</span>
          )}
        </div>
        <Link to={`/realisations/${r.slug}`} className="btn-nuit justify-center">
          Ouvrir la fiche <ArrowRight aria-hidden className="h-4 w-4" />
        </Link>
      </div>
    </article>
  )
}
