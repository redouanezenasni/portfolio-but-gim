import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import PageHeader from '../components/PageHeader'
import { competences } from '../data/competences'
import { realisations } from '../data/realisations'
import { iconesCompetences } from './Home'

export default function Competences() {
  return (
    <>
      <PageHeader titre="Compétences" intro="Les cinq compétences du référentiel BUT GIM. Chaque fiche rassemble mes réalisations, mes preuves et mes axes de progression." />
      <ul className="mx-auto grid max-w-6xl gap-6 px-4 py-12 sm:px-6 md:grid-cols-2">
        {competences.map((c) => {
          const Icone = iconesCompetences[c.id]
          const liees = realisations.filter((r) => r.competences.includes(c.id))
          return (
            <li key={c.id} className="carte flex flex-col gap-3 p-6">
              <div className="flex items-center gap-3">
                <Icone aria-hidden className="h-7 w-7 text-cyan-deep" />
                <span className="font-titre text-3xl font-semibold">{c.id}</span>
              </div>
              <h2 className="text-xl font-semibold">{c.titre}</h2>
              <p className="text-nuit-700">{c.presentation}</p>
              <p className="text-sm font-medium text-nuit-500">
                {liees.length ? liees.map((r) => r.code.split(' – ')[0]).join(' · ') : 'Aucune réalisation rattachée pour l’instant'}
              </p>
              <Link to={`/competences/${c.id}`} className="btn-nuit mt-auto justify-center">Ouvrir la fiche {c.id} <ArrowRight aria-hidden className="h-4 w-4" /></Link>
            </li>
          )
        })}
      </ul>
    </>
  )
}
