
import { FileText, Image as ImageIcon } from 'lucide-react'
import type { Preuve } from '../types'
import { asset } from '../lib/assets'

export default function DocLink({ preuve }: { preuve: Preuve }) {
  const fichier = asset(preuve.fichier)

  if (preuve.type === 'video') {
    return (
      <div className="carte overflow-hidden">
        <video
          controls
          preload="metadata"
          className="w-full aspect-video bg-nuit"
        >
          <source src={fichier} type="video/mp4" />
          Ton navigateur ne prend pas en charge la lecture vidéo.
        </video>
        <div className="p-3">
          <span className="block font-medium">{preuve.label}</span>
          <span className="block text-sm text-nuit-500">
            {preuve.note ?? 'Vidéo — lecture directement dans le portfolio'}
          </span>
        </div>
      </div>
    )
  }

  const Icone = preuve.type === 'image' ? ImageIcon : FileText

  return (
    <a
      href={fichier}
      target="_blank"
      rel="noreferrer"
      className="carte flex items-center gap-3 p-3 transition-colors hover:border-cyan"
    >
      <Icone aria-hidden className="h-6 w-6 shrink-0 text-cyan-deep" />
      <span>
        <span className="block font-medium">{preuve.label}</span>
        <span className="block text-sm text-nuit-500">
          {preuve.note ?? (preuve.type === 'image' ? 'Image — s’ouvre dans un nouvel onglet' : 'Document PDF — s’ouvre dans un nouvel onglet')}
        </span>
      </span>
    </a>
  )
}
