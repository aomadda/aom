import Link from 'next/link'

export const metadata = {
  title: 'Books/Documents and basic records to be kept in Control Office | AOM Adda',
}

const heading = 'Books/Documents and basic records to be kept in Control Office'

const records: { text: string; children?: string[] }[] = [
  { text: 'Station Working Rules of all stations.' },
  { text: 'Working facilities available on the transhipment sheds.' },
  { text: 'Schedule of shunting engines in the various yards.' },
  {
    text: 'Link diagrams of rakes and engines working the passenger services and also of goods trains where laid down.',
  },
  { text: 'Crew link diagram of the various services, for the running staff.' },
  {
    text: 'Details of maximum moving dimensions permitted on the various section of the railway.',
  },
  {
    text: 'Map showing the maximum permissible axle load on all the railways with which traffic is interchanged.',
  },
  { text: 'Charts showing line capacity of the various sections.' },
  {
    text: 'Index sections and plans of the various sections of the jurisdiction and details of train watering, Engine fuelling etc.',
  },
  {
    text: 'Master charts depicting all trains indicated in the working time table in force.',
  },
  {
    text: 'Charts showing jurisdiction of the various officials details of :',
    children: [
      'of the maintenance branch of the post and Telegraph department responsible for maintaining control circuit wires in good condition.',
      'of the various departments of the railways,',
    ],
  },
  { text: 'Zone and telephone numbers of Civil, Police, Military authorities.' },
  { text: 'List of various hospitals with Telephone Numbers.' },
  { text: 'List of stations Civil, district-wise.' },
  { text: 'OHE Sectioning diagram.' },
  { text: 'Diagrams showing the layout of line wires of the Control Circuit.' },
  { text: 'Line patrol chart' },
  { text: 'A calendar of returns' },
  { text: 'Cranes and Wagon weigh bridges.' },
  { text: 'Turn tables and Triangles.' },
  {
    text: 'List of spare coaches based in the division as well as slip coaches running on and across the division.',
  },
  {
    text: 'List of coaching Rakes allotted to the division and those passing over the division.',
  },
]

export default function BooksAndRecordsKeptInControlOfficePage() {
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
            {records.map((record) => (
              <li
                key={record.text}
                className="rounded-xl border border-emerald-100 bg-emerald-50/70 px-3 py-2.5"
              >
                <div className="flex gap-3">
                  <span className="mt-2.5 h-2.5 w-2.5 shrink-0 rounded-full bg-emerald-600" />
                  <span className="text-[15px] leading-7">{record.text}</span>
                </div>
                {record.children ? (
                  <ul className="mt-2 space-y-2 pl-6">
                    {record.children.map((child) => (
                      <li
                        key={child}
                        className="flex gap-3 rounded-xl border border-sky-100 bg-white px-3 py-2.5"
                      >
                        <span className="mt-2.5 h-2.5 w-2.5 shrink-0 rounded-full bg-sky-600" />
                        <span className="text-[15px] leading-7">{child}</span>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  )
}
