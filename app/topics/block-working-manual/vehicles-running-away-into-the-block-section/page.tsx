import Link from 'next/link'

export const metadata = {
  title: 'Vehicles Running Away Into the Block Section | AOM Adda',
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
  'bg-teal-700',
  'bg-fuchsia-700',
]

const vehiclesRunningAway = [
  'SM aware vehicles escaped in Block Section shall give vehicles running away into the block section signal (six pause four/six pause five bell beats) to the other SM.',
  'No train shall be allowed to enter Block section from either end.',
  'If any relief engine has to be sent, only after information is received that vehicle has come to a stop or after 30 minutes more than the running time of slowest speed goods train in that direction.',
  'SM on receiving signal, acknowledge and take protective measures as may be considered expedient under the circumstances to prevent accident.',
  'If station is on gradient falling towards next station, SM shall try to stop the vehicles by covering rails heavily with sand, earth or small broken stones for great distance and set points to loop line or dead end siding.',
  "If can‘t be stopped, the trailing points set to force trail through them.",
  'If no train approaching or line is not on a falling gradient, the vehicles may be allowed to run through and warn the other SM.',
  'If vehicle contains passengers, shall not be set to dead end siding unless to prevent more serious accident.',
  'On controlled section, SCOR be informed.',
  'If portion of train or BV has run away, detonators placed on track to attract attention of guard.',
  'When the obstruction has been removed, Train out of block section signal shall be sent.',
]

export default function VehiclesRunningAwayIntoTheBlockSectionPage() {
  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10 text-slate-800 sm:px-6">
      <div className="mx-auto max-w-4xl">
        <Link href="/topics/block-working-manual" className="text-sm font-semibold text-sky-700 hover:text-sky-800">
          Block Working Manual
        </Link>

        <header className="mt-4 rounded-2xl bg-linear-to-r from-sky-600 via-indigo-600 to-violet-600 px-6 py-7 shadow-md sm:px-8">
          <h1 className="text-2xl font-bold leading-snug text-white sm:text-3xl">
            VEHICLES RUNNING AWAY INTO THE BLOCK SECTION (BWM Part A-5.9, B-5.10, C-5.11/12)
          </h1>
        </header>

        <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <ol className="space-y-3">
            {vehiclesRunningAway.map((text, index) => (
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
