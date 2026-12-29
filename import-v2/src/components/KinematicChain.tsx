import { ArrowDown, ArrowRight } from 'lucide-react'
import { Fragment } from 'react'

export default function KinematicChain({ etapes }: { etapes: string[] }) {
  return (
    <ol className="flex flex-col items-stretch gap-2 md:flex-row md:items-center" aria-label="Chaîne cinématique">
      {etapes.map((e, i) => (
        <Fragment key={e}>
          <li className="carte flex-1 border-nuit bg-white px-3 py-4 text-center font-titre text-lg font-semibold">{e}</li>
          {i < etapes.length - 1 && (
            <li aria-hidden className="flex justify-center text-cyan-deep">
              <ArrowRight className="hidden h-6 w-6 md:block" />
              <ArrowDown className="h-6 w-6 md:hidden" />
            </li>
          )}
        </Fragment>
      ))}
    </ol>
  )
}
