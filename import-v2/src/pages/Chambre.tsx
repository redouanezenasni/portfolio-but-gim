import { useEffect, useRef, useState, type PointerEvent } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import img from '../assets/chambre.webp'
import { rubriques as navigation } from '../data/nav'

export default function Chambre() {
  const go = useNavigate()
  const retour = useLocation().state?.retour
  const [zoom, setZoom] = useState(false)
  const minuteur = useRef<number>()
  const scene = useRef<HTMLDivElement>(null)
  const ecran = useRef<HTMLElement>(null)
  useEffect(() => () => clearTimeout(minuteur.current), [])
  // Projette l'écran (570×440) sur les 4 coins du moniteur, mesurés sur la photo 1536×864
  useEffect(() => {
    const poser = () => {
      if (!scene.current || !ecran.current) return
      const k = scene.current!.clientWidth / 1536
      const [x0, y0, x1, y1, x2, y2, x3, y3] = [408, 129, 979, 168, 978, 555, 410, 572].map((v) => v * k)
      const ax = x1 - x2, bx = x3 - x2, sx = x0 - x1 + x2 - x3
      const ay = y1 - y2, by = y3 - y2, sy = y0 - y1 + y2 - y3
      const d = ax * by - bx * ay
      const g = (sx * by - bx * sy) / d, h = (ax * sy - sx * ay) / d
      ecran.current!.style.transform = `matrix3d(${(x1 - x0 + g * x1) / 570},${(y1 - y0 + g * y1) / 570},0,${g / 570},${(x3 - x0 + h * x3) / 440},${(y3 - y0 + h * y3) / 440},0,${h / 440},0,0,1,0,${x0},${y0},0,1)`
    }
    const o = new ResizeObserver(poser)
    o.observe(scene.current!)
    return () => o.disconnect()
  }, [])
  const ouvrir = (to: string) => {
    if (zoom) return
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return go(to)
    setZoom(true)
    minuteur.current = window.setTimeout(() => go(to), 750)
  }
  const suivre = (e: PointerEvent<HTMLElement>) => {
    if (e.pointerType !== 'mouse') return
    e.currentTarget.style.setProperty('--mx', `${(e.clientX / innerWidth - 0.5) * 12}px`)
    e.currentTarget.style.setProperty('--my', `${(e.clientY / innerHeight - 0.5) * 8}px`)
  }
  return (
    <main className={`chambre ${zoom ? 'zoom' : retour ? 'retour' : ''}`} onPointerMove={suivre}>
      <h1 className="sr-only">Portfolio de Redouane, BUT Génie Industriel et Maintenance</h1>
      <div className="scene" ref={scene}>
        <img src={img} alt="Chambre au lever du soleil avec un ordinateur rétro sur le bureau" />
        <div className="soleil" aria-hidden />
        <div className="objet souris" style={{ backgroundImage: `url(${img})` }} aria-hidden />
        <div className="objet manette" style={{ backgroundImage: `url(${img})` }} aria-hidden />
        <nav className="ecran" ref={ecran} aria-label="Rubriques sur l’écran de l’ordinateur">
          <div className="titre">portfolio.exe</div>
          <p className="pixel">PORTFOLIO</p>
          <p>Génie Industriel et Maintenance</p>
          <ul>{navigation.map(({ to, label, Icone }) => <li key={to}><button onClick={() => ouvrir(to)}><Icone aria-hidden size={18} />{label}</button></li>)}</ul>
          <button className="entrer" onClick={() => ouvrir('/accueil')}>portfolio.exe – Entrer</button>
        </nav>
      </div>
      <div className="voile" aria-hidden />
      <div className="menu-mobile">
        <p>Touchez une rubrique pour entrer dans l’ordinateur.</p>
        {navigation.map((n) => <button key={n.to} onClick={() => ouvrir(n.to)}>{n.label}</button>)}
      </div>
    </main>
  )
}
