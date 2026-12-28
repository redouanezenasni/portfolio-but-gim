import { useState } from 'react'
import PageHeader from '../components/PageHeader'
import RealisationCard from '../components/RealisationCard'
import { realisations } from '../data/realisations'
import { semestres } from '../data/semestres'
import type { SemestreId } from '../types'

export default function Realisations() {
  const [filtre, setFiltre] = useState<SemestreId | 'tous'>('tous')
  const presents = semestres.filter((s) => realisations.some((r) => r.semestre === s.id))
  const options: (SemestreId | 'tous')[] = ['tous', ...presents.map((s) => s.id)]
  const liste = realisations.filter((r) => filtre === 'tous' || r.semestre === filtre)
  return (
    <>
      <PageHeader titre="Réalisations" intro="Retrouve ici les SAÉ et les différents travaux réalisés pendant mon BUT GIM. Chaque projet dispose d’une fiche qui présente le travail effectué, les compétences mobilisées et les documents associés." />
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div role="group" aria-label="Filtrer par semestre" className="flex flex-wrap gap-2">
          {options.map((s) => (
            <button
              key={s}
              type="button"
              aria-pressed={filtre === s}
              onClick={() => setFiltre(s)}
              className={`rounded-lg border px-4 py-2 font-medium transition-colors ${filtre === s ? 'border-nuit bg-nuit text-white' : 'border-gris-600 hover:border-nuit'}`}
            >
              {s === 'tous' ? 'Tous les semestres' : s}
            </button>
          ))}
        </div>
        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {liste.map((r) => <RealisationCard key={r.slug} r={r} />)}
        </div>
      </div>
    </>
  )
}
