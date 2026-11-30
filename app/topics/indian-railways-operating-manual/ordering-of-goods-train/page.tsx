import Link from 'next/link'

export const metadata = {
  title: 'Ordering of Goods Train | AOM Adda',
}

const heading = 'Ordering of Goods Train'

const points: [string, string][] = [
  [
    'a',
    'Each freight Train is required to be ordered to run under a unique number /name or Train ID for monitoring its movement through intermediate divisions, zones etc as also to facilitate all processes at control offices, yards, C&W depots station and Crew/Guard booking Lobby Power Controller/Traction Loco Controller.',
  ],
  [
    'b',
    'The message from Divisional Control that a train is scheduled to leave from a Station or Yard at a certain time. is known as the Train Notice. The message is, in turn further conveyed to all concerned. The availability of suitable (i) Load (ii) Locomotive (iii) Crew/Guard and (iv) Path has to be kept in view for ordering of goods trains.',
  ],
  [
    'c',
    'Co-ordination between the Traffic Controller/and the Power Controller (the shed, if fresh power is required) ; the Yard/Station, C&W staff and the Crew/Guard booking lobby is thus required.',
  ],
  [
    'd',
    'Regular conference with yards, terminals, and the adjoining Division is held by the Control and for exchange of information regarding forecast of trains in yards; completion of loading/unloading at sidings etc. and interchange with adjoining Divisions. This monitoring should be enforced through FOIS so that time of staff spent on phone is reduced and more productive work is done by better planning.',
  ],
  [
    'e',
    'Constant monitoring for expediting loading/unloading at major sidings/goods sheds is also done by Control and the Station Staff for ensuring the availability of load.',
  ],
]

export default function OrderingOfGoodsTrainPage() {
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

        <ol className="mt-6 space-y-3">
          {points.map(([letter, text]) => (
            <li
              key={letter}
              className="flex gap-4 rounded-2xl border border-slate-200 bg-white px-5 py-4 shadow-sm"
            >
              <span className="flex h-8 min-w-8 shrink-0 items-center justify-center rounded-full bg-indigo-600 px-2 text-sm font-bold text-white">
                {letter}
              </span>
              <p className="text-[15px] leading-7">{text}</p>
            </li>
          ))}
        </ol>
      </div>
    </div>
  )
}
