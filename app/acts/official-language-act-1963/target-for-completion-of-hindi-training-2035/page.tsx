import BackToOfficialLanguageAct from '@/components/official-language/BackToOfficialLanguageAct'

export const metadata = {
  title: 'Target for completion of Hindi Training 2035 | AOM Adda',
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

const courses = [
  {
    mark: '1',
    color: colors[1],
    title: 'Prabodh',
    lines: [
      'Kannada, Tamil, Malayalam, Telugu, Mizo, Manipuri or English',
      'Normal Duration: January to May (05 Months) & July to November (05 Months)',
      'Intensive (Short term Courses): 25 Full days',
      'Correspondence: 01 Year',
    ],
  },
  {
    mark: '2',
    color: colors[2],
    title: 'Praveen',
    lines: [
      'Marathi, Gujarati, Bangla, Assamese, Oriya, Nepali, Sindhi, Dogri, Bodo, Maithili, Santhali',
      'Intensive (Short term Courses): 20 Full days',
      'Correspondence: 01 Year',
    ],
  },
  {
    mark: '3',
    color: colors[3],
    title: 'Pragya',
    lines: [
      'Urdu, Punjabi, Pusto, Kashmiri',
      'Intensive (Short term Courses): 15 Full days',
      'Correspondence: 01 Year',
    ],
  },
  {
    mark: '4',
    color: colors[4],
    title: 'Parangat (Refresher Like)',
    lines: ['(Focuses of Practice)', 'Intensive (Short term Courses): 20 Full days'],
  },
  {
    mark: '5',
    color: colors[5],
    title: 'Hindi Stenography',
    lines: [
      'Normal Duration: 12 Months (Feb to Jan), Daily 01 Hour',
      'Intensive (Short term Courses): 80 Full days',
    ],
  },
  {
    mark: '6',
    color: colors[6],
    title: 'Hindi Typing',
    lines: [
      'Normal Duration: Feb to July (06 Months, daily 01 Hour)',
      'Intensive (Short term Courses): 40 Full days',
      'Correspondence: 06 Months',
    ],
  },
]

export default function TargetForCompletionOfHindiTraining2035Page() {
  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10 text-slate-800 sm:px-6">
      <div className="mx-auto max-w-4xl">
        <header className="rounded-2xl bg-linear-to-r from-sky-600 via-indigo-600 to-violet-600 px-6 py-7 shadow-md sm:px-8">
          <h1 className="text-2xl font-bold leading-snug text-white sm:text-3xl">
            Target for completion of Hindi Training 2035
          </h1>
        </header>

        <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <ol className="space-y-5">
            {courses.map((item) => (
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
