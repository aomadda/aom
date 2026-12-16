import BackToOfficialLanguageAct from '@/components/official-language/BackToOfficialLanguageAct'

export const metadata = {
  title: 'Official Language Hindi Learning Softwares | AOM Adda',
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

const softwares = [
  {
    mark: '1',
    color: colors[1],
    title: 'Self Hindi Learning',
    detail: 'Software: LILA (Learn Indian Languages through Artificial intelligence) Prabodh, Praveen & Pragya',
  },
  {
    mark: '2',
    color: colors[2],
    title: 'Kanthasth (Anuvaad Sarathi)',
    detail: 'Used for: Translation Memory (Hindi to English or Vice Versa)',
  },
  {
    mark: '3',
    color: colors[3],
    title: 'Mantra',
    detail: 'Used for: English to Hindi translation.',
  },
  {
    mark: '4',
    color: colors[4],
    title: 'Shrutlekhan (Voice Typing)',
    detail: 'Used for: Hindi Speech to Hindi typing.',
  },
  {
    mark: '5',
    color: colors[5],
    title: 'Pravachak',
    detail: 'Used for: Hindi texts to Hindi Speech.',
  },
  {
    mark: '6',
    color: colors[6],
    title: 'Hindi Shabd Sindhu',
    detail: 'Used for: Web based Dictionary',
  },
]

export default function OfficialLanguageHindiLearningSoftwaresPage() {
  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10 text-slate-800 sm:px-6">
      <div className="mx-auto max-w-4xl">
        <header className="rounded-2xl bg-linear-to-r from-sky-600 via-indigo-600 to-violet-600 px-6 py-7 shadow-md sm:px-8">
          <h1 className="text-2xl font-bold leading-snug text-white sm:text-3xl">
            Official Language Hindi Learning Softwares
          </h1>
        </header>

        <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <h2 className="text-[15px] font-semibold leading-7 text-sky-800">Hindi learning/training Softwares</h2>
          <ol className="mt-4 space-y-5">
            {softwares.map((item) => (
              <li key={item.mark} className="flex items-start gap-2">
                <Badge mark={item.mark} color={item.color} />
                <div className="min-w-0 flex-1">
                  <p className="text-[15px] font-semibold leading-7 text-slate-900">{item.title}</p>
                  <p className="mt-1 border-l-4 border-slate-200 pl-4 text-[15px] leading-7">{item.detail}</p>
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
