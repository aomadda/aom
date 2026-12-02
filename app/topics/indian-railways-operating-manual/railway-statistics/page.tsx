import Link from 'next/link'

export const metadata = {
  title: 'Railway Statistics | AOM Adda',
}

const heading = 'Railway Statistics'

const intro = 'Essential for planning prioritizing and exceeding activities connected with operation.'

const factorsLead = 'The railway statistics are based on four factors -'

const factors: [string, string][] = [
  ['1', 'Quantity'],
  ['2', 'Distance'],
  ['3', 'Duration and'],
  ['4', 'service.'],
]

const relate = 'In Railway environment these relate to –'

const primary: [string, string][] = [
  ['a', 'Quantity - Expressed as tonnes and number of passenger carried and earnings derived.'],
  ['b', 'Distance - Expressed in kilometres.'],
  ['c', 'Duration- Expressed in minutes, hours & days'],
  ['d', 'Service performed - Expressed in terms of trains, vehicles, wagons Engines.'],
]

const fundamentalLead =
  "Relationship between primary units, expressed in composite terms is called 'Fundamental units'. The fundamental units express two primary ideas in their relationship to one another viz."

const fundamentalUnits = [
  'Tonne-kms,',
  'Passenger kilometres,',
  'Train-kilometres,',
  'Wagon-kilometres,',
  'Engine hours,',
  'Wagon days etc.',
]

const derivedLead =
  "Expresses the relationship that exists between two sets of primary or fundamental units and the results thus arrived is termed 'Derived Units'. The process by which this relationship is ascertained is as illustrated in the following examples."

const derived: [string, string][] = [
  ['a', 'Passenger earning (Primary): Passenger carried (Primary = Earning per passenger'],
  ['b', 'Passenger earning (Primary): Passenger kilometres (fundamental) = Earning per passenger kilometre.'],
  [
    'c',
    'Passenger kilometer (fundamental): Number of passenger (Primary) = Average distance travelled by a passenger also called lead of passenger traffic.',
  ],
  ['d', 'Wagon kilometres (fundamental): Wagon days (fundamental) = Wagon kilometres per wagon day.'],
]

const closing =
  "These 'Derived Units' highlight special features of transportation output and are useful in evolving suitable management strategies"

