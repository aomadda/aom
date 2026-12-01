import Link from 'next/link'

export const metadata = {
  title: 'Power Controller/Traction Loco Controller | AOM Adda',
}

const heading = 'Power Controller/Traction Loco Controller:'

const duties: [string, string][] = [
  [
    'ⅰ',
    'Planning and directing engine movements so as to ensure efficient engine utilization and maintaining the prescribed charts, and regular statistics.',
  ],
  [
    'ⅱ',
    'Co-ordination with sheds and Dy. Chief Controllers (movement) for sending overdue engines and obtaining time of engines coming out of shed.',
  ],
  [
    'ⅲ',
    'Making timely arrangement for the relief of crew whose duty hours are likely to be exceeded enroute',
  ],
  [
    'ⅳ',
    'Taking timely action to balance crew so as to prevent cancellation or putting back of trains on account of shortage of crew.',
  ],
  [
    'ⅴ',
    'Arranging relief in case of accidents as per chapter IV to VIII of Accident Manual.',
  ],
  ['ⅵ', 'Maintaining charts indicating engine position/utilisation.'],
  [
    'ⅶ',
    'Rendering advice and assistance to locomotive running staff regarding trouble shooting.',
  ],
  [
    'ⅷ',
    'Carrying out any other duties allotted to him by the Sr.DME/DME or Sr.DEE/DEE from time to time.',
  ],
  [
    'ⅸ',
    'Monitoring day-to-day stock position of diesel fuel at RDIs and watching movement of diesel fuel tank wagons (for power controllers only)',
  ],
]

export default function TractionLocoControllerPage() {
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
          <ul className="space-y-2">
            {duties.map(([mark, text]) => (
              <li
                key={mark}
                className="flex gap-3 rounded-xl border border-amber-100 bg-amber-50/70 px-3 py-2.5"
              >
                <span className="flex h-7 min-w-7 shrink-0 items-center justify-center rounded-full bg-amber-600 px-2 text-xs font-bold text-white">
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
