import Link from 'next/link'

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

type Item = { mark: string; text: string }

function Badge({ mark, color }: { mark: string; color: string }) {
  return (
    <span
      className={`mt-0.5 inline-flex h-7 min-w-7 shrink-0 items-center justify-center rounded-full px-2 text-xs font-bold whitespace-nowrap text-white ${color}`}
    >
      {mark}
    </span>
  )
}

function Items({ items, color }: { items: Item[]; color: string }) {
  return (
    <ol className="mt-3 space-y-3">
      {items.map((item) => (
        <li key={`${item.mark}-${item.text}`} className="flex items-start gap-2">
          <Badge mark={item.mark} color={color} />
          <p className="text-[15px] leading-7">{item.text}</p>
        </li>
      ))}
    </ol>
  )
}

const objectiveItems: Item[] = [
  {
    mark: '1',
    text: 'Optimum and effective utilization of crew by maintaining inventory of all crews at home stations and at out stations.',
  },
  {
    mark: '2',
    text: 'Effective scheduling and assignment of train crew by receiving information of train call and depending upon the type of traction and sections to be covered, assign the most suitable crew.',
  },
  {
    mark: '3',
    text: 'Manpower planning for ensuring availability of appropriate crew by monitoring road learning and training of crew to operate the locomotive of different traction and gauges.',
  },
  {
    mark: '4',
    text: 'Schedule periodic rests of the crew based on total duty hours completed from the beginning of the fortnight.',
  },
  {
    mark: '5',
    text: 'Serve as a tool for giving calls to crew in a most effective manner.',
  },
  {
    mark: '6',
    text: 'Monitoring of training of staff due for promotion and refresher courses and also the staff whose competency certificate is due for renewal.',
  },
  {
    mark: '7',
    text: 'Monitoring of the crew productivity by calculating total hours of duty worked, total kilometers earned by each staff',
  },
  {
    mark: '8',
    text: 'Monitor 10 Hrs duty and HOER rules by providing prior information of the crew and past trend analysis of the sections.',
  },
  {
    mark: '9',
    text: 'To server as a tool for controlling payment of the over time and kilometer allowance.',
  },
  {
    mark: '10',
    text: 'Act as a tool for making the crew lobbies more or less paperless.',
  },
]

const coverageRows = [
  ['Loco Pilot -', '109702 +'],
  ['Train Mangers -', '35274+'],
  ['Active CMS Lobby-', '742+'],
  ['Call Serve per Day -', '84822+'],
]

const CMS = () => {
  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10 text-slate-800 sm:px-6">
      <div className="mx-auto max-w-4xl">
        <Link
          href="/topics/information-technology-apps"
          className="text-sm font-semibold text-sky-700 hover:text-sky-800"
        >
          Information technology apps
        </Link>

        <header className="mt-4 rounded-2xl bg-linear-to-r from-sky-600 via-indigo-600 to-violet-600 px-6 py-7 shadow-md sm:px-8">
          <h1 className="text-2xl font-bold leading-snug text-white sm:text-3xl">Crew Management System (CMS)</h1>
        </header>

        <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <p className="text-[15px] leading-7">
            {`Crew management system is aimed at providing information regarding the crew at all times. It assist user in providing information regarding the presence of crew at home station or out station, maintain their status-wise records and assign crew to the trains. It shall also maintain information regarding the periodic and other rests, Road Learning, Traction Knowledge, Training Scheduling, PME, DAR actions etc.`}
          </p>
        </section>

        <section className="mt-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <p className="text-[15px] font-semibold leading-7 text-sky-800">
            {`The software Crew management system is being developed with the following objective: -`}
          </p>
          <Items items={objectiveItems} color={colors[6]} />
        </section>

        <section className="mt-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <h2 className="text-[15px] font-semibold leading-7 text-emerald-800">Objective</h2>
          <p className="mt-3 rounded-xl border-l-4 border-emerald-500 bg-emerald-50 px-4 py-3 text-[15px] leading-7">
            {`"Crew management system is aimed at providing information regarding the crew at all times. It assist user in providing information regarding the presence of crew at home station or out station, maintain their status-wise records and assign crew to the trains. It shall also maintain information regarding the periodic and other rests, Road Learning, Traction Knowledge, Training Scheduling, PME, DAR actions etc."`}
          </p>
        </section>

        <section className="mt-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <h2 className="text-[15px] font-semibold leading-7 text-amber-800">CMS COVERAGE</h2>
          <div className="mt-3 overflow-x-auto rounded-xl border border-slate-200">
            <table className="w-full min-w-160 border-collapse text-left">
              <tbody>
                {coverageRows.map((row) => (
                  <tr key={row[0]} className="border-t border-slate-200 first:border-t-0">
                    <td className="px-4 py-3 align-top">
                      <span className="inline-flex rounded-full bg-sky-100 px-3 py-1 text-sm font-semibold text-sky-900">
                        {row[0]}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-[15px] leading-7">{row[1]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </div>
  )
}

export default CMS
