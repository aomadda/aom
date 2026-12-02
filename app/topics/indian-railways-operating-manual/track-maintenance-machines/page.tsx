import Link from 'next/link'

export const metadata = {
  title: 'Track Maintenance Machines | AOM Adda',
}

const heading = 'Track Maintenance Machines'

const blockHeading = 'Minimum Stipulated Block Period Maximum Stipulated'

const badges = [
  'bg-sky-600',
  'bg-emerald-600',
  'bg-teal-600',
  'bg-amber-600',
  'bg-violet-600',
  'bg-rose-600',
  'bg-cyan-700',
  'bg-fuchsia-600',
  'bg-indigo-600',
  'bg-orange-600',
  'bg-lime-700',
  'bg-blue-700',
  'bg-pink-600',
  'bg-slate-700',
]

type Row = {
  no: string
  code: string
  kind: string
  purpose: string
  deliverables: string
  toFro: string
  setting: string
  working: string
  total: string
  output: string
  speed: string
}

const rows: Row[] = [
  {
    no: '1',
    code: '09-3X',
    kind: 'Plain Track Tamping',
    purpose:
      'It corrects track geometry i.e. alignment, twist, cross level, longitudinal level and pack ballast under sleepers. This machine can pack three sleepers at a time.',
    deliverables: '-',
    toFro: '15',
    setting: '10',
    working: '3:35',
    total: '4:00',
    output: '1.6Km',
    speed: 'Nil, except in summer with 50 kmph, if not followed by DTS',
  },
  {
    no: '2',
    code: 'CSM',
    kind: 'Plain Track Tamping',
    purpose: 'DO. But can pack two sleepers at a time.',
    deliverables: '-',
    toFro: '15',
    setting: '10',
    working: '3:35',
    total: '4:00',
    output: '1.2 Km',
    speed: 'do',
  },
  {
    no: '3',
    code: 'UNO',
    kind: 'Plain Track Tamping',
    purpose: 'DO. Generally deployed at work site. But can pack one sleeper at a time.',
    deliverables: '-',
    toFro: '15',
    setting: '10',
    working: '3:35',
    total: '4:00',
    output: '0.5km',
    speed: 'do',
  },
  {
    no: '4',
    code: 'DUO (0)',
    kind: 'Plain Track Tamping',
    purpose: '-',
    deliverables: '-',
    toFro: '15',
    setting: '10',
    working: '3:35',
    total: '4:00',
    output: '0.8km',
    speed: 'do',
  },
  {
    no: '5',
    code: 'WST',
    kind: 'Plain Track Tamping',
    purpose: 'DO. Generally deployed at work site. But can pack two sleepers at a time',
    deliverables: '-',
    toFro: '15',
    setting: '10',
    working: '3:35',
    total: '4:00',
    output: '0.8 km',
    speed: 'do',
  },
  {
    no: '6',
    code: 'BCM',
    kind: 'Ballast screening of Plain & Turnout Track',
    purpose:
      'It screens track ballast by removing muck, thus, improve drainage & elasticity of track for safe & comfortable running',
    deliverables: '30 as 3 m/c go in block',
    toFro: '40',
    setting: '2:50',
    working: '4:00',
    total: '-',
    output: '0.2km',
    speed:
      '20kmph or 40kmph if DTS+ TTM deployed behind it & stipulated safety instructions followed.',
  },
  {
    no: '7',
    code: 'FRM',
    kind: 'Shoulder Ballast Cleaning',
    purpose:
      'It is used to carry out cleaning of shoulder ballast by removing muck, drainage of track and elasticity improving of ballast bed.',
    deliverables: '-',
    toFro: '30',
    setting: '30',
    working: '3:00',
    total: '4:00',
    output: '0.4km',
    speed: 'Nil, ecxept in summer with 50 kmph if not followed by DTS',
  },
  {
    no: '8',
    code: 'UNI',
    kind: 'Turnout packing',
    purpose:
      'It corrects turnout track geometry i.e. alignment, twist, cross level, 1ongitudinal level and pack ballast under sleepers',
    deliverables: '-',
    toFro: '15',
    setting: '10',
    working: '3:35',
    total: '4:00',
    output: '1 T/Out',
    speed: 'Nil',
  },
  {
    no: '9',
    code: 'DGS',
    kind: 'Consolidation of newly tamped track',
    purpose:
      'It build up lateral resistance & consolidation of track faster and helps to relax speed restriction early',
    deliverables: '-',
    toFro: '15',
    setting: '10',
    working: '3:35',
    total: '4:00',
    output: '1 km',
    speed: 'Nil',
  },
  {
    no: '10',
    code: 'TRT',
    kind: 'Laying of Track',
    purpose: 'It is a fully mechanized system of complete Track Renewal',
    deliverables: '-',
    toFro: '40',
    setting: '50',
    working: '2:30',
    total: '4:00',
    output: 'O.36km',
    speed: '30kmph or 40 kmph if DGS deployed and ballasting, rail joints are done as per IRPWM',
  },
  {
    no: '11',
    code: 'PQRS',
    kind: 'Laying of Track',
    purpose:
      'It is a semi mechanised system of track renewal wherein pre fabricated rail panels are laid and existing panels removed with minimum labour',
    deliverables: '-',
    toFro: '25',
    setting: '20',
    working: '3:15',
    total: '4:00',
    output: '0.24km',
    speed: '20kmph',
  },
  {
    no: '12',
    code: 'T-28',
    kind: 'Turnout Replacement Machine',
    purpose: 'It is a fully mechanised system of complete turnout with minimum manual labour',
    deliverables: '-',
    toFro: '10',
    setting: '10',
    working: '2:40',
    total: '4:00',
    output: '1Turnout per 4 hour',
    speed: '20 Kmph',
  },
  {
    no: '13',
    code: 'UIV',
    kind: 'Utility Vehicle',
    purpose:
      'It is a mechanized system of transporting heavy material like rail, sleepers, etc, from one station to another in traffic block.',
    deliverables: '-',
    toFro: '15',
    setting: '10',
    working: '2:45',
    total: '4:00',
    output: '50 rails per hour in one BFR',
    speed: 'Nil',
  },
  {
    no: '14',
    code: 'BRM',
    kind: 'Ballast Regulating Machine',
    purpose: 'It is a mechanized system of track ballast equalization, regulatation and profiling,',
    deliverables: '-',
    toFro: '20',
    setting: '20',
    working: '3:20',
    total: '4:00',
    output: '2km',
    speed: 'Nil',
  },
]

