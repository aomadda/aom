import Link from 'next/link'

export const metadata = {
  title: "SM's responsibility for assurance | AOM Adda",
}

const heading = "SM's responsibility for assurance"

const subheading =
  "Station Master's responsibility before allowing employees to take independent charge-"

const pointOne =
  'Station Master must not allow any employee to take independent charge of a post connected with train working without satisfying himself after detailed oral examination about the knowledge of concerned staff. He must satisfy that the employee –'

const pointOneItems = [
  'Possesses the requisite Certificate of Competency.',
  'Has understood the working rules of the Station and is fully conversant with the duties he has to perform.',
]

const pointTwo =
  'Before an employee takes independent charge of a post connected with train working for the first time, the pickup period is generally laid down by the DRM(Safety). However, following guidelines can be observed on first posting or when there is change of system/means of working of trains –'

const pointTwoItems = [
  'Junction stations with marshalling yard and lobby - 10 days',
  'Terminal stations with marshalling yard and lobby - 8 days',
  'Large stations or junction stations - 5 days',
  'Medium stations & Road side station - 3 days',
  'Road side stations - 2 days',
]

const afterPoints = [
  'If employee fails to give declaration in fixed period, he must be directed for Refresher Training at his expense.',
  'It must cover pickups in all the shifts.',
  '(Minimum one day for each shift.)',
  "He must read station-working rules and must witness the actual performance of these duties for the time specified as 'pick up' time. In emergencies, however and in cases where the duties are of a simple character and similar to those already performed by an employee at stations where he has worked before, this pick up period may be reduced by the Sr.DOM.",
]

const letters = ['(a)', '(b)', '(c)', '(d)', '(e)']

export default function StationMasterResponsibilityForAssurancePage() {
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

        <h2 className="mt-6 text-lg font-bold leading-snug text-indigo-700 sm:text-xl">{subheading}</h2>

        <section className="mt-5 rounded-2xl border border-slate-200 bg-white px-5 py-5 shadow-sm sm:px-6">
          <div className="flex gap-4">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-indigo-600 text-sm font-bold text-white">
              1
            </span>
            <div>
              <p className="text-[15px] leading-7">{pointOne}</p>
              <ul className="mt-3 space-y-2">
                {pointOneItems.map((item, index) => (
                  <li key={item} className="text-[15px] leading-7">
                    <span className="font-semibold text-teal-700">{letters[index]}</span> {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="mt-4 rounded-2xl border border-slate-200 bg-white px-5 py-5 shadow-sm sm:px-6">
          <div className="flex gap-4">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-emerald-600 text-sm font-bold text-white">
              2
            </span>
            <div className="min-w-0">
              <p className="text-[15px] leading-7">{pointTwo}</p>
              <ul className="mt-3 space-y-2">
                {pointTwoItems.map((item, index) => (
                  <li key={item} className="text-[15px] leading-7">
                    <span className="font-semibold text-emerald-700">{letters[index]}</span> {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <div className="mt-4 space-y-3">
          {afterPoints.map((paragraph) => (
            <p
              key={paragraph}
              className="rounded-2xl border border-amber-200 bg-amber-50 px-5 py-4 text-[15px] leading-7"
            >
              {paragraph}
            </p>
          ))}
        </div>
      </div>
    </div>
  )
}
