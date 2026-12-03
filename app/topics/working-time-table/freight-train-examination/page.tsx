import Link from 'next/link'

export const metadata = {
  title: 'FREIGHT TRAIN EXAMINATION | AOM Adda',
}

function Badge({ mark, color }: { mark: string; color: string }) {
  return (
    <span
      className={`inline-flex h-7 min-w-7 shrink-0 items-center justify-center rounded-full px-2 text-xs font-bold whitespace-nowrap text-white ${color}`}
    >
      {mark}
    </span>
  )
}

const divisions = [
  {
    name: 'SC Division',
    rows: [
      ['CC+ Premium Base Depot', 'RDM, BPA & SNF'],
      ['Premium Examination Point', 'RDM, BPA, SNF, DKJ'],
      ['End to End Examination', 'RDM, BPA, SNF, DKJ & KZJ'],
    ],
  },
  {
    name: 'BZA Division',
    rows: [
      ['CC+ Premium Base Depot', 'BZA & COA'],
      ['Premium Examination Point', 'BZA, COA & BTTR'],
      ['End to End Examination', 'BZA, COA, BTTR & RJY*'],
    ],
  },
  {
    name: 'GTL Division',
    rows: [
      ['CC+ Premium Base Depot', 'GY'],
      ['Premium Examination Point', 'GY'],
      ['End to End Examination', 'GY'],
    ],
  },
  {
    name: 'NED Division',
    rows: [
      ['CC+ Premium Base Depot', '-'],
      ['Premium Examination Point', 'PAU'],
      ['End to End Examination', 'PAU'],
    ],
  },
  {
    name: 'GNT Division',
    rows: [
      ['CC+ Premium Base Depot', '-'],
      ['Premium Examination Point', 'NLPD'],
      ['End to End Examination', 'NLPD'],
    ],
  },
  {
    name: 'HYB Division',
    rows: [
      ['CC+ Premium Base Depot', '-'],
      ['Premium Examination Point', '-'],
      ['End to End Examination', 'NZB'],
    ],
  },
] as const

const depots = ['GY', 'KZJ', 'RJY', 'BTTR', 'NLPD', 'PAU']

const notes = [
  {
    mark: 'a',
    title: 'Infrastructure Upgradation',
    text: 'All CC rake and premium points should be upgraded to ‘A’ category, and works sanctioned should be completed.',
  },
  {
    mark: 'b',
    title: 'ROH Depots',
    text: 'RDM, BPA, SNF (for BLC, BCFC & BCCW), BZA and GY are nominated as ROH depots.',
  },
  {
    mark: 'c',
    title: 'Infrastructure Requirements',
    text: 'For carrying out CC & Premium rake examination, Divisions should plan and provide the following infrastructure facilities, Machinery & Plants without fail.',
  },
]

const types = [
  {
    mark: '1',
    emoji: '🚂',
    title: 'CC RAKE EXAMINATION',
    text: 'Comprehensive examination of Container Carrying rakes for safety and compliance',
  },
  {
    mark: '2',
    emoji: '⭐',
    title: 'PREMIUM RAKE EXAMINATION',
    text: 'High-priority examination for premium freight trains with enhanced safety protocols',
  },
  {
    mark: '3',
    emoji: '🔍',
    title: 'END TO END EXAMINATION',
    text: 'Complete examination covering entire train length from start to finish',
  },
]

