import Link from 'next/link'

export const metadata = {
  title: 'Public and Staff notices for exhibition | AOM Adda',
}

const heading = 'Public and Staff notices for exhibition'

const intro =
  'The following Notices and Publications, besides those, which may be ordered from time to time, shall be exhibited at each station in conspicuous places.'

const notices = [
  'Notice Board showing current running of trains in the waiting hall, or at the entrance.',
  'Notices regarding hours of business of goods, luggage and parcels – outside the respective offices.',
  'Notices regarding restrictions in Goods Booking.',
  'Notices regarding Allotment of Wagons.',
  'Rules regarding occupation/use of Waiting Rooms – Inside the waiting rooms.',
  'Notice regarding date of payment of staff.',
  'Duty Rosters and Classification lists of staff employed at stations.',
  'Extract of Railways Act (24 of 1989) and payment of wages act.',
  'A list of nearest Doctors and Hospitals, with telephone nos.',
  'Rules for the occupation of Rest Houses and Rest Rooms.',
  "A list of home addresses with telephone nos. of staff in Station Master's office.",
  'List of persons with telephone nos. from whom conveyance can be requisitioned in emergency; list of tent houses.',
  'List of nearest Fire Stations, Bus depots, Airports, OIL companies etc. with telephone numbers.',
  'List of telephone numbers of Civil, Police, Military and Railway officials.',
  'Other prescribed notices.',
  'The List of Staff qualified in First Aid.',
  'Blood groups of staff',
]

const closing =
  'The Station Manager must be careful to see that out dated timetables and notices are removed and replaced with current ones. He should also ensure that the telephone nos. are updated from time to time.'

export default function PublicAndStaffNoticesForExhibitionPage() {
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

        <p className="mt-6 rounded-2xl border border-slate-200 bg-white px-6 py-5 text-[15px] leading-7 shadow-sm">
          {intro}
        </p>

        <ol className="mt-6 space-y-3">
          {notices.map((notice, index) => (
            <li
              key={notice}
              className="flex gap-4 rounded-2xl border border-slate-200 bg-white px-5 py-4 shadow-sm"
            >
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-indigo-600 text-sm font-bold text-white">
                {index + 1}
              </span>
              <p className="text-[15px] leading-7">{notice}</p>
            </li>
          ))}
        </ol>

        <p className="mt-6 rounded-2xl border border-amber-200 bg-amber-50 px-6 py-5 text-[15px] leading-7">
          {closing}
        </p>
      </div>
    </div>
  )
}
