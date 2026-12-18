import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import type { ReactNode } from 'react'
import PageHeader from '../components/PageHeader'
import Vide from '../components/Vide'
import DocLink from '../components/DocLink'
import Notice from '../components/Notice'
import { competences, getCompetence } from '../data/competences'
import { realisations } from '../data/realisations'
import { autoevaluation } from '../data/autoevaluation'
import NotFound from './NotFound'

function Section({ titre, children }: { titre: string; children: ReactNode }) {
  return (
    <section className="space-y-3">
      <h2 className="text-2xl font-semibold">{titre}</h2>
      {children}
    </section>
  )
}

const Liste = ({ items }: { items: string[] }) =>
  items.length ? (
    <ul className="list-disc space-y-2 pl-6 marker:text-cyan-deep">{items.map((i) => <li key={i}>{i}</li>)}</ul>
  ) : (
    <Vide />
  )

export default function CompetenceDetail() {
  const { id } = useParams()
  const c = id ? getCompetence(id) : undefined
  if (!c) return <NotFound />
  const liees = realisations.filter((r) => r.competences.includes(c.id))
  const preuves = liees.flatMap((r) => r.preuves.map((p) => ({ ...p, de: r.code })))
  const i = competences.findIndex((x) => x.id === c.id)
  const prec = competences[i - 1]
  const suiv = competences[i + 1]
  const auto = autoevaluation[c.id]

  return (
    <>
      <PageHeader titre={`${c.id} — ${c.titre}`}>
        <Link to="/competences" className="mt-6 inline-flex items-center gap-2 text-gris-600 hover:text-white">
          <ArrowLeft aria-hidden className="h-4 w-4" /> Toutes les compétences
        </Link>
      </PageHeader>
      <div className="mx-auto max-w-4xl space-y-10 px-4 py-12 sm:px-6">
        <Section titre="Présentation de la compétence"><p className="text-lg">{c.presentation}</p></Section>
        <Section titre="Ce que cette compétence implique"><Liste items={c.implique} /></Section>
        <Section titre="Mes réalisations associées">
          {liees.length ? (
            <ul className="grid gap-3 sm:grid-cols-2">
              {liees.map((r) => (
                <li key={r.slug}>
                  <Link to={`/realisations/${r.slug}`} className="carte block p-4 transition-colors hover:border-cyan">
                    <span className="text-sm font-medium text-cyan-deep">{r.code} · {r.semestre}</span>
                    <span className="mt-1 block font-semibold">{r.titre}</span>
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <Vide texte="Aucune réalisation rattachée pour l’instant." />
          )}
          {c.id === 'C5' && (
            <Notice><p>La SAÉ 2.05 est rattachée à C5 d’après le diaporama de soutenance. À confirmer avec la grille de l’IUT.</p></Notice>
          )}
        </Section>
        <Section titre="Mes preuves">
          {preuves.length ? (
            <ul className="grid gap-3 sm:grid-cols-2">
              {preuves.map((p) => <li key={p.fichier}><DocLink preuve={{ ...p, note: `${p.de} — document PDF` }} /></li>)}
            </ul>
          ) : (
            <Vide />
          )}
        </Section>
        <Section titre="Ce que j’ai appris"><Liste items={c.appris} /></Section>
        <Section titre="Mes difficultés"><Liste items={c.difficultes} /></Section>
        <Section titre="Mes axes de progression"><Liste items={c.progression} /></Section>
        <Section titre="Autoévaluation">
          {auto.positionnement ? (
            <p className="carte p-4">{auto.positionnement}</p>
          ) : (
            <Vide texte="Autoévaluation à renseigner après validation des modalités demandées par l’IUT." />
          )}
          <Link to="/autoevaluation" className="lien">Voir le tableau d’autoévaluation</Link>
        </Section>

        <nav aria-label="Compétences voisines" className="flex justify-between gap-4 border-t border-gris-600 pt-6">
          {prec ? <Link to={`/competences/${prec.id}`} className="lien inline-flex items-center gap-2"><ArrowLeft aria-hidden className="h-4 w-4" />{prec.id}</Link> : <span />}
          {suiv ? <Link to={`/competences/${suiv.id}`} className="lien inline-flex items-center gap-2">{suiv.id}<ArrowRight aria-hidden className="h-4 w-4" /></Link> : <span />}
        </nav>
      </div>
    </>
  )
}