export default function FreightTrainExamination() {
  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10 text-slate-800 sm:px-6">
      <div className="mx-auto max-w-4xl">
        <Link href="/topics/working-time-table" className="text-sm font-semibold text-teal-700 hover:text-teal-800">
          Working Time Table
        </Link>

        <header className="mt-4 rounded-2xl bg-linear-to-r from-teal-600 via-cyan-600 to-emerald-600 px-6 py-7 shadow-md sm:px-8">
          <h1 className="text-2xl font-bold leading-snug text-white sm:text-3xl">FREIGHT TRAIN EXAMINATION</h1>
          <p className="mt-2 text-sm font-medium leading-6 text-teal-50">Examination Points in South Central Railway</p>
          <p className="mt-2 text-sm leading-6 text-teal-50">
            Comprehensive examination system ensuring safe and efficient freight operations across all divisions
          </p>
        </header>

        <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <h2 className="text-[15px] font-semibold leading-7 text-slate-900">Examination Infrastructure</h2>
          <p className="mt-2 text-[15px] leading-7">
            The examination points on SCR shall be as under for ensuring safe and efficient freight operations
          </p>
        </section>

        <section className="mt-6 rounded-2xl border border-amber-200 bg-amber-50 p-5 shadow-sm sm:p-6">
          <h2 className="text-[15px] font-semibold leading-7 text-amber-950">Special Note</h2>
          <p className="mt-2 text-[15px] leading-7">
            62 Nos of privately owned Tank Wagons (BTCS) loaded with Caustic soda owned by M/s Andhra sugar Ltd,
            Tanuku, being examined on end-to-end pattern at freight examination facilities developed at KVR by the firm.
          </p>
        </section>

        <section className="mt-6">
          <h2 className="text-[15px] font-semibold leading-7 text-slate-900">Examination Points by Division</h2>
          <div className="mt-3 space-y-4">
            {divisions.map((division) => (
              <article key={division.name} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                <div className="flex items-center gap-3">
                  <Badge mark="🚂" color="bg-sky-600" />
                  <h3 className="text-[15px] font-semibold leading-7 text-slate-900">{division.name}</h3>
                </div>
                <div className="mt-3 space-y-2">
                  {division.rows.map(([label, value]) => (
                    <div key={label} className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3">
                      <p className="text-[15px] font-semibold leading-7 text-teal-800">{label}</p>
                      <p className="text-[15px] leading-7">{value}</p>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <h2 className="text-[15px] font-semibold leading-7 text-slate-900">Material Train Depots</h2>
          <p className="mt-2 text-[15px] leading-7">For Only Material Train (Depots)</p>
          <ul className="mt-3 flex flex-wrap gap-2">
            {depots.map((depot) => (
              <li
                key={depot}
                className="rounded-full bg-teal-700 px-3 py-1 text-sm font-bold text-white"
              >
                {depot}
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <h2 className="text-[15px] font-semibold leading-7 text-slate-900">Important Notes</h2>
          <ol className="mt-4 space-y-4">
            {notes.map((note, index) => (
              <li key={note.mark} className="flex items-start gap-3">
                <Badge mark={note.mark} color={['bg-sky-600', 'bg-emerald-600', 'bg-amber-600'][index]} />
                <div>
                  <p className="text-[15px] font-semibold leading-7 text-slate-900">{note.title}</p>
                  <p className="mt-1 text-[15px] leading-7">{note.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <h2 className="text-[15px] font-semibold leading-7 text-slate-900">Types of Examinations</h2>
          <ol className="mt-4 space-y-4">
            {types.map((item) => (
              <li key={item.mark} className="flex items-start gap-3">
                <Badge mark={item.mark} color="bg-violet-600" />
                <div className="min-w-0">
                  <p className="text-[15px] font-semibold leading-7 text-slate-900">{item.title}</p>
                  <div className="mt-2 flex items-start gap-3">
                    <Badge mark={item.emoji} color="bg-teal-600" />
                    <p className="text-[15px] leading-7">{item.text}</p>
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className="mt-6 rounded-2xl bg-linear-to-r from-teal-700 via-cyan-700 to-emerald-700 px-6 py-6 text-white shadow-md">
          <p className="text-[15px] font-semibold leading-7">Freight Train Safety</p>
          <p className="mt-2 text-[15px] leading-7">
            Comprehensive examination system ensuring safe and efficient freight operations
          </p>
        </section>
      </div>
    </div>
  )
}
