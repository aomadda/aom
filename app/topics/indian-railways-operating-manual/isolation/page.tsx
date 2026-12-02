import Link from 'next/link'

export const metadata = {
  title: 'Isolation | AOM Adda',
}

const heading = 'Isolation'

const intro =
  "A line is said to be isolated from the adjacent line or lines when no movement on the adjoining lines can foul it. Isolation can be achieved by any of the following methods: (a) Snag dead end, (b) sand hump, (c) trap points, (d) setting of points (e) permanently locked points, (f) Scotch Block and (g) Hay's Derail. (h) Derailing Switch."

const note =
  'Note: For the purpose of definition of Isolation (f) scotch block and (g) Hay\'s derail are not means of Isolation. Otherwise Definition of Isolation may be changed as \'isolated from the adjacent line or lines as well as any movement on same line."'

type Method = {
  mark: string
  title: string
  tone: string
  badge: string
  lead?: string
  items?: [string, string][]
}

const methods: Method[] = [
  {
    mark: 'a',
    title: 'Snag Dead End',
    tone: 'border-sky-100 bg-sky-50/70',
    badge: 'bg-sky-600',
    items: [
      ['i', 'This is an extended portion of track with an erected obstruction with buffers at the end.'],
      ['ii', 'The length is at least 180 metres.'],
      ['iii', 'This is used to isolate main line from loop line.'],
      ['iv', 'This is an efficient substitute for signal overlap.'],
    ],
  },
  {
    mark: 'b',
    title: 'Sand Hump',
    tone: 'border-amber-100 bg-amber-50/70',
    badge: 'bg-amber-600',
    lead: 'Sand hump is an extended portion of rail embedded in sand. It is total 60 m in length, with increasing gradient of 1 in 60, of which the first 30 m is laid with normal track embedded in sand and remaining 30 m is an earthen lump of uniform 4 m width.',
  },
  {
    mark: 'c',
    title: 'Trap Points',
    tone: 'border-emerald-100 bg-emerald-50/70',
    badge: 'bg-emerald-600',
    items: [
      ['i', 'This is a single rail cut.'],
      ['ii', 'This rail cut will be away from the adjacent line.'],
      ['iii', 'To provide isolation, the trap point will be open.'],
      ['iv', 'When it is open and if a vehicle moves the vehicle will derail.'],
      ['v', 'This is provided to isolate running line from non-running line and main line from loop line.'],
    ],
  },
  {
    mark: 'd',
    title: 'By Setting of Points',
    tone: 'border-indigo-100 bg-indigo-50/70',
    badge: 'bg-indigo-600',
    lead: 'At interlocked stations, isolation can also be obtained by setting of points.',
  },
  {
    mark: 'e',
    title: 'Permanently Locked Points',
    tone: 'border-violet-100 bg-violet-50/70',
    badge: 'bg-violet-600',
    lead: 'Certain points, including traps are kept permanently locked and',
    items: [
      ['i', 'The keys for these points are kept in on duty station Master custody.'],
      ['ii', 'These points have to remain set and locked in normal position.'],
      ['iii', 'These keys are handed over, when these points are required to be worked.'],
    ],
  },
  {
    mark: 'f',
    title: 'Scotch Block',
    tone: 'border-rose-100 bg-rose-50/70',
    badge: 'bg-rose-600',
    items: [
      ['i', 'A lump of log covered with iron sheets and coloured red.'],
      ['ii', 'This will be connected with a chain tied up on the earth.'],
      ['iii', 'This is a place across the rail and locked to prevent vehicles moving away.'],
      ['iv', 'If the vehicle moves the vehicle will derail.'],
      ['v', 'This is used normally to isolate running line from non-running line.'],
    ],
  },
  {
    mark: 'g',
    title: 'Hayes Derail',
    tone: 'border-teal-100 bg-teal-50/70',
    badge: 'bg-teal-600',
    lead: 'It is a device designed to limit the movement of free rolling, uncontrolled wagons/vehicles. This is accomplished by grinding the flange of a wheel up and over the railhead, dropping the wheel clear of the rail on outside of the rails. The wheels lodging in the tie cribbing and ballast halt movement of wagons /vehicles.',
  },
  {
    mark: 'h',
    title: 'Derailing Switch',
    tone: 'border-orange-100 bg-orange-50/70',
    badge: 'bg-orange-600',
    lead: 'This is an extended portion of track ending with some sand.',
    items: [
      ['i', 'The distance from the points is about 15 feet.'],
      ['ii', 'This is used to isolate main line from loop line.'],
      ['iii', 'This is an efficient substitute for signal overlap under approved special instructions.'],
      ['iv', 'The normal setting of points is for derailing switch.'],
      ['v', 'If the vehicle moves, the vehicle will derail on the sand at the end of the derailing switch.'],
      ['vi', 'Simultaneous reception is possible with CRS permission.'],
      ['vii', 'This should not be obstructed.'],
    ],
  },
]

export default function IsolationPage() {
  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10 text-slate-800 sm:px-6">
      <div className="mx-auto max-w-7xl">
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
        </section>

        <section className="mt-6 rounded-2xl border border-amber-200 bg-amber-50 px-5 py-5 shadow-sm sm:px-6">
          <p className="text-[15px] leading-7 text-amber-950">{note}</p>
        </section>

        <div className="mt-6 space-y-4">
          {methods.map((method) => (
            <section
              key={method.mark}
              className="rounded-2xl border border-slate-200 bg-white px-5 py-5 shadow-sm sm:px-6"
            >
              <h2 className="flex items-center gap-3 text-lg font-bold leading-7 text-slate-900">
                <span className="flex h-7 min-w-7 items-center justify-center rounded-full bg-slate-800 px-2 text-xs font-bold text-white">
                  {method.mark}
                </span>
                {method.title}
              </h2>
              {method.lead ? <p className="mt-3 text-[15px] leading-7">{method.lead}</p> : null}
              {method.items ? (
                <ul className="mt-3 space-y-2">
                  {method.items.map(([mark, text]) => (
                    <li
                      key={`${method.mark}-${mark}`}
                      className={`flex gap-3 rounded-xl border px-3 py-2.5 ${method.tone}`}
                    >
                      <span
                        className={`flex h-7 min-w-7 shrink-0 items-center justify-center rounded-full px-2 text-xs font-bold text-white ${method.badge}`}
                      >
                        {mark}
                      </span>
                      <span className="text-[15px] leading-7">{text}</span>
                    </li>
                  ))}
                </ul>
              ) : null}
            </section>
          ))}
        </div>
      </div>
    </div>
  )
}
