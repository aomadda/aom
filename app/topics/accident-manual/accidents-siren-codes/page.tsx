import Link from 'next/link'

export const metadata = {
  title: 'Accidents Siren Codes | AOM Adda',
}

const colors = [
  'bg-rose-600',
  'bg-sky-600',
  'bg-emerald-600',
  'bg-amber-600',
  'bg-violet-600',
  'bg-cyan-700',
  'bg-indigo-600',
  'bg-orange-600',
]

type Row = { mark: string; description: string; hooters: string }
type Item = { mark: string; text: string; points?: Item[]; lines?: string[] }

const rows: Row[] = [
  {
    mark: '1',
    description: 'When an accident takes place in the loco shed or traffic yard adjoining the loco shed',
    hooters: '2 long',
  },
  {
    mark: '2',
    description: 'When an accident takes place at an out-station but main line is clear -- ART to be moved.',
    hooters: '3 long',
  },
  {
    mark: '3',
    description: 'When an accident takes place at an out station but main line is clear – MRT and ART to be moved.',
    hooters: '3 long & 1 short',
  },
  {
    mark: '4',
    description: 'When an accident takes place at an out-station and main line is blocked – ART to be moved.',
    hooters: '4 long',
  },
  {
    mark: '5',
    description: 'When an accident takes place at an out station the main line is blocked -- MRT and ART to be moved.',
    hooters: '4 long & 1 short',
  },
]

function Badge({ mark, color }: { mark: string; color: string }) {
  return (
    <span
      className={`mt-0.5 inline-flex h-7 min-w-7 shrink-0 items-center justify-center rounded-full px-2 text-xs font-bold whitespace-nowrap text-white ${color}`}
    >
      {mark}
    </span>
  )
}

function Items({ items, color }: { items: Item[]; color: string }) {
  return (
    <ol className="mt-3 space-y-3">
      {items.map((item) => (
        <li key={`${item.mark}-${item.text}`} className="flex items-start gap-2">
          <Badge mark={item.mark} color={color} />
          <div className="min-w-0">
            <p className="text-[15px] leading-7">{item.text}</p>
            {item.lines?.map((line) => (
              <p key={line} className="mt-2 text-[15px] leading-7">
                {line}
              </p>
            ))}
            {item.points ? <Items items={item.points} color={color} /> : null}
          </div>
        </li>
      ))}
    </ol>
  )
}

const info: Item[] = [
  {
    mark: '⏱',
    text: 'The duration of the long hooter shall be 30 seconds and the short hooter shall be 05 seconds with 30 seconds interval between two successive calls. At least 3 calls shall be given.',
  },
]

const operation: Item[] = [
  {
    mark: '🔌',
    text: 'Each siren is equipped with:',
    points: [
      { mark: '◆', text: 'A delayed action switch (Tumbler switch) marked "Accident Warning"' },
      { mark: '◆', text: 'A check switch marked "Test Push"' },
    ],
  },
  { mark: '📢', text: 'The specific siren codes described above must be used to give the emergency call.' },
  {
    mark: '🛠️',
    text: "The 'Test Push' check switch is used to verify the siren and motor are working. To test, press and hold the button until the siren gives a continuous blast of at least 30 seconds, then release.",
  },
  {
    mark: '⚠️',
    text: 'If the "Accident Warning" tumbler switch fails: The emergency call must be given by manually operating the \'Test Push\' check switch, using the specific siren codes as per the table above.',
    lines: [
      'If the Long Range electric siren is out of order: The emergency call should be given by sounding the engine whistle, following the same siren codes.',
    ],
  },
  {
    mark: '🔑',
    text: 'Both the "Accident Warning" tumbler switch and the "Test Push" check switch have locking arrangements. The key for the tumbler switch and the duplicate key for the check switch must be kept in a sealed glass-fronted box. The original check switch key is with the electrical staff. In emergencies, break the glass to retrieve the key, and after use, restore the key and arrange to reseal or replace the glass.',
  },
  { mark: '🧪', text: 'The "Test Push" check switch must be tested by the Electrical Department once every month.' },
  {
    mark: '👤',
    text: 'In case of an accident, the Dy. Chief Controller (Punctuality) on duty in the divisional control is responsible for giving the emergency call.',
  },
  {
    mark: '🚨',
    text: 'Upon hearing the emergency call, all nominated staff must respond immediately and take up their assigned positions and duties.',
  },
]

export default function AccidentsSirenCodesPage() {
  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10 text-slate-800 sm:px-6">
      <div className="mx-auto max-w-5xl">
        <Link href="/topics/accident-manual" className="text-sm font-semibold text-sky-700 hover:text-sky-800">
          Accident Manual
        </Link>

        <header className="mt-4 rounded-2xl bg-linear-to-r from-red-600 via-rose-600 to-orange-500 px-6 py-7 shadow-md sm:px-8">
          <h1 className="text-2xl font-bold leading-snug text-white sm:text-3xl">Accidents Siren Codes</h1>
        </header>

        <section className="mt-6 overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm">
          <table className="w-full min-w-180 border-collapse text-left">
            <thead>
              <tr className="bg-linear-to-r from-red-600 to-rose-600 text-white">
                <th className="px-4 py-3 text-sm font-semibold">S. No.</th>
                <th className="px-4 py-3 text-sm font-semibold">Description of accident</th>
                <th className="px-4 py-3 text-sm font-semibold">No. of hooters to be sounded</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row, index) => (
                <tr key={row.mark} className={index % 2 === 0 ? 'bg-white' : 'bg-rose-50/60'}>
                  <td className="px-4 py-4 align-top">
                    <Badge mark={row.mark} color={colors[index]} />
                  </td>
                  <td className="px-4 py-4 text-[15px] leading-7">{row.description}</td>
                  <td className="px-4 py-4 align-top">
                    <span className={`inline-flex rounded-full px-3 py-1 text-sm font-semibold text-white ${colors[index]}`}>
                      {row.hooters}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        <section className="mt-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <div className="flex items-start gap-3">
            <Badge mark="ℹ" color={colors[5]} />
            <div className="min-w-0">
              <p className="text-[15px] font-semibold leading-7 text-slate-900">Important Information:</p>
              <Items items={info} color={colors[6]} />
            </div>
          </div>
        </section>

        <section className="mt-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <div className="flex items-start gap-3">
            <Badge mark="602.1" color={colors[7]} />
            <div className="min-w-0">
              <p className="text-[15px] font-semibold leading-7 text-slate-900">Siren Operation & Emergency Procedures</p>
              <Items items={operation} color={colors[0]} />
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}
