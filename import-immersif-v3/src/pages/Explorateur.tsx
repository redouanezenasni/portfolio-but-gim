import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { realisations, getRealisation } from '../data/realisations'
import { semestres } from '../data/semestres'
import DocLink from '../components/DocLink'
import DataTable from '../components/DataTable'
import CompetenceChip from '../components/CompetenceChip'
import Notice from '../components/Notice'
import PhotoSlot from '../components/PhotoSlot'
import { asset } from '../lib/assets'
import type { Preuve, Realisation } from '../types'

const apercu = (p?: Preuve) => p && asset(p.fichier.replace('documents/', 'apercus/').replace(/\.pdf$/, '.webp'))

function Carte({ r }: { r: Realisation }) {
  const pdf = r.preuves.find((p) => p.type === 'pdf')
  return (
    <Link to={`/realisations/${r.slug}`} className="projet">
      <div className="couverture">{pdf ? <img src={apercu(pdf)} alt="" loading="lazy" /> : <span>{r.domaine}</span>}</div>
      <div className="p-4">
        <h3>{r.code}</h3>
        <p className="font-semibold">{r.titre}</p>
        <p className="extrait">{r.resume}</p>
        <p className="meta">{r.domaine}, {r.statut.toLowerCase()}{r.competences.length > 0 && `, ${r.competences.join(' ')}`}</p>
      </div>
    </Link>
  )
}

function Ensemble() {
  const [filtre, setFiltre] = useState('tous')
  const presents = semestres.filter((s) => realisations.some((r) => r.semestre === s.id))
  return (
    <div className="page">
      <h1>Réalisations</h1>
      <p className="max-w-2xl">Retrouve ici les SAÉ et les différents travaux réalisés pendant mon BUT GIM. Chaque projet dispose d’une fiche qui présente le travail effectué, les compétences mobilisées et les documents associés.</p>
      <div className="filtres" role="group" aria-label="Filtrer par semestre">
        {['tous', ...presents.map((s) => s.id)].map((s) => <button key={s} aria-pressed={filtre === s} onClick={() => setFiltre(s)}>{s === 'tous' ? 'Tous les semestres' : s}</button>)}
      </div>
      {presents.filter((s) => filtre === 'tous' || filtre === s.id).map((s) => (
        <section key={s.id}>
          <h2>Semestre {s.id.slice(1)}</h2>
          <div className="projets">{realisations.filter((r) => r.semestre === s.id).map((r) => <Carte key={r.slug} r={r} />)}</div>
        </section>
      ))}
    </div>
  )
}

function Fiche({ slug }: { slug: string }) {
  const r = getRealisation(slug)
  if (!r) return <div className="page"><p>Réalisation introuvable.</p><Link className="lien" to="/realisations">Voir toutes les SAÉ</Link></div>
  const i = realisations.indexOf(r)
  const avant = realisations[i - 1], apres = realisations[i + 1]
  const photos = r.photos.filter((p) => p.src)
  return (
    <article className="page">
      <Link className="lien" to="/realisations">Toutes les réalisations</Link>
      <header><p>{r.code}</p><h1>{r.titre}</h1><p>{r.semestre}, {r.domaine}, {r.statut}</p></header>
      <div className="fiche">
        <div className="space-y-6">
          <section><h2>Présentation</h2><p>{r.resume}</p></section>
          <section><h2>Travaux réalisés</h2><ul>{r.travaux.map((t) => <li key={t}>{t}</li>)}</ul></section>
          {r.blocs.map((b) => <section key={b.titre}>
            <h2>{b.titre}</h2>
            {b.paragraphes?.map((p) => <p key={p}>{p}</p>)}
            {b.liste && <ul>{b.liste.map((l) => <li key={l}>{l}</li>)}</ul>}
            {b.tableau && <DataTable entetes={b.tableau.entetes} lignes={b.tableau.lignes} legende={b.titre} />}
          </section>)}
          {r.precisions.length > 0 && <section><h2>À préciser</h2>{r.precisions.map((p) => <Notice key={p}><p>{p}</p></Notice>)}</section>}
          {photos.length > 0 && <section className="grid gap-3 sm:grid-cols-2">{photos.map((p) => <PhotoSlot key={p.label} {...p} />)}</section>}
          {r.pageDediee && <Link className="lien" to={r.pageDediee.to}>{r.pageDediee.label}</Link>}
        </div>
        <aside className="space-y-6">
          <section><h2>Compétences</h2>
            <div className="flex flex-wrap gap-2">{r.competences.length ? r.competences.map((c) => <CompetenceChip key={c} id={c} />) : <i>À confirmer</i>}</div>
            {r.noteCompetences && <Notice><p>{r.noteCompetences}</p></Notice>}
          </section>
          <section><h2>Équipe</h2><p>{r.equipe.join(', ')}</p></section>
          <section><h2>Documents associés</h2>
            {r.preuves.map((p) => <div key={p.fichier}>{p.type === 'pdf' && <img className="feuille" src={apercu(p)} alt="" loading="lazy" />}<DocLink preuve={p} /></div>)}
          </section>
        </aside>
      </div>
      <nav className="suite" aria-label="Autres réalisations">
        {avant ? <Link className="lien" to={`/realisations/${avant.slug}`}>Précédent : {avant.code}</Link> : <span />}
        {apres && <Link className="lien" to={`/realisations/${apres.slug}`}>Suivant : {apres.code}</Link>}
      </nav>
    </article>
  )
}

export default function Explorateur() {
  const { slug } = useParams()
  return slug ? <Fiche key={slug} slug={slug} /> : <Ensemble />
}
