import BackToOfficialLanguageAct from '@/components/official-language/BackToOfficialLanguageAct'

export const metadata = {
  title: 'Targets for OL Implementation for the year 2025 - 26 | AOM Adda',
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

function Target({
  mark,
  color,
  title,
  lines,
}: {
  mark: string
  color: string
  title: string
  lines: string[]
}) {
  return (
    <div className="flex items-start gap-2">
      <Badge mark={mark} color={color} />
      <div className="min-w-0 flex-1">
        <p className="text-[15px] font-semibold leading-7 text-slate-900">{title}</p>
        <div className="mt-2 space-y-2 border-l-4 border-slate-200 pl-4">
          {lines.map((line) => (
            <p key={line} className="text-[15px] leading-7">
              {line}
            </p>
          ))}
        </div>
      </div>
    </div>
  )
}

const targets = [
  {
    mark: '1',
    color: colors[1],
    title: 'Original Correspondence in Hindi',
    lines: [
      'From A regions to: A - 100%, B - 100%, C - 70%, States/UT of A & B regions - 100%',
      'From B regions to: A - 90%, B - 90%, C - 60%, States/UT of A & B regions - 90%',
      'From C regions to: A - 60%, B - 60%, C - 60%, States/UT of A & B regions - 60%',
    ],
  },
  {
    mark: '2',
    color: colors[2],
    title: 'Reply in Hindi, letters received in Hindi',
    lines: ['From A regions to: 100%', 'From B regions to: 100%', 'From C regions to: 100%'],
  },
  {
    mark: '3',
    color: colors[3],
    title: 'Notings in Hindi',
    lines: ['From A regions to: 80%', 'From B regions to: 55%', 'From C regions to: 35%'],
  },
  {
    mark: '4',
    color: colors[4],
    title: 'Training of Hindi Language & Preparation of bilingual training material.',
    lines: ['From A regions to: 100%', 'From B regions to: 100%', 'From C regions to: 100%'],
  },
  {
    mark: '5',
    color: colors[5],
    title: 'Training Prog. through Hindi medium.',
    lines: ['From A regions to: 75%', 'From B regions to: 65%', 'From C regions to: 35%'],
  },
  {
    mark: '6',
    color: colors[6],
    title: 'Codes, manuals, rules, forms, all procedures etc. in Hindi.',
    lines: ['From A regions to: 100%', 'From B regions to: 100%', 'From C regions to: 100%'],
  },
  {
    mark: '7',
    color: colors[7],
    title: 'Purchase of electronic gazettes',
    lines: ['From A regions to: 100%', 'From B regions to: 100%', 'From C regions to: 100%'],
  },
  {
    mark: '8',
    color: colors[8],
    title: 'Dictation in Hindi',
    lines: ['From A regions to: 70%', 'From B regions to: 60%', 'From C regions to: 35%'],
  },
  {
    mark: '9',
    color: colors[0],
    title: 'Websites',
    lines: ['From A regions to: 100%', 'From B regions to: 100%', 'From C regions to: 100%'],
  },
  {
    mark: '10',
    color: colors[1],
    title: 'Citizen Charters, public notice info. boards in bilingual form.',
    lines: ['From A regions to: 100%', 'From B regions to: 100%', 'From C regions to: 100%'],
  },
]

export default function OfficialLanguageImplementationTargetsForTheYearPage() {
  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10 text-slate-800 sm:px-6">
      <div className="mx-auto max-w-4xl">
        <header className="rounded-2xl bg-linear-to-r from-sky-600 via-indigo-600 to-violet-600 px-6 py-7 shadow-md sm:px-8">
          <h1 className="text-2xl font-bold leading-snug text-white sm:text-3xl">
            Targets for OL Implementation for the year 2025 - 26
          </h1>
        </header>

        <section className="mt-6 space-y-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          {targets.map((target) => (
            <Target key={target.mark} {...target} />
          ))}
        </section>
        <BackToOfficialLanguageAct />
      </div>
    </div>
  )
}
