import type { ReactNode } from 'react'
import { Info } from 'lucide-react'

/** « precision » : nuance importante sur ce qui a été réellement fait. « completer » : contenu à renseigner. */
export default function Notice({ type = 'precision', children }: { type?: 'precision' | 'completer'; children: ReactNode }) {
  const style =
    type === 'precision'
      ? 'border-cyan bg-cyan/10'
      : 'border-dashed border-nuit-300 bg-gris'
  return (
    <div className={`flex gap-3 rounded-carte border-l-4 p-4 ${style} ${type === 'completer' ? 'border-l-nuit-300' : ''}`}>
      <Info aria-hidden className="mt-0.5 h-5 w-5 shrink-0 text-cyan-deep" />
      <div className="space-y-1 text-nuit">{children}</div>
    </div>
  )
}
