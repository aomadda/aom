import Link from 'next/link'

export const metadata = {
  title: 'Traction Power Controller | AOM Adda',
}

const heading = 'Traction Power Controller:'

const intro = 'Traction Power Controller shall be responsible for:'

const duties: [string, string][] = [
  [
    'ⅰ',
    "While taking over shift duty acquaint himself with the prevailing position of the entire section, including the working of the Remote Control equipment position of all transformers, current breaker's interrupters and isolators, sections under power block, position of tower wagons and break down vehicle etc.",
  ],
  [
    'ⅱ',
    'Maintaining continuous contact with the Traffic Section Controllers in regard to power supply affecting train movements, imposing power blocks etc.',
  ],
  [
    'ⅲ',
    'Taking prompt action for restoration of supply in the event of power supply interruptions or other failures.',
  ],
  [
    'ⅳ',
    'Imposing and removing power blocks in consultation with Traffic Section Controller.',
  ],
  [
    'ⅴ',
    'Advising promptly the concerned officials in case of accidents, OHE breakdown, failure of power supply and keeping them posted with all important developments.',
  ],
]

export default function TractionPowerControllerPage() {
  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10 text-slate-800 sm:px-6">
      <div className="mx-auto max-w-3xl">
        <Link
          href="/topics/indian-railways-operating-manual"
          className="text-sm font-semibold text-sky-700 hover:text-sky-800"
        >
          Indian Railways Operating Manual
        </Link>

        <header className="mt-4 rounded-2xl bg-linear-to-r from-sky-600 via-blue-600 to-indigo-600 px-6 py-7 shadow-md sm:px-8">
          <h1 className="text-2xl font-bold leading-snug text-white sm:text-3xl">{heading}</h1>
        </header>

        <section className="mt-6 rounded-2xl border border-slate-200 bg-white px-5 py-5 shadow-sm sm:px-6">
          <p className="text-[15px] font-semibold leading-7 text-violet-800">{intro}</p>
          <ul className="mt-4 space-y-2">
            {duties.map(([mark, text]) => (
              <li
                key={mark}
                className="flex gap-3 rounded-xl border border-violet-100 bg-violet-50/70 px-3 py-2.5"
              >
                <span className="flex h-7 min-w-7 shrink-0 items-center justify-center rounded-full bg-violet-600 px-2 text-xs font-bold text-white">
                  {mark}
                </span>
                <span className="text-[15px] leading-7">{text}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  )
}
