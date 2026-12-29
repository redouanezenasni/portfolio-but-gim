import { Link } from 'react-router-dom'
import type { CompetenceId } from '../types'

export default function CompetenceChip({ id }: { id: CompetenceId }) {
  return (
    <Link
      to={`/competences/${id}`}
      className="rounded-md bg-nuit px-2 py-0.5 text-sm font-semibold text-white hover:bg-nuit-700"
    >
      {id}
    </Link>
  )
}
