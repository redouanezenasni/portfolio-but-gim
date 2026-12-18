import type { ReactNode } from 'react'

export default function PageHeader({ titre, intro, children }: { titre: string; intro?: string; children?: ReactNode }) {
  return (
    <header className="quadrillage bg-nuit text-white">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 md:py-16">
        <h1 className="max-w-3xl text-3xl font-semibold text-white sm:text-4xl md:text-5xl">{titre}</h1>
        {intro && <p className="mt-4 max-w-2xl text-lg text-gris-600">{intro}</p>}
        {children}
      </div>
    </header>
  )
}
