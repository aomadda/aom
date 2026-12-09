import Link from 'next/link'

export const metadata = {
  title: 'PLCT Working (BWM Annexure) | AOM Adda',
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

const points = [
  'When block instrument failed/suspended, line clear shall be obtained by alternative means of communications.',
  'Both SMs shall exchange messages in the proforma and record in the TSR in red ink.',
  'Ensure that the entries in the TSR are complete and block section is clear.',
  'The line clear enquiry message for despatch (T/A 1425 outward), LCM received (T/B 1425 inward) shall be written by both SMs with initials.',
  'No abbreviation or curtailment of words or train descriptions shall be used.',
  'The SM stamp should be affixed on PLCT.',
  'All entries shall be made in red ink in TSR.',
  'When block working is resumed, make entry in red ink in TSR showing time and date of resumption, advise each other under exchange of PNs.',
]

export default function PLCTWorkingPage() {
  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10 text-slate-800 sm:px-6">
      <div className="mx-auto max-w-4xl">
        <Link href="/topics/block-working-manual" className="text-sm font-semibold text-sky-700 hover:text-sky-800">
          Block Working Manual
        </Link>

        <header className="mt-4 rounded-2xl bg-linear-to-r from-sky-600 via-indigo-600 to-violet-600 px-6 py-7 shadow-md sm:px-8">
          <h1 className="text-2xl font-bold leading-snug text-white sm:text-3xl">PLCT Working (BWM Annexure)</h1>
        </header>

        <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <ol className="space-y-3">
            {points.map((text, index) => (
              <li key={text} className="flex items-start gap-2">
                <span
                  className={`mt-0.5 inline-flex h-7 min-w-7 shrink-0 items-center justify-center rounded-full px-2 text-xs font-bold whitespace-nowrap text-white ${colors[index % colors.length]}`}
                >
                  {index + 1}
                </span>
                <p className="text-[15px] leading-7">{text}</p>
              </li>
            ))}
          </ol>
        </section>
      </div>
    </div>
  )
}
