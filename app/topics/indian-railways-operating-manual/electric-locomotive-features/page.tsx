import Link from 'next/link'

export const metadata = {
  title: 'ELECTRIC LOCOMOTIVE FEATURES | AOM Adda',
}

const heading = 'ELECTRIC LOCOMOTIVE FEATURES'

const columns = ['WDM2', 'WDM3A/B/C/D', 'WDM3A/B/C/D (30 days)', 'WDG3A', 'WDG3A (30 days)', 'WDP1/3A', 'Duration']

const rows: { schedule: string; values: string[]; badge: string }[] = [
  {
    schedule: 'T-1',
    badge: 'bg-sky-600',
    values: ['15 days', '20 days', '20 days', 'As per link', 'As per link', 'As per link', '4 hrs.'],
  },
  {
    schedule: 'T-2',
    badge: 'bg-emerald-600',
    values: ['30 days', '40 days Trip \u2013 30 days', '40 days Trip\u201330 days', '30 days', '30 days', '6 hrs', ''],
  },
  {
    schedule: 'M-2',
    badge: 'bg-teal-600',
    values: ['2 Months', '2 Months', '2 Months', '2 Months', '2 Months', '2 Months', '8 hrs'],
  },
  {
    schedule: 'M-4',
    badge: 'bg-amber-600',
    values: ['4 Months', '4 Months', '4 Months', '4 Months', '4 Months', '4 Months', '16 hrs'],
  },
  {
    schedule: 'M-12',
    badge: 'bg-violet-600',
    values: ['12 Months', '12 Months', '12 Months', '12 Months', '12 Months', '12 Months', '4 days'],
  },
  {
    schedule: 'M-24 MOH)',
    badge: 'bg-rose-600',
    values: ['24 Months', '24 Months', '24 Months', '', '', '', ''],
  },
  {
    schedule: 'M-48 (IOH)',
    badge: 'bg-fuchsia-600',
    values: ['48 Months', '48 Months', '', '', '', '', ''],
  },
  {
    schedule: 'M-96 (POH)',
    badge: 'bg-cyan-700',
    values: ['96 Months', '96 Months', '96 Months', '30 days', '', '', ''],
  },
]

export default function ElectricLocomotiveFeaturesPage() {
  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10 text-slate-800 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <Link
          href="/topics/indian-railways-operating-manual"
          className="text-sm font-semibold text-sky-700 hover:text-sky-800"
        >
          Indian Railways Operating Manual
        </Link>

        <header className="mt-4 rounded-2xl bg-linear-to-r from-sky-600 via-blue-600 to-indigo-600 px-6 py-7 shadow-md sm:px-8">
          <h1 className="text-2xl font-bold leading-snug text-white sm:text-3xl">{heading}</h1>
        </header>

        <div className="mt-6 overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm">
          <table className="w-full min-w-245 border-collapse text-left text-[15px] leading-7">
            <thead>
              <tr className="bg-slate-800 text-white">
                <th className="border border-slate-700 px-3 py-3 font-semibold">Schedule</th>
                {columns.map((column) => (
                  <th key={column} className="whitespace-nowrap border border-slate-700 px-3 py-3 font-semibold">
                    {column}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row, index) => (
                <tr key={row.schedule} className={index % 2 === 0 ? 'bg-white' : 'bg-slate-50'}>
                  <td className="border border-slate-200 px-3 py-2">
                    <span
                      className={`inline-flex h-7 items-center justify-center rounded-full px-3 text-xs font-bold whitespace-nowrap text-white ${row.badge}`}
                    >
                      {row.schedule}
                    </span>
                  </td>
                  {row.values.map((value, valueIndex) => (
                    <td key={`${row.schedule}-${columns[valueIndex]}`} className="whitespace-nowrap border border-slate-200 px-3 py-2">
                      {value}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
