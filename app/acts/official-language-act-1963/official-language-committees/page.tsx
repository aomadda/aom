import BackToOfficialLanguageAct from '@/components/official-language/BackToOfficialLanguageAct'

export const metadata = {
  title: 'Official Language Committees | AOM Adda',
}

const colors = [
  'bg-rose-600',
  'bg-sky-600',
  'bg-emerald-600',
  'bg-amber-600',
  'bg-violet-600',
  'bg-cyan-700',
  'bg-orange-600',
  'bg-teal-700',
  'bg-fuchsia-700',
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

const committees = [
  {
    mark: '1',
    color: colors[1],
    title: 'Central Hindi Committee (Kendriya Hindi Samiti)',
    lines: ['Chairman: Prime Minister', 'Dy. Chairman: Home Minister', 'Periodicity: Twice a year'],
  },
  {
    mark: '2',
    color: colors[2],
    title: 'Parliamentary Official Language Committee',
    lines: ['Chairman: Home Minister', 'Periodicity: No fixed schedule'],
    points: [
      'Total 30 Members (20 - Lok Sabha & 10 - Rajya Sabha)',
      '3 Sub committees of 10 – 10 member each is constituted further.',
      '2nd Sub Committee will inspect Rajbhasha matters of Railways.',
    ],
  },
  {
    mark: '3',
    color: colors[3],
    title: 'Hindi Advisory Committee (Rail Hindi Salahkar Samiti)',
    lines: ['Chairman: Minister Concerned (Rail Minister)', 'Periodicity: Twice a year'],
  },
  {
    mark: '4',
    color: colors[4],
    title: 'Central Official Language Implementation Committee (ZOLIC)',
    lines: ['Chairman: Secy./OL Deptt.', 'Periodicity: Every Quarter'],
  },
  {
    mark: '5',
    color: colors[5],
    title: 'Railway Board Official Language Implementation Committee (ZOLIC)',
    lines: ['Chairman: CRB & CEO', 'Periodicity: Every Quarter'],
  },
  {
    mark: '6',
    color: colors[6],
    title: 'Zonal Official Language Implementation Committee (ZOLIC)',
    lines: ['Chairman: General Manager (GM)', 'Periodicity: Every Quarter'],
  },
  {
    mark: '7',
    color: colors[7],
    title: 'Divisional Official Language Implementation Committee (DOLIC)',
    lines: ['Chairman: Divisional Railway Manager (DRM)', 'Periodicity: Every Quarter'],
  },
  {
    mark: '8',
    color: colors[8],
    title: 'Workshop Official Language Implementation Committee (WOLIC)',
    lines: ['Chairman: Chief Workshop Manager (CWM)', 'Periodicity: Every Quarter'],
  },
  {
    mark: '9',
    color: colors[0],
    title: 'Station Official Language Implementation Committee (SOLIC)',
    lines: ['Chairman: Station Manager', 'Periodicity: Every Quarter'],
  },
  {
    mark: '10',
    color: colors[1],
    title: 'Town Official Language Implementation Committee (TOLIC)',
    lines: ['Chairman: Senior Most Officer of the Central Govt Offices', 'Periodicity: Twice a year'],
  },
]

export default function OfficialLanguageCommitteesPage() {
  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10 text-slate-800 sm:px-6">
      <div className="mx-auto max-w-4xl">
        <header className="rounded-2xl bg-linear-to-r from-sky-600 via-indigo-600 to-violet-600 px-6 py-7 shadow-md sm:px-8">
          <h1 className="text-2xl font-bold leading-snug text-white sm:text-3xl">Official Language Committees</h1>
        </header>

        <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <ol className="space-y-6">
            {committees.map((item) => (
              <li key={item.mark} className="flex items-start gap-2">
                <Badge mark={item.mark} color={item.color} />
                <div className="min-w-0 flex-1">
                  <p className="text-[15px] font-semibold leading-7 text-slate-900">{item.title}</p>
                  <div className="mt-2 space-y-1 border-l-4 border-slate-200 pl-4">
                    {item.lines.map((line) => (
                      <p key={line} className="text-[15px] leading-7">
                        {line}
                      </p>
                    ))}
                    {'points' in item && item.points ? (
                      <ol className="mt-3 space-y-3">
                        {item.points.map((point, index) => (
                          <li key={point} className="flex items-start gap-2">
                            <Badge mark={String(index + 1)} color={colors[(index + 2) % colors.length]} />
                            <p className="text-[15px] leading-7">{point}</p>
                          </li>
                        ))}
                      </ol>
                    ) : null}
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </section>
        <BackToOfficialLanguageAct />
      </div>
    </div>
  )
}
