import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-24 text-center sm:px-6">
      <h1 className="text-4xl font-semibold">Page introuvable</h1>
      <p className="mt-4 text-lg text-nuit-700">Cette page n’existe pas ou a changé d’adresse.</p>
      <Link to="/accueil" className="btn-nuit mt-8">Retour à l’accueil</Link>
    </div>
  )
}
