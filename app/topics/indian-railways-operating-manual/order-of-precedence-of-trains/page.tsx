import Link from 'next/link'

export const metadata = {
  title: 'General Order of Precedence of Trains | AOM Adda',
}

const heading = 'General Order of Precedence of Trains'

const intro =
  'Unless specific orders to the contrary are issued by the COM or by those acting on his behalf, the following general orders of precedence shall be observed by control and stations.'

const orders: [string, string][] = [
  ['1', 'ARME, ART proceeding to the site of accident.'],
  ['2', "President's and VVIP's specials (Unless otherwise specified in the Time Table)."],
  ['3', 'Suburban train in peak rush direction.'],
  ['4', 'Super fast trains like Shatabdi, Rajdhani etc.'],
  ['5', 'Mail / Express trains.'],
  ['6', 'Military personnel special, if instructed by emergency control/DOM.'],
  ['7', 'Fast Passenger train'],
  ['8', 'Special engaged by the public. (Precedence order may be revised)'],
  ['9', 'Passenger trains.'],
  ['10', 'Mixed trains.'],
  ['11', 'Military stores special.'],
  ['12', 'Express or special goods train.'],
  ['13', 'Through goods train.'],
  ['14', 'Accident relief train returning from the site of accident (unless otherwise ordered).'],
  ['15', 'Shunting and van goods train.'],
  ['16', 'Departmental trains.'],
]

const note =
  'Note: - The following general principles are mentioned for the guidance of Controllers but it must be distinctly understood that nothing in these instructions modifies the safety precautions laid down in the rules (General and Subsidiary Rules, Station Working Rules etc.).'

const principles: [string, string][] = [
  [
    'i',
    'A Passenger train nearing the end of its run should not normally be detained in preference to a train which has a longer run before it, as the latter train is more likely to make up time and reach its destination punctually than the former.',
  ],
  [
    'ii',
    'A train running to time should not be detained more than 30 minutes to effect crossing on single line. (This should be decided by the Division based on actual condition.)',
  ],
  [
    'iii',
    'A train running late due to defective engine, or defect in rolling stock or any other cause which is likely to continue to operate against it and prevent it from making up time, should generally give way to a train running properly.',
  ],
]

export default function OrderOfPrecedenceOfTrainsPage() {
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
          <p className="text-[15px] leading-7">{intro}</p>
          <ul className="mt-4 space-y-2">
            {orders.map(([mark, text]) => (
              <li
                key={mark}
                className="flex gap-3 rounded-xl border border-rose-100 bg-rose-50/70 px-3 py-2.5"
              >
                <span className="flex h-7 min-w-7 shrink-0 items-center justify-center rounded-full bg-rose-600 px-2 text-xs font-bold text-white">
                  {mark}
                </span>
                <span className="text-[15px] leading-7">{text}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-6 rounded-2xl border border-amber-200 bg-amber-50 px-5 py-5 shadow-sm sm:px-6">
          <p className="text-[15px] leading-7 text-amber-950">{note}</p>
          <ul className="mt-4 space-y-2">
            {principles.map(([mark, text]) => (
              <li
                key={mark}
                className="flex gap-3 rounded-xl border border-indigo-100 bg-white px-3 py-2.5"
              >
                <span className="flex h-7 min-w-7 shrink-0 items-center justify-center rounded-full bg-indigo-600 px-2 text-xs font-bold text-white">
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
