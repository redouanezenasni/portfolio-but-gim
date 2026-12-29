import { useState, type PointerEvent } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import img from '../assets/chambre.webp'
import { navigation } from '../data/profil'

export default function Chambre() {
  const go = useNavigate()
  const retour = useLocation().state?.retour
  const [zoom, setZoom] = useState(false)
  const ouvrir = (to: string) => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return go(to)
    setZoom(true)
    setTimeout(() => go(to), 750)
  }
  const suivre = (e: PointerEvent<HTMLElement>) => {
    if (e.pointerType !== 'mouse') return
    e.currentTarget.style.setProperty('--mx', `${(e.clientX / innerWidth - 0.5) * 12}px`)
    e.currentTarget.style.setProperty('--my', `${(e.clientY / innerHeight - 0.5) * 8}px`)
  }
  return (
    <main className={`chambre ${zoom ? 'zoom' : retour ? 'retour' : ''}`} onPointerMove={suivre}>
      <h1 className="sr-only">Portfolio de Redouane, BUT Génie Industriel et Maintenance</h1>
      <div className="scene">
        <img src={img} alt="Chambre au lever du soleil avec un ordinateur rétro sur le bureau" />
        <div className="soleil" aria-hidden />
        <div className="objet souris" style={{ backgroundImage: `url(${img})` }} aria-hidden />
        <div className="objet manette" style={{ backgroundImage: `url(${img})` }} aria-hidden />
        <nav className="ecran" aria-label="Rubriques sur l’écran de l’ordinateur">
          <button className="titre" onClick={() => ouvrir('/accueil')}>portfolio.exe - Entrer</button>
          <p className="pixel">PORTFOLIO</p>
          <p>Génie Industriel et Maintenance</p>
          <ul>{navigation.map((n) => <li key={n.to}><button onClick={() => ouvrir(n.to)}>📁 {n.label}</button></li>)}</ul>
        </nav>
      </div>
      <div className="menu-mobile">
        <p>Touchez une rubrique pour entrer dans l’ordinateur.</p>
        {navigation.map((n) => <button key={n.to} onClick={() => ouvrir(n.to)}>📁 {n.label}</button>)}
      </div>
    </main>
  )
}
