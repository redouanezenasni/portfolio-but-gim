import { Link } from 'react-router-dom'
import PageHeader from '../components/PageHeader'
import Notice from '../components/Notice'
import Vide from '../components/Vide'
import DocLink from '../components/DocLink'
import { competences } from '../data/competences'
import { realisations } from '../data/realisations'
import { autoevaluation } from '../data/autoevaluation'

const Champ = ({ titre, items }: { titre: string; items: string[] }) => (
  <div>
    <h4 className="font-semibold">{titre}</h4>
    {items.length ? <ul className="mt-1 list-disc space-y-1 pl-5 marker:text-cyan-deep">{items.map((i) => <li key={i}>{i}</li>)}</ul> : <p className="mt-1 italic text-nuit-500">À renseigner</p>}
  </div>
)

export default function Autoevaluation() {
  return (
    <>
      <PageHeader titre="Autoévaluation" intro="Un tableau de bord par compétence : mes réalisations et mes preuves, puis mon analyse personnelle." />
      <div className="mx-auto max-w-6xl space-y-8 px-4 py-12 sm:px-6">
        <Notice type="completer">
          <p>L’autoévaluation sera renseignée manuellement après validation des modalités demandées par l’IUT. Aucun pourcentage de maîtrise n’est calculé.</p>
        </Notice>
        <div className="grid gap-6 lg:grid-cols-2">
          {competences.map((c) => {
            const a = autoevaluation[c.id]
            const liees = realisations.filter((r) => r.competences.includes(c.id))
            const preuves = liees.flatMap((r) => r.preuves)
            return (
              <article key={c.id} className="carte space-y-4 p-5">
                <h2 className="text-xl font-semibold"><Link to={`/competences/${c.id}`} className="hover:underline">{c.id} — {c.titre}</Link></h2>
                <div>
                  <h3 className="font-semibold">Mes réalisations</h3>
                  {liees.length ? (
                    <ul className="mt-1 list-disc pl-5 marker:text-cyan-deep">
                      {liees.map((r) => <li key={r.slug}><Link to={`/realisations/${r.slug}`} className="lien">{r.code}</Link></li>)}
                    </ul>
                  ) : <p className="mt-1 italic text-nuit-500">Aucune réalisation rattachée</p>}
                </div>
                <div>
                  <h3 className="font-semibold">Mes preuves</h3>
                  {preuves.length ? <ul className="mt-2 space-y-2">{preuves.map((p) => <li key={p.fichier}><DocLink preuve={p} /></li>)}</ul> : <p className="mt-1 italic text-nuit-500">Aucune preuve pour l’instant</p>}
                </div>
                <Champ titre="Mes points forts" items={a.pointsForts} />
                <Champ titre="Mes difficultés" items={a.difficultes} />
                <Champ titre="Mes objectifs de progression" items={a.objectifs} />
                <div>
                  <h3 className="font-semibold">Mon positionnement personnel</h3>
                  {a.positionnement ? <p className="mt-1">{a.positionnement}</p> : <div className="mt-1"><Vide texte="À renseigner" /></div>}
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </>
  )
}
