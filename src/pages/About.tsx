import PageHeader from '../components/PageHeader'
import Notice from '../components/Notice'
import { logiciels, outilsSAE, profil } from '../data/profil'

export default function About() {
  const infos = [
    ['Formation', profil.formation],
    ['Année', profil.annee],
    ['Parcours', profil.parcours],
    ['Semestre', profil.semestre],
    ['Établissement', profil.etablissement],
  ]
  return (
    <>
      <PageHeader titre="À propos" intro="Mon parcours, mes domaines d’intérêt, mes outils et mon projet d’études." />
      <div className="mx-auto max-w-6xl space-y-14 px-4 py-12 sm:px-6">
        <section aria-labelledby="formation">
          <h2 id="formation" className="text-3xl font-semibold">Ma formation</h2>
          <dl className="carte mt-6 grid divide-y divide-gris-600 sm:grid-cols-[12rem_1fr]">
            {infos.map(([k, v]) => (
              <div key={k} className="contents">
                <dt className="bg-gris px-4 py-3 font-semibold sm:border-b sm:border-gris-600">{k}</dt>
                <dd className="px-4 py-3 sm:border-b sm:border-gris-600">{v}</dd>
              </div>
            ))}
          </dl>
          <h3 className="mt-8 text-xl font-semibold">Domaines d’intérêt</h3>
          <ul className="mt-3 flex flex-wrap gap-2">
            {profil.domainesInteret.map((d) => <li key={d} className="rounded-lg bg-gris px-3 py-1.5 font-medium">{d}</li>)}
          </ul>
        </section>

        <section aria-labelledby="outils">
          <h2 id="outils" className="text-3xl font-semibold">Outils numériques</h2>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {logiciels.map((l) => (
              <li key={l.nom} className="carte p-4">
                <span className="font-semibold">{l.nom}</span>
                {l.niveau && <span className="ml-2 rounded-md bg-cyan/20 px-2 py-0.5 text-sm font-medium">{l.niveau}</span>}
              </li>
            ))}
          </ul>
          <div className="mt-4"><Notice type="completer"><p>Seul le niveau de SolidWorks est indiqué. Les autres niveaux de maîtrise seront ajoutés dans <code>src/data/profil.ts</code> lorsque je les aurai évalués.</p></Notice></div>
          <h3 className="mt-8 text-xl font-semibold">Rencontrés dans les SAÉ</h3>
          <ul className="mt-3 space-y-2">
            {outilsSAE.map((o) => <li key={o.nom}><span className="font-semibold">{o.nom}</span> — {o.contexte}</li>)}
          </ul>
        </section>

        <section aria-labelledby="projet">
          <h2 id="projet" className="text-3xl font-semibold">Mon projet d’études</h2>
          <p className="mt-4 max-w-2xl text-lg">{profil.objectif}</p>
          <div className="mt-4"><Notice type="completer"><p>Les écoles et les filières visées seront précisées ici quand mon choix sera arrêté.</p></Notice></div>
        </section>
      </div>
    </>
  )
}
