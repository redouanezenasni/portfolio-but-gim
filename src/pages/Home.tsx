import { Link } from 'react-router-dom'
import { ArrowRight, Wrench, TrendingUp, PlugZap, Users, ShieldCheck } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { profil } from '../data/profil'
import { competences } from '../data/competences'
import { realisations } from '../data/realisations'
import PhotoSlot from '../components/PhotoSlot'
import RealisationCard from '../components/RealisationCard'

export const iconesCompetences: Record<string, LucideIcon> = { C1: Wrench, C2: TrendingUp, C3: PlugZap, C4: Users, C5: ShieldCheck }

export default function Home() {
  const miseEnAvant = realisations.filter((r) => r.misEnAvant).slice(0, 3)
  return (
    <>
      <section className="quadrillage bg-nuit text-white">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-14 sm:px-6 md:grid-cols-[1.2fr_1fr] md:py-20">
          <div className="entree">
            <h1 className="text-4xl font-semibold leading-tight text-white sm:text-5xl md:text-6xl">{profil.titreSite}</h1>
            <p className="mt-4 font-titre text-xl text-cyan sm:text-2xl">{profil.sousTitre}</p>
            <p className="mt-5 max-w-xl text-lg text-gris-600">{profil.accroche}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/competences" className="btn-plein">Voir les compétences <ArrowRight aria-hidden className="h-4 w-4" /></Link>
              <Link to="/realisations" className="btn-contour">Voir les réalisations <ArrowRight aria-hidden className="h-4 w-4" /></Link>
            </div>
          </div>
          <PhotoSlot
            label="Photographie industrielle ou personnelle"
            src={profil.photoAccueil}
            className="[&_figcaption]:text-gris-600 [&>div]:border-white/30 [&>div]:bg-white/5 [&>div]:text-gris-600"
          />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <h2 className="text-3xl font-semibold">Mon profil</h2>
        <div className="mt-6 grid gap-6 md:grid-cols-3">
          <div className="carte p-5">
            <h3 className="text-xl font-semibold">Ma formation</h3>
<p className="mt-2 text-nuit-700">
  Je suis en deuxième année de BUT Génie Industriel et Maintenance à l'IUT de Tremblay-en-France.
</p>
          </div>
          <div className="carte p-5">
            <h3 className="text-xl font-semibold">Mon parcours</h3>
<p className="mt-2 text-nuit-700">
  J'ai choisi le parcours ISP, qui me permet de découvrir différents domaines liés aux systèmes industriels.
</p>
          </div>
          <div className="carte p-5">
            <h3 className="text-xl font-semibold">Ce qui m'intéresse</h3>
<p className="mt-2 text-nuit-700">
  J'aime particulièrement l'automatisme, comprendre le fonctionnement des machines et découvrir les systèmes automatisés.
</p> 
          </div>
        </div>
        <p className="mt-4"><Link to="/a-propos" className="lien">En savoir plus sur mon parcours</Link></p>
      </section>

      <section className="bg-gris py-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h2 className="text-3xl font-semibold">Les cinq compétences du BUT GIM</h2>
          <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {competences.map((c) => {
              const Icone = iconesCompetences[c.id]
              const n = realisations.filter((r) => r.competences.includes(c.id)).length
              return (
                <li key={c.id}>
                  <Link to={`/competences/${c.id}`} className="carte flex h-full flex-col gap-2 p-4 transition-colors hover:border-cyan">
                    <Icone aria-hidden className="h-6 w-6 text-cyan-deep" />
                    <span className="font-titre text-2xl font-semibold">{c.id}</span>
                    <span className="text-sm text-nuit-700">{c.titre}</span>
                    <span className="mt-auto pt-2 text-sm font-medium text-cyan-deep">
                      {n ? `${n} réalisation${n > 1 ? 's' : ''}` : 'Aucune réalisation pour l’instant'}
                    </span>
                  </Link>
                </li>
              )
            })}
          </ul>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <h2 className="text-3xl font-semibold">Réalisations mises en avant</h2>
          <Link to="/realisations" className="lien">Toutes les réalisations</Link>
        </div>
        <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {miseEnAvant.map((r) => <RealisationCard key={r.slug} r={r} />)}
        </div>
        <div className="carte mt-8 flex flex-wrap items-center justify-between gap-4 border-cyan bg-cyan/10 p-6">
          <div>
            <h3 className="text-2xl font-semibold">Projet GIM’ÉOLE</h3>
            <p className="mt-1 max-w-2xl text-nuit-700">Une éolienne conçue pour des essais en soufflerie : maintenance (SAÉ 2.01) et contrôle et mesure (SAÉ 2.05).</p>
          </div>
          <Link to="/projet-gimeole" className="btn-nuit">Découvrir le projet <ArrowRight aria-hidden className="h-4 w-4" /></Link>
        </div>
      </section>
    </>
  )
}
