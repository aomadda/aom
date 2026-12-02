import Link from 'next/link'

export const metadata = {
  title: 'Classification of Routes | AOM Adda',
}

const heading = 'Classification of Routes'

type Group = {
  title: string
  color: string
  items: string[]
}

const groups: Group[] = [
  {
    title: 'Routes "A" \u2013 Speeds upto 160 KM/hour',
    color: 'bg-sky-600',
    items: ['Vijayawada \u2013 Balharshah, including Kazipet by pass. Gudur - Vijayawada'],
  },
  {
    title: 'Route "B" \u2013 Speeds upto 130 KM / hour',
    color: 'bg-emerald-600',
    items: [
      'Guntakal \u2013 Bellary',
      'Gudur \u2013 Renigunta - Tirupathi Katpadi \u2013 Pakala - Tirupathi Guntakal - Nandyal',
      'Vijayawada \u2013 Bhimavaram - Nidadavolu Bye pass near Bhimavaram',
      'Pagidipalli - Nadikude Guntur - Nadikude Guntur - Krishna Canal Guntur - Tenali',
      'Nallapadu \u2013 Donakonda - Nandyal Secunderabad \u2013 Falaknuma - Dhone Secunderabad \u2013 Bolarum - Mudkhed Manmad - Mudkhed',
      'Kazipet - Secunderabad Secunderabad - Wadi Hussainsagar - Hyderabad Bye pass near Hussainsagar Vijayawada - Visakhapatnam Wadi - Guntakal',
      'Guntakal - Renigunta Gooty - Dharmavaram',
      'Bye pass line at Renigunta',
    ],
  },
  {
    title: 'Route "D" Speeds upto 110 KMPH and the annual traffic density is less than 20 GMT',
    color: 'bg-amber-600',
    items: [
      'Vikarabad - Parlivaijnath Nadikude - Macherla Samalkot - Kakinada Port Parbhani - Parlivaijnath Gooty - Pendekallu',
      'Dornakal - Bhadrachalam Road Bhadrachalam Road - Manuguru Karepalli - Singareni Collieries Purna - Akola',
      'Pakala - Dharmavaram',
    ],
  },
  {
    title: 'Route "D" Spl \u2013 Speeds upto 110 KMPH and the annual traffic density is 20 GMT or more.',
    color: 'bg-violet-600',
    items: ['Bye pass between Sanatnagar and Moula Ali'],
  },
  {
    title: 'Route "E"\u2013 All other Sections and branch lines with speed upto 100 KMPH',
    color: 'bg-rose-600',
    items: [
      'Venkatachalam - Krishnapatnam Peddapalli - Jagityal',
      'Manigarh - Gadchandur Motumari - Jaggayapet Town Gudivada - Machilipatnam Bhimavaram - Narasapur Kakinada town \u2013 Kotipalli Tenali - Repalle',
      'Adilabad - Pimpalkutti Mudkhed - Adilabad Janakampet - Bodhan Malkajgiri - Moula Ali chord line Bye pass at Malkajgiri',
      'Bye pass at Secunderabad Bye pass at Dornakal Jn',
      'Bye pass at Bhadrachalam Road Bye pass at Manikgarh',
    ],
  },
  {
    title: 'Meter Gauge',
    color: 'bg-slate-700',
    items: ['R3: Akola \u2013 Khandwa'],
  },
]

const notes = [
  'Note:- The actual section speed as notified in the working timetable for different types of loco motives and rolling stock should be followed.',
  'The route classification of some sections may undergo a change from time to time.',
]

export default function ClassificationOfRoutesPage() {
  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10 text-slate-800 sm:px-6">
      <div className="mx-auto max-w-4xl">
        <Link href="/topics/accident-manual" className="text-sm font-semibold text-sky-700 hover:text-sky-800">
          Accident Manual
        </Link>

        <header className="mt-4 rounded-2xl bg-linear-to-r from-sky-600 via-blue-600 to-indigo-600 px-6 py-7 shadow-md sm:px-8">
          <h1 className="text-2xl font-bold leading-snug text-white sm:text-3xl">{heading}</h1>
        </header>

        <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <p className="flex items-start gap-2 text-[15px] leading-7">
            <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-slate-100 text-base">
              📋
            </span>
            <span>Classification of routes on South Central Railway is as follows:</span>
          </p>
          <h2 className="mt-5 text-xl font-bold text-indigo-800">SOUTH CENTRAL RAILWAY</h2>

          <div className="mt-5 space-y-5">
            {groups.map((group) => (
              <div key={group.title} className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-4">
                <h3 className="flex items-start gap-3 text-[15px] font-bold leading-7 text-slate-900">
                  <span className={`mt-1.5 inline-flex h-2.5 w-2.5 shrink-0 rounded-full ${group.color}`} />
                  <span>{group.title}</span>
                </h3>
                <ol className="mt-3 space-y-3">
                  {group.items.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white text-base shadow-sm">
                        🔹
                      </span>
                      <span className="text-[15px] leading-7">{item}</span>
                    </li>
                  ))}
                </ol>
              </div>
            ))}
          </div>
        </section>

        <div className="mt-6 space-y-3">
          {notes.map((note) => (
            <div key={note} className="flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3">
              <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white text-base">
                📝
              </span>
              <p className="text-[15px] leading-7">{note}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
