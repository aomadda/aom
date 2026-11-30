import Link from 'next/link'

export const metadata = {
  title: 'Engine Utilisation | AOM Adda',
}

const heading = 'Engine Utilisation'

const measures: [string, string][] = [
  ['a', 'Running of the Goods Trains on proper path: For this, the Master Charts have to be properly framed and consolidated.'],
  ['b', 'Proper co-ordination between Control and Line Staff.'],
  ['c', 'Reduction in Terminal detention of Locos by proper monitoring co-ordination and working of Yard Staff, C&W Staff etc.'],
  ['d', 'Judicious ordering of Trains and Right time starts of Goods Trains.'],
  ['e', 'Proper controlling, judicious crossings and preferences.'],
  ['f', 'Loop Lines on critical block sections should not be generally blocked.'],
  ['g', 'Stabling and picking up of load should be judicious and properly planned.'],
  ['h', 'Loco pilot should run at maximum permissible speed subject to restrictions.'],
  ['i', 'Light Engines can be coupled or attached to trains in order to save path and energy.'],
  ['j', 'Light Engines (Single or Couple) should run at maximum permissible speed, for which they are fit, subject to speed restrictions'],
  ['k', 'Signals must be taken off promptly at Stations. Distant/Warner Signals must always be taken off promptly.'],
  ['l', 'Tangible authority to proceed should be handed over at the appointed place instead of getting the train slowed down in front of the Station for handing over the Authority from the Platform.'],
  ['m', 'Trains should be run through Main Line (as far as possible) since looping results in extra time on run.'],
  ['n', 'Locomotives should be in good working order and staff should be well versed in Loco operations and trouble shooting.'],
  ['o', 'Hauling capacity of the Locomotives should be properly utilised.'],
  ['p', 'Engineering speed restrictions should be regularly reviewed and reduced by maximising the output of the Engineering staff and machines. Due care and foresight in offering blocks for track maintenance should be exercised.'],
  ['q', 'Regular foot plating by officers and staff involved in operations, motivates train crew and alerts the line staff.'],
  ['r', 'Effective control over traffic yards to reduce other engine hours, detention to locos at important loading/unloading points and industrial sidings.'],
  ['s', 'The factors adversely affecting the Locomotive utilisation, speed of goods train, terminal detention etc. should be got analysed by suitable multi departmental teams and remedial measures taken.'],
  ['t', 'Incentive schemes for motivation of staff connected with Goods Operation, so as to improve Engine utilisation Special watch on Loco pilots loosing time on run and not running on maximum permissible speed.'],
]

export default function EngineUtilisationPage() {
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
          <p className="text-[15px] leading-7">
            Engines being costly resources their utilization have to be carefully monitored. Some of the
            measures for improving Engine Utilizations are as under:
          </p>
          <ul className="mt-4 space-y-2">
            {measures.map(([mark, text]) => (
              <li
                key={mark}
                className="flex gap-3 rounded-xl border border-orange-100 bg-orange-50/70 px-3 py-2.5"
              >
                <span className="flex h-7 min-w-7 shrink-0 items-center justify-center rounded-full bg-orange-600 text-xs font-bold text-white">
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
