export default function Vide({ texte = 'À compléter' }: { texte?: string }) {
  return <p className="rounded-lg border border-dashed border-nuit-300 bg-gris px-4 py-3 italic text-nuit-500">{texte}</p>
}
