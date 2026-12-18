import { FileText } from 'lucide-react'
import type { Preuve } from '../types'
import { asset } from '../lib/assets'

export default function DocLink({ preuve }: { preuve: Preuve }) {
  return (
    <a
      href={asset(preuve.fichier)}
      target="_blank"
      rel="noreferrer"
      className="carte flex items-center gap-3 p-3 transition-colors hover:border-cyan"
    >
      <FileText aria-hidden className="h-6 w-6 shrink-0 text-cyan-deep" />
      <span>
        <span className="block font-medium">{preuve.label}</span>
        <span className="block text-sm text-nuit-500">{preuve.note ?? 'Document PDF — s’ouvre dans un nouvel onglet'}</span>
      </span>
    </a>
  )
}
