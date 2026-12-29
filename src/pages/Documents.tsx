import { realisations } from '../data/realisations'
import DocLink from '../components/DocLink'

export default function Documents() {
  return (
    <div className="space-y-4 p-4">
      <h1 className="text-3xl">Documents</h1>
      {realisations.filter((r) => r.preuves.length).map((r) => (
        <section key={r.slug} className="fen"><h2>{r.code} — {r.titre}</h2>
          <ul className="grid gap-3 p-3 sm:grid-cols-2">{r.preuves.map((p) => <li key={p.fichier}><DocLink preuve={p} /></li>)}</ul>
        </section>
      ))}
    </div>
  )
}
