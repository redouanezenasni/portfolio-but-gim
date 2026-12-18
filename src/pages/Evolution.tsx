import { Link } from 'react-router-dom'
import PageHeader from '../components/PageHeader'
import Notice from '../components/Notice'
import { profil } from '../data/profil'
import { semestres, connaissancesAcquises, enCoursDeDeveloppement, aApprofondir } from '../data/semestres'
import { realisations } from '../data/realisations'

const Liste = ({ titre, items }: { titre: string; items: string[] }) => (
  <section className="carte p-5">
    <h2 className="text-xl font-semibold">{titre}</h2>
    <ul className="mt-3 list-disc space-y-2 pl-5 marker:text-cyan-deep">{items.map((i) => <li key={i}>{i}</li>)}</ul>
  </section>
)

export default function Evolution() {
  return (
    <>
      <PageHeader titre="Évolution" intro="Mon parcours depuis le début du BUT, semestre par semestre. Les semestres à venir sont des étapes à compléter." />
      <div className="mx-auto max-w-6xl space-y-14 px-4 py-12 sm:px-6">
        <section aria-labelledby="chrono">
          <h2 id="chrono" className="text-3xl font-semibold">Chronologie</h2>
          <ol className="mt-6 space-y-4 border-l-2 border-gris-600 pl-6">
            {semestres.map((s) => {
              const liees = realisations.filter((r) => r.semestre === s.id)
              const avenir = s.etat === 'à venir'
              return (
                <li key={s.id} className="relative">
                  <span aria-hidden className={`absolute -left-[2.2rem] top-5 h-4 w-4 rounded-full border-2 border-white ${avenir ? 'bg-gris-600' : s.etat === 'en cours' ? 'bg-cyan' : 'bg-nuit'}`} />
                  <div className={`rounded-carte border p-5 ${avenir ? 'border-dashed border-nuit-300 bg-gris' : 'border-gris-600 bg-white'}`}>
                    <div className="flex flex-wrap items-center gap-3">
                      <h3 className="font-titre text-2xl font-semibold">{s.id}</h3>
                      <span className="text-nuit-500">{s.annee}</span>
                      <span className="rounded-md bg-gris px-2 py-0.5 text-sm font-medium capitalize">{avenir ? 'Étape à compléter' : s.etat}</span>
                    </div>
                    {s.resume && <p className="mt-2 text-nuit-700">{s.resume}</p>}
                    {liees.length > 0 && (
                      <ul className="mt-3 flex flex-wrap gap-2">
                        {liees.map((r) => <li key={r.slug}><Link to={`/realisations/${r.slug}`} className="lien">{r.code}</Link></li>)}
                      </ul>
                    )}
                    {avenir && <p className="mt-2 italic text-nuit-500">Aucune réalisation à afficher pour l’instant.</p>}
                  </div>
                </li>
              )
            })}
          </ol>
        </section>

        <div className="grid gap-6 md:grid-cols-3">
          <Liste titre="Connaissances acquises" items={connaissancesAcquises} />
          <Liste titre="Compétences en cours de développement" items={enCoursDeDeveloppement} />
          <Liste titre="Domaines à approfondir" items={aApprofondir} />
        </div>

        <section aria-labelledby="ecole">
          <h2 id="ecole" className="text-3xl font-semibold">Poursuite d’études</h2>
          <p className="mt-3 max-w-2xl text-lg">{profil.objectif}</p>
          <div className="mt-4"><Notice type="completer"><p>Les écoles visées, les dates de candidature et les démarches seront ajoutées ici.</p></Notice></div>
        </section>
      </div>
    </>
  )
}
