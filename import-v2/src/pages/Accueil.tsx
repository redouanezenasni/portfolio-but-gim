import { Link } from 'react-router-dom'
import { profil } from '../data/profil'
import Home from './Home'
import img from '../assets/chambre.webp'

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
        <figure className="vignette"><div style={{ backgroundImage: `url(${img})` }} role="img" aria-label="Lever du soleil vu depuis la chambre" /></figure>
      </section>
      <Home />
    </>
  )
}