export default function TrackMaintenanceMachinesPage() {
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

        <div className="mt-6 overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm">
          <table className="w-full min-w-360 border-collapse text-left text-[15px] leading-7">
            <thead>
              <tr className="bg-slate-800 text-white">
                <th rowSpan={2} className="border border-slate-700 px-3 py-3 font-semibold">
                  S.No
                </th>
                <th rowSpan={2} className="border border-slate-700 px-3 py-3 font-semibold">
                  Type of Track Machines
                </th>
                <th rowSpan={2} className="border border-slate-700 px-3 py-3 font-semibold">
                  Purpose of Deployment
                </th>
                <th rowSpan={2} className="border border-slate-700 px-3 py-3 font-semibold">
                  Deliverables
                </th>
                <th colSpan={4} className="border border-slate-700 px-3 py-3 text-center font-semibold">
                  {blockHeading}
                </th>
                <th rowSpan={2} className="border border-slate-700 px-3 py-3 font-semibold">
                  Output/Effective hour (new m/c)
                </th>
                <th rowSpan={2} className="border border-slate-700 px-3 py-3 font-semibold">
                  Minimum Ty. Speed Restriction, if any.
                </th>
              </tr>
              <tr className="bg-slate-700 text-white">
                <th className="border border-slate-600 px-3 py-3 font-semibold">To & fro time (in*)</th>
                <th className="border border-slate-600 px-3 py-3 font-semibold">Setting & winding up time (in*)</th>
                <th className="border border-slate-600 px-3 py-3 font-semibold">Working time</th>
                <th className="border border-slate-600 px-3 py-3 font-semibold">Total</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row, index) => (
                <tr key={row.no} className={`align-top ${index % 2 === 0 ? 'bg-white' : 'bg-slate-50'}`}>
                  <td className="border border-slate-200 px-3 py-3">
                    <span
                      className={`inline-flex h-7 min-w-7 items-center justify-center rounded-full px-2 text-xs font-bold text-white ${badges[index]}`}
                    >
                      {row.no}
                    </span>
                  </td>
                  <td className="min-w-44 border border-slate-200 px-3 py-3">
                    <span
                      className={`inline-flex h-7 items-center justify-center rounded-full px-3 text-xs font-bold whitespace-nowrap text-white ${badges[index]}`}
                    >
                      {row.code}
                    </span>
                    <p className="mt-2">{row.kind}</p>
                  </td>
                  <td className="min-w-72 border border-slate-200 px-3 py-3">{row.purpose}</td>
                  <td className="min-w-36 border border-slate-200 px-3 py-3">{row.deliverables}</td>
                  <td className="border border-slate-200 px-3 py-3 whitespace-nowrap">{row.toFro}</td>
                  <td className="border border-slate-200 px-3 py-3 whitespace-nowrap">{row.setting}</td>
                  <td className="border border-slate-200 px-3 py-3 whitespace-nowrap">{row.working}</td>
                  <td className="border border-slate-200 px-3 py-3 whitespace-nowrap">{row.total}</td>
                  <td className="min-w-40 border border-slate-200 px-3 py-3">{row.output}</td>
                  <td className="min-w-64 border border-slate-200 px-3 py-3">{row.speed}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
