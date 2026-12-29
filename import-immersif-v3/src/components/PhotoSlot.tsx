import { Camera } from 'lucide-react'
import type { Photo } from '../types'
import { asset } from '../lib/assets'

interface Props extends Partial<Photo> {
  label: string
  className?: string
  ratio?: string
}

/** Affiche la photo si `src` est renseigné, sinon un emplacement temporaire clairement identifié. */
export default function PhotoSlot({ label, src, alt, className = '', ratio = 'aspect-[4/3]' }: Props) {
  return (
    <figure className={className}>
      {src ? (
        <img src={asset(src)} alt={alt ?? label} loading="lazy" className={`${ratio} w-full rounded-carte object-cover`} />
      ) : (
        <div
          role="img"
          aria-label={`Emplacement temporaire : ${label}`}
          className={`${ratio} flex w-full flex-col items-center justify-center gap-2 rounded-carte border-2 border-dashed border-nuit-300 bg-gris px-4 text-center text-nuit-500`}
        >
          <Camera aria-hidden className="h-7 w-7" />
          <span className="text-sm font-semibold">Photo à ajouter</span>
        </div>
      )}
      <figcaption className="mt-2 text-sm text-nuit-500">{label}</figcaption>
    </figure>
  )
}
