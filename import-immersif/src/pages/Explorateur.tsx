import { useState } from 'react'
import { NavLink, useParams } from 'react-router-dom'
import { realisations, getRealisation } from '../data/realisations'
import DocLink from '../components/DocLink'
import DataTable from '../components/DataTable'
import CompetenceChip from '../components/CompetenceChip'
import Notice from '../components/Notice'
import PhotoSlot from '../components/PhotoSlot'
import Realisations from './Realisations'

const onglets = ['Vue d’ensemble', 'Démarche', 'Documents']

function Fiche({ slug }: { slug: string }) {
  const [o, setO] = useState(0)
  const r = getRealisation(slug)
  if (!r) return <p className="p-4">Réalisation introuvable. Choisissez une SAÉ dans la liste.</p>
  return (
    <article className="fen">
      <h2>{r.code} — {r.titre}</h2>
      <div className="onglets">{onglets.map((t, i) => <button key={t} aria-pressed={o === i} onClick={() => setO(i)}>{t}</button>)}</div>
      <div className="space-y-4 p-4">
        {o === 0 && <>
          <p>{r.semestre}, {r.domaine}, {r.statut}</p>
          <p className="text-lg">{r.resume}</p>
          <div className="flex flex-wrap gap-2">{r.competences.length ? r.competences.map((c) => <CompetenceChip key={c} id={c} />) : <i>Compétences à confirmer</i>}</div>
          {r.noteCompetences && <Notice><p>{r.noteCompetences}</p></Notice>}
          <p>Équipe : {r.equipe.join(', ')}</p>
          {r.precisions.length > 0 && <h3 className="text-xl">À préciser</h3>}
          {r.precisions.map((p) => <Notice key={p}><p>{p}</p></Notice>)}
          <div className="grid gap-3 sm:grid-cols-2">{r.photos.map((p) => <PhotoSlot key={p.label} {...p} />)}</div>
        </>}
        {o === 1 && <>
          <h3 className="text-xl">Travaux réalisés</h3>
          <ul className="list-disc pl-6">{r.travaux.map((t) => <li key={t}>{t}</li>)}</ul>
          {r.blocs.map((b) => <section key={b.titre} className="space-y-2">
            <h3 className="text-xl">{b.titre}</h3>
            {b.paragraphes?.map((p) => <p key={p}>{p}</p>)}
            {b.liste && <ul className="list-disc pl-6">{b.liste.map((l) => <li key={l}>{l}</li>)}</ul>}
            {b.tableau && <DataTable entetes={b.tableau.entetes} lignes={b.tableau.lignes} legende={b.titre} />}
          </section>)}
        </>}
        {o === 2 && <ul className="grid gap-3">{r.preuves.map((p) => <li key={p.fichier}><DocLink preuve={p} /></li>)}</ul>}
        {r.pageDediee && <NavLink className="lien" to={r.pageDediee.to}>{r.pageDediee.label}</NavLink>}
      </div>
    </article>
  )
}

export default function Explorateur() {
  const { slug } = useParams()
  return (
    <div className="explorateur">
      <aside className="fen">
        <h2>Liste des SAÉ</h2>
        <NavLink to="/realisations" end>Toutes les réalisations</NavLink>
        {realisations.map((r) => <NavLink key={r.slug} to={`/realisations/${r.slug}`}><b>{r.code}</b><br />{r.titre}</NavLink>)}
      </aside>
      <div className="min-w-0">{slug ? <Fiche key={slug} slug={slug} /> : <Realisations />}</div>
    </div>
  )
}
