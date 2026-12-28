
import { Link } from 'react-router-dom'
import PageHeader from '../components/PageHeader'
import { profil } from '../data/profil'
import { semestres } from '../data/semestres'
import { realisations } from '../data/realisations'

export default function Evolution() {
  return (
    <>
      <PageHeader
        titre="Évolution"
        intro="Un aperçu de mon parcours en BUT GIM, des premières découvertes aux projets que je réalise aujourd’hui."
      />

      <div className="mx-auto max-w-6xl space-y-14 px-4 py-12 sm:px-6">

        <section aria-labelledby="chrono">
          <h2 id="chrono" className="text-3xl font-semibold">
            Mon parcours en BUT GIM
          </h2>

          <p className="mt-3 max-w-3xl text-nuit-700">
            Depuis mon arrivée en BUT GIM, j’ai découvert différents domaines
            du génie industriel et de la maintenance. Chaque semestre m’a
            permis de travailler sur de nouveaux systèmes, de réaliser des
            projets et de mieux comprendre les métiers auxquels cette
            formation prépare.
          </p>

          <ol className="mt-6 space-y-4 border-l-2 border-gris-600 pl-6">
            {semestres.map((s) => {
              const liees = realisations.filter(
                (r) => r.semestre === s.id
              )
              const avenir = s.etat === 'à venir'

              return (
                <li key={s.id} className="relative">
                  <span
                    aria-hidden
                    className={`absolute -left-[2.2rem] top-5 h-4 w-4 rounded-full border-2 border-white ${
                      avenir
                        ? 'bg-gris-600'
                        : s.etat === 'en cours'
                          ? 'bg-cyan'
                          : 'bg-nuit'
                    }`}
                  />

                  <div
                    className={`rounded-carte border p-5 ${
                      avenir
                        ? 'border-dashed border-nuit-300 bg-gris'
                        : 'border-gris-600 bg-white'
                    }`}
                  >
                    <div className="flex flex-wrap items-center gap-3">
                      <h3 className="font-titre text-2xl font-semibold">
                        {s.id}
                      </h3>
                      <span className="text-nuit-500">{s.annee}</span>
                      <span className="rounded-md bg-gris px-2 py-0.5 text-sm font-medium capitalize">
                        {avenir ? 'Étape à venir' : s.etat}
                      </span>
                    </div>

                    {s.resume && (
                      <p className="mt-2 text-nuit-700">{s.resume}</p>
                    )}

                    {liees.length > 0 && (
                      <ul className="mt-3 flex flex-wrap gap-2">
                        {liees.map((r) => (
                          <li key={r.slug}>
                            <Link
                              to={`/realisations/${r.slug}`}
                              className="lien"
                            >
                              {r.code}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}

                    {avenir && (
                      <p className="mt-2 italic text-nuit-500">
                        Cette étape sera complétée au fil de ma formation.
                      </p>
                    )}
                  </div>
                </li>
              )
            })}
          </ol>
        </section>

        <section aria-labelledby="bilan">
          <h2 id="bilan" className="text-3xl font-semibold">
            Ce que cette formation m’apporte
          </h2>

          <div className="mt-5 carte p-6">
            <p className="leading-relaxed text-nuit-700">
              Le BUT GIM me permet de découvrir plusieurs aspects du monde
              industriel. Au fil des semestres, j’apprends à comprendre le
              fonctionnement des systèmes, à identifier leurs composants
              et à réfléchir aux solutions adaptées aux problèmes rencontrés.
            </p>

            <p className="mt-4 leading-relaxed text-nuit-700">
              Les travaux pratiques et les SAÉ me donnent l’occasion de
              mettre en application les notions vues en cours. Ils me
              permettent aussi de mieux comprendre l’importance de la
              préparation, de la méthode et du travail en équipe dans un
              projet technique.
            </p>

            <p className="mt-4 leading-relaxed text-nuit-700">
              Je souhaite continuer à gagner en autonomie et à approfondir
              mes connaissances dans les différents domaines du génie
              industriel et de la maintenance.
            </p>
          </div>
        </section>

        <section aria-labelledby="suite">
          <h2 id="suite" className="text-3xl font-semibold">
            La suite de mon parcours
          </h2>

          <div className="mt-5 carte p-6">
            <p className="leading-relaxed text-nuit-700">
              Mon objectif est de poursuivre mes études en école d’ingénieurs après le BUT GIM. Je n’ai pas encore choisi de spécialisation précise et je préfère prendre le temps de découvrir davantage les différents domaines avant de faire ce choix.

Les évolutions technologiques, notamment celles liées à l’intelligence artificielle, transforment rapidement le monde industriel et les métiers qui y sont associés. Il me semble donc important de rester ouvert aux nouvelles possibilités et de continuer à développer des compétences techniques solides.

Pour la suite de mon parcours, je souhaite approfondir mes connaissances, gagner en expérience et mieux définir le domaine dans lequel j’aimerais évoluer.
            </p>

            <p className="mt-4 leading-relaxed text-nuit-700">
              Les semestres à venir seront l’occasion d’approfondir les
              domaines qui m’intéressent, de gagner en expérience et de
              préciser progressivement mon projet professionnel.
            </p>
          </div>
        </section>

        <p className="text-sm text-nuit-500">
          Formation : {profil.formation} — Parcours {profil.parcours}.
        </p>

      </div>
    </>
  )
}
