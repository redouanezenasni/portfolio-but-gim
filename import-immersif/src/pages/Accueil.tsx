import { Link } from 'react-router-dom'
import { profil } from '../data/profil'
import Home from './Home'

function Engrenage() {
  return (
    <svg viewBox="-110 -110 220 220" className="engrenage" aria-hidden>
      {Array.from({ length: 18 }, (_, i) => <rect key={i} x="-9" y="-102" width="18" height="22" transform={`rotate(${i * 20})`} />)}
      {[84, 62, 36, 18].map((r) => <circle key={r} r={r} />)}
      <path d="M-105 0H105M0-105V105" strokeDasharray="10 4" />
    </svg>
  )
}

export default function Accueil() {
  return (
    <>
      <section className="heros">
        <div>
          <p>&gt; portfolio.exe</p>
          <p className="pixel geant">PORTFOLIO_</p>
          <p className="pixel jaune">BUT GIM</p>
          <div className="fen"><h2>Étudiant</h2><p><b>{profil.nom}</b><br />{profil.annee} de BUT GIM<br />{profil.etablissement}</p></div>
          <div className="fen"><h2>Accès rapide</h2><p>
            <Link to="/realisations">📁 Réalisations (SAÉ)</Link><br />
            <Link to="/competences">📁 Compétences</Link><br />
            <Link to="/documents">📁 Mes documents</Link></p></div>
        </div>
        <Engrenage />
      </section>
      <Home />
    </>
  )
}
