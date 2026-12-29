export default function DataTable({ entetes, lignes, legende }: { entetes: string[]; lignes: string[][]; legende?: string }) {
  return (
    <div className="carte overflow-x-auto">
      <table className="w-full min-w-[34rem] border-collapse text-left text-sm sm:text-base">
        {legende && <caption className="sr-only">{legende}</caption>}
        <thead className="bg-nuit text-white">
          <tr>
            {entetes.map((e) => (
              <th key={e} scope="col" className="px-3 py-2.5 font-semibold">{e}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {lignes.map((l, i) => (
            <tr key={i} className={i % 2 ? 'bg-gris/60' : ''}>
              {l.map((c, j) => (
                <td key={j} className={`px-3 py-2.5 align-top ${j === 0 ? 'font-medium' : ''}`}>{c}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
