import { useEffect, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { Menu, X, Cog } from 'lucide-react'
import { navigation, profil } from '../data/profil'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}

function Navbar() {
  const [ouvert, setOuvert] = useState(false)
  const { pathname } = useLocation()
  useEffect(() => {
    setOuvert(false)
  }, [pathname])

  const lien = ({ isActive }: { isActive: boolean }) =>
    `rounded-lg px-3 py-2 font-medium transition-colors ${isActive ? 'bg-white/15 text-white' : 'text-gris-600 hover:bg-white/10 hover:text-white'}`

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-nuit text-white">
      <nav aria-label="Navigation principale" className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        <Link to="/" className="flex items-center gap-2 font-titre text-lg font-semibold text-white" aria-label="Retour à l’accueil">
          <Cog aria-hidden className="h-6 w-6 text-cyan" />
          {profil.prenom} · GIM ISP
        </Link>
        <ul className="hidden items-center gap-1 lg:flex">
          {navigation.map((n) => (
            <li key={n.to}>
              <NavLink to={n.to} end={n.to === '/'} className={lien}>{n.label}</NavLink>
            </li>
          ))}
        </ul>
        <button
          type="button"
          className="rounded-lg p-2 hover:bg-white/10 lg:hidden"
          aria-expanded={ouvert}
          aria-controls="menu-mobile"
          onClick={() => setOuvert(!ouvert)}
        >
          <span className="sr-only">{ouvert ? 'Fermer le menu' : 'Ouvrir le menu'}</span>
          {ouvert ? <X aria-hidden /> : <Menu aria-hidden />}
        </button>
      </nav>
      {ouvert && (
        <ul id="menu-mobile" className="space-y-1 border-t border-white/10 px-4 py-3 lg:hidden">
          {navigation.map((n) => (
            <li key={n.to}>
              <NavLink to={n.to} end={n.to === '/'} className={(s) => `block ${lien(s)}`}>{n.label}</NavLink>
            </li>
          ))}
        </ul>
      )}
    </header>
  )
}

function Footer() {
  return (
    <footer className="mt-20 bg-nuit text-gris-600">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:px-6 md:grid-cols-2">
        <div className="space-y-2">
          <p className="font-titre text-lg font-semibold text-white">{profil.titreSite}</p>
          <p>{profil.nom} — {profil.annee} de {profil.formation}, parcours ISP, {profil.semestre}.</p>
          <p>{profil.etablissement}</p>
          <p className="text-sm">Portfolio évolutif, complété au fil des semestres.</p>
        </div>
        <ul className="grid grid-cols-2 gap-x-6 gap-y-1">
          {navigation.map((n) => (
            <li key={n.to}><Link to={n.to} className="hover:text-white hover:underline">{n.label}</Link></li>
          ))}
        </ul>
      </div>
    </footer>
  )
}

export default function Layout() {
  return (
    <>
      <a href="#contenu" onClick={(e) => { e.preventDefault(); document.getElementById('contenu')?.focus() }} className="sr-only focus:not-sr-only focus:absolute focus:left-2 focus:top-2 focus:z-50 focus:rounded focus:bg-white focus:px-3 focus:py-2">
        Aller au contenu
      </a>
      <ScrollToTop />
      <Navbar />
      <main id="contenu" tabIndex={-1} className="outline-none">
        <Outlet />
      </main>
      <Footer />
    </>
  )
}
