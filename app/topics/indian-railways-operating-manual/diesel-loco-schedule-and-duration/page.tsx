import Link from 'next/link'

export const metadata = {
  title: 'DIESEL LOCO SCHEDULE & DURATION | AOM Adda',
}

const heading = 'DIESEL LOCO SCHEDULE & DURATION'

const columns = [
  'WAM4',
  'WAP1',
  'WAP4',
  'WAP5',
  'WAP6',
  'WAP7',
  'WAG5 A/B',
  'WAG5 HA/HB',
  'WAG6',
  'WAG7',
  'WAG9',
  'WAG9 H',
  'WCAM1',
  'WCAM2',
  'WCAM3',
  'WCAG1',
  'WCM5',
  'WCG2',
]

const rows: { sno: string; description: string; values: string[] }[] = [
  {
    sno: '1',
    description: 'Supply System-AC(kV)',
    values: ['25', '25', '25', '25', '25', '25', '25', '25', '25', '25', '25/1.5 DC', '25/1.5 DC', '25/1.5 DC', '25/1.5 DC', '25/1.5 DC', '1.5 DC', '1.5 DC', ''],
  },
  {
    sno: '2',
    description: 'Continuous HP',
    values: ['3640', '3800', '5000', '5440', '5060', '6120', '3850', '3850', '6000', '5000', '6120', '6120', '3640/2930', '4715/2916', '5000/4600', '5000/4600', '4600', '4200'],
  },
  {
    sno: '3',
    description: 'Max. Speed (kmph)',
    values: ['120', '130', '140', '160', '160', '130', '80', '80', '120', '100', '100', '90', '120', '120', '105', '100', '105', '80'],
  },
  {
    sno: '4',
    description: 'Starting Tractive Effort (Tonnes)',
    values: ['33.8', '22.4', '32.4', '26.29', '30.8', '32.88', '33.5', '33.5', '46', '44', '46.89', '52', '33.84/23.2', '33.5/26.0', '40.2/26.8', '43.5/30.0', '39.6', '35.6'],
  },
  {
    sno: '5',
    description: 'Continuous Tractive Effort (Tonnes)',
    values: ['56', '13.8', '18.8', '22.42', '19', '23.23', '20.6', '20.6', '32', '27', '33.12', '46', '16.8/22.6', '23.8/24.6', '26.8', '31/30', '27', '30'],
  },
  {
    sno: '6',
    description: 'Total Weight',
    values: ['112.8', '108.3', '112.8', '78', '113.2', '123', '118.8', '118.8', '123', '123', '123', '123', '112.8', '117', '121', '128', '120', '132'],
  },
  {
    sno: '7',
    description: 'Braking',
    values: ['D', 'D', 'A', 'A,R', 'A', 'A,R', 'D', 'D', 'A', 'A', 'A,R', 'A,R', 'D', 'D', 'D', 'D', 'D', 'D'],
  },
  {
    sno: '8',
    description: 'Bogies Arrangment',
    values: ['Co-Co', 'Co-Co', 'Co-Co', 'Bo-Bo', 'Co-Co', 'Co-Co', 'Co-Co', 'Co-Co', 'Bo-Bo-Bo', 'Co-Co', 'Co-Co', 'Co-Co', 'Co-Co', 'Co-Co', 'Co-Co', 'Co-Co', 'Co-Co', 'Co-Co'],
  },
  {
    sno: '9',
    description: 'Bogies Type',
    values: ['Cast', 'Cast', 'Flexi', 'Fab.', 'Flexi', 'Cast', 'Cast', 'Cast', 'Flexi.', 'Fab.', 'Fab.', 'Fab.', 'Cast', 'Fab.', 'Fab.', 'Fab.', 'Cast', 'Cast'],
  },
  {
    sno: '10',
    description: 'Gear Ratio',
    values: ['15.62', '21.58', '23.59', '17:35:67', '23.58', '20.72', '17.77/15.62', '18.64', '16.63/20.75', '16.65', '15.77/21.107', '21.107', '16.61/21.58', '15.62/21.58', '18.64', '16.65', '18.64', '18.74'],
  },
  {
    sno: '11',
    description: 'No. of Traction Motors',
    values: ['6', '6', '6', '4', '6', '6', '6', '6', '6', '6', '6', '6', '6', '6', '6', '6', '6', '6'],
  },
  {
    sno: '12',
    description: 'Traction Motor',
    values: ['TAO659', 'TAO659', 'TAO659', '6FXA-7059', 'HS-15250A', '6FRA-6068', 'TAO-659', 'HS-15250A', 'ASEAL3M450-2', 'HS-15250A', '6FRA-6068', '6FRA-6068 HT', 'TAO-659', 'TAO-659', 'TAO-659', 'HS-15250A', 'HS-15250A', 'TM-4939 A2'],
  },
]

export default function DieselLocoScheduleAndDurationPage() {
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
          <table className="w-full min-w-[1680px] border-collapse text-left text-sm leading-6">
            <thead>
              <tr className="bg-slate-800 text-white">
                <th className="sticky left-0 z-20 border border-slate-700 bg-slate-800 px-3 py-3 font-semibold">
                  S.No.
                </th>
                <th className="sticky left-16 z-20 border border-slate-700 bg-slate-800 px-3 py-3 font-semibold">
                  Description
                </th>
                {columns.map((column) => (
                  <th key={column} className="whitespace-nowrap border border-slate-700 px-3 py-3 font-semibold">
                    {column}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row, index) => (
                <tr key={row.sno} className={index % 2 === 0 ? 'bg-white' : 'bg-slate-50'}>
                  <td className={`sticky left-0 z-10 border border-slate-200 px-3 py-2 ${index % 2 === 0 ? 'bg-white' : 'bg-slate-50'}`}>
                    <span className="inline-flex h-7 min-w-7 items-center justify-center rounded-full bg-sky-600 px-2 text-xs font-bold text-white">
                      {row.sno}
                    </span>
                  </td>
                  <td className={`sticky left-16 z-10 whitespace-nowrap border border-slate-200 px-3 py-2 font-medium ${index % 2 === 0 ? 'bg-white' : 'bg-slate-50'}`}>
                    {row.description}
                  </td>
                  {row.values.map((value, valueIndex) => (
                    <td key={`${row.sno}-${columns[valueIndex]}`} className="whitespace-nowrap border border-slate-200 px-3 py-2">
                      {value}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