export default function RailwayStatisticsPage() {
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
          <p className="mt-3 text-[15px] font-semibold leading-7 text-sky-800">{factorsLead}</p>
          <ul className="mt-4 space-y-2">
            {factors.map(([mark, text]) => (
              <li
                key={mark}
                className="flex gap-3 rounded-xl border border-sky-100 bg-sky-50/70 px-3 py-2.5"
              >
                <span className="flex h-7 min-w-7 shrink-0 items-center justify-center rounded-full bg-sky-600 px-2 text-xs font-bold text-white">
                  {mark}
                </span>
                <span className="text-[15px] leading-7">{text}</span>
              </li>
            ))}
          </ul>
        </section>

        <p className="mt-6 text-[15px] font-semibold leading-7 text-indigo-800">{relate}</p>

        <section className="mt-4 rounded-2xl border border-slate-200 bg-white px-5 py-5 shadow-sm sm:px-6">
          <h2 className="flex items-center gap-3 text-lg font-bold leading-7 text-emerald-800">
            <span className="flex h-7 min-w-7 items-center justify-center rounded-full bg-emerald-600 px-2 text-xs font-bold text-white">
              1
            </span>
            Primary Units:
          </h2>
          <ul className="mt-4 space-y-2">
            {primary.map(([mark, text]) => (
              <li
                key={mark}
                className="flex gap-3 rounded-xl border border-emerald-100 bg-emerald-50/70 px-3 py-2.5"
              >
                <span className="flex h-7 min-w-7 shrink-0 items-center justify-center rounded-full bg-emerald-600 px-2 text-xs font-bold text-white">
                  {mark}
                </span>
                <span className="text-[15px] leading-7">{text}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-6 rounded-2xl border border-slate-200 bg-white px-5 py-5 shadow-sm sm:px-6">
          <h2 className="flex items-center gap-3 text-lg font-bold leading-7 text-amber-800">
            <span className="flex h-7 min-w-7 items-center justify-center rounded-full bg-amber-600 px-2 text-xs font-bold text-white">
              2
            </span>
            Fundamental Units:
          </h2>
          <p className="mt-3 text-[15px] leading-7">{fundamentalLead}</p>
          <ul className="mt-4 space-y-2">
            {fundamentalUnits.map((item) => (
              <li
                key={item}
                className="flex gap-3 rounded-xl border border-amber-100 bg-amber-50/70 px-3 py-2.5"
              >
                <span className="mt-2.5 h-2.5 w-2.5 shrink-0 rounded-full bg-amber-600" />
                <span className="text-[15px] leading-7">{item}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-6 rounded-2xl border border-slate-200 bg-white px-5 py-5 shadow-sm sm:px-6">
          <h2 className="flex items-center gap-3 text-lg font-bold leading-7 text-violet-800">
            <span className="flex h-7 min-w-7 items-center justify-center rounded-full bg-violet-600 px-2 text-xs font-bold text-white">
              3
            </span>
            Derived Units:
          </h2>
          <p className="mt-3 text-[15px] leading-7">{derivedLead}</p>
          <ul className="mt-4 space-y-2">
            {derived.map(([mark, text]) => (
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
          <p className="mt-4 text-[15px] leading-7">{closing}</p>
        </section>

        <section className="mt-6 rounded-2xl border border-slate-200 bg-white px-5 py-5 shadow-sm sm:px-6">
          <h2 className="text-lg font-bold leading-7 text-rose-800">Classification of Railway Statistics</h2>
          <p className="mt-3 text-[15px] leading-7">
            The principal heads under which the railway statistics are generally grouped are indicated below:
          </p>
        </section>

        <section className="mt-6 rounded-2xl border border-slate-200 bg-white px-5 py-5 shadow-sm sm:px-6">
          <h2 className="text-lg font-bold leading-7 text-sky-800">Economic and financial statistics:</h2>
          <p className="mt-3 text-[15px] leading-7">
            Under this head are to be included detailed statistics relating to the advance statement of gross earning
            and traffic handled i.e.the number of passenger booked and tonnage lifted and wagons loaded for current
            information and the statistics of revenue and expenditure as booked in monthly and yearly accounts.
          </p>
        </section>

        <section className="mt-6 rounded-2xl border border-slate-200 bg-white px-5 py-5 shadow-sm sm:px-6">
          <h2 className="text-lg font-bold leading-7 text-emerald-800">Operating statistics:</h2>
          <p className="mt-3 flex flex-wrap items-center gap-x-1.5 gap-y-2 text-[15px] leading-7">
            <span>Operating statistics are broadly be divided into</span>
            <span className="inline-flex h-6 min-w-6 items-center justify-center rounded-full bg-emerald-600 px-1.5 text-[10px] font-bold text-white">
              i
            </span>
            <span>Traffic</span>
            <span className="inline-flex h-6 min-w-6 items-center justify-center rounded-full bg-emerald-600 px-1.5 text-[10px] font-bold text-white">
              ii
            </span>
            <span>Power.</span>
            <span className="inline-flex h-6 min-w-6 items-center justify-center rounded-full bg-emerald-600 px-1.5 text-[10px] font-bold text-white">
              iii
            </span>
            <span>Rolling Stock</span>
          </p>
          <ul className="mt-4 space-y-2">
            {(
              [
                [
                  'ii',
                  'The traffic statistics include statistics of wagons loaded, wagon mobility, wagon usage, train loads, train mobility, productive and unproductive services, wagon detention, marshalling yard, terminal goods station and punctuality',
                ],
                [
                  'iii',
                  'The power statistics include engine usage, fuel and energy consumption, and engine failure statistics etc.',
                ],
                ['iv', 'Rolling stock holding & availability, repairs& maintenance % age'],
              ] as [string, string][]
            ).map(([mark, text]) => (
              <li
                key={mark}
                className="flex gap-3 rounded-xl border border-emerald-100 bg-emerald-50/70 px-3 py-2.5"
              >
                <span className="flex h-7 min-w-7 shrink-0 items-center justify-center rounded-full bg-emerald-600 px-2 text-xs font-bold text-white">
                  {mark}
                </span>
                <span className="text-[15px] leading-7">{text}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-6 rounded-2xl border border-slate-200 bg-white px-5 py-5 shadow-sm sm:px-6">
          <h2 className="text-lg font-bold leading-7 text-amber-800">Commercial Statistics:</h2>
          <p className="mt-3 text-[15px] leading-7">
            Coaching and freight revenue and volumes and earnings by class of passengers, for different commodities,
            claims paid for compensation of goods and parcels lost or damaged Rolling stock and workshop repair
            statistics:
          </p>
        </section>

        <section className="mt-6 rounded-2xl border border-slate-200 bg-white px-5 py-5 shadow-sm sm:px-6">
          <h2 className="text-lg font-bold leading-7 text-indigo-800">
            Rolling stock and workshop repair statistics:
          </h2>
          <p className="mt-3 text-[15px] leading-7">
            Under this head are grouped statistics dealing with POH of coaches, wagons, locomotives and other
            information relating to workshop activity.
          </p>
        </section>

        <section className="mt-6 rounded-2xl border border-slate-200 bg-white px-5 py-5 shadow-sm sm:px-6">
          <h2 className="text-lg font-bold leading-7 text-violet-800">Administrative statistics:</h2>
          <p className="mt-3 text-[15px] leading-7">
            These statistics relating the staff matters, numbers, by categories and classes of staff.
          </p>
        </section>

        <section className="mt-6 rounded-2xl border border-slate-200 bg-white px-5 py-5 shadow-sm sm:px-6">
          <h2 className="text-lg font-bold leading-7 text-rose-800">Other statistics</h2>
          <ul className="mt-4 space-y-2">
            {[
              'Number of stations by Class, halt stations',
              'Standard of interlocking,',
              'Medical statistics relate to sickness of staff etc',
              'Engineering statistics give details of track and bridges requiring attention – ultra sonic tests done or overdue, track renewals, distress bridges etc.',
            ].map((item) => (
              <li
                key={item}
                className="flex gap-3 rounded-xl border border-rose-100 bg-rose-50/70 px-3 py-2.5"
              >
                <span className="mt-2.5 h-2.5 w-2.5 shrink-0 rounded-full bg-rose-600" />
                <span className="text-[15px] leading-7">{item}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  )
}
