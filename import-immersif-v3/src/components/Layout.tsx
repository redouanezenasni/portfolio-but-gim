import { useEffect, useRef, useState } from 'react'
import { NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom'
import { profil } from '../data/profil'
import { rubriques as navigation } from '../data/nav'


export default function Layout() {
  const { pathname } = useLocation()
  const go = useNavigate()
  const zone = useRef<HTMLElement>(null)
  const [sortie, setSortie] = useState(false)
  const rubrique = navigation.find((n) => pathname.startsWith(n.to))?.label ?? 'Portfolio'
  useEffect(() => { zone.current?.scrollTo(0, 0) }, [pathname])
  const quitter = () => {
    setSortie(true)
    setTimeout(() => go('/', { state: { retour: true } }), matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 450)
  }
  useEffect(() => {
    const k = (e: KeyboardEvent) => e.key === 'Escape' && quitter()
    addEventListener('keydown', k)
    return () => removeEventListener('keydown', k)
  }, [])
  return (
    <div className={`os ${sortie ? 'sortie' : ''}`}>
      <header className="barre">
        <span>🖥️ Portfolio — {rubrique}</span>
        <button onClick={quitter}>✕ Retour à la chambre</button>
      </header>
      <div className="corps">
        <nav aria-label="Navigation principale">
          {navigation.map(({ to, label, Icone }) => <NavLink key={to} to={to} onClick={() => zone.current?.scrollTo(0, 0)}><Icone aria-hidden size={18} />{label}</NavLink>)}
        </nav>
        <main ref={zone}>
          <Outlet />
          <footer>{profil.nom} — {profil.annee} de {profil.formation}, parcours ISP, {profil.semestre}. {profil.etablissement}. Portfolio évolutif, complété au fil des semestres.</footer>
        </main>
      </div>
      <div className="taches"><button onClick={quitter}>⊞ Quitter</button><span>portfolio.exe</span><time>07:30</time></div>
    </div>
  )
}
