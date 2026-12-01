import Link from 'next/link'

export const metadata = {
  title: 'Registers generally maintained in Control | AOM Adda',
}

const heading = 'Registers generally maintained in Control'

const sections: { mark: string; title: string; tone: string; badge: string; items: [string, string][] }[] = [
  {
    mark: '1',
    title: 'By the Section controller:',
    tone: 'border-sky-100 bg-sky-50/70',
    badge: 'bg-sky-600',
    items: [
      ['a', "Section controller's diary and charge book."],
      ['b', 'Inward message book.'],
      ['c', 'Sick wagon register.'],
      ['d', 'Yard report registers.'],
      ['e', 'In-coming and out-going trains RD (Running Diary) (other than passenger).'],
      ['f', 'Train Advice (T. A Book).'],
      ['g', 'Caution Order Register.'],
      ['h', 'Caution Order Message Book.'],
      ['i', 'Morning (6.O clock) Position Register'],
      ['j', 'Engine Book.'],
      ['k', 'Interchange Register.'],
      ['l', 'Load Register.'],
      ['m', 'Incoming and Outgoing passenger Train Running Diary.'],
      ['n', 'Points and S & T Failure Register.'],
      ['o', 'Important Yard Balance Register.'],
      ['p', 'Control Failure Register.'],
    ],
  },
  {
    mark: '2',
    title: 'By the Chief Controller (Movement),(Coaching)/Dy. Chief Controller :',
    tone: 'border-indigo-100 bg-indigo-50/70',
    badge: 'bg-indigo-600',
    items: [
      ['a', 'Yard Running Balance Register.'],
      ['b', "Dy. Chief Controller's Diary & Charge Book."],
      ['c', 'Train Advise Book.'],
      ['d', 'Forecast and Acceptance Book.'],
      ['e', 'Train Ordering Book.'],
      ['f', 'Punctuality Register.'],
      ['g', 'Accident Register.'],
      ['h', "HQ's Conference Register."],
      ['i', 'Goods Train Performance Register.'],
      ['j', "GM's Unusual Occurrence Register."],
      ['k', "CTNL (Movement)/(Coaching)/Dy TNL's Order Book."],
      ['l', 'ODC Register.'],
      ['m', 'Rajdhani Express (and similar trains) Caution Order Register.'],
      ['n', 'Emergency and General Control Office Message Register (Inward).'],
      ['o', 'Engine Book.'],
      ['p', 'Emergency and General Control Office Message Register (Outward.)'],
      ['q', 'Interchange Register.'],
    ],
  },
  {
    mark: '3',
    title: 'By the Power Controller:',
    tone: 'border-amber-100 bg-amber-50/70',
    badge: 'bg-amber-600',
    items: [
      ['a', 'Power Position Book.'],
      ['b', 'Out Station Loco pilot Register.'],
      ['c', "Power Controller's Diary."],
      ['d', 'Engine Link.'],
      ['e', 'Crew Link.'],
      ['f', 'Crew Position Register.'],
      ['g', 'Register of Movement and Diversion of departmental/ Diesel/cube oil Fuel Tank Wagons.'],
      ['h', 'Register showing Undue and Abnormal Detention.'],
      ['i', 'Shed Conference Register.'],
      ['j', 'Fuel Balance Register.'],
      ['k', 'Schedule Dates of Locos'],
    ],
  },
]

export default function RegistersMaintainedInControlOfficePage() {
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

        <div className="mt-6 space-y-6">
          {sections.map((section) => (
            <section
              key={section.mark}
              className="rounded-2xl border border-slate-200 bg-white px-5 py-5 shadow-sm sm:px-6"
            >
              <h2 className="flex items-start gap-3 text-[15px] font-semibold leading-7 text-slate-900">
                <span className="flex h-7 min-w-7 shrink-0 items-center justify-center rounded-full bg-slate-800 px-2 text-xs font-bold text-white">
                  {section.mark}
                </span>
                <span>{section.title}</span>
              </h2>
              <ul className="mt-4 space-y-2">
                {section.items.map(([mark, text]) => (
                  <li
                    key={`${section.mark}-${mark}`}
                    className={`flex gap-3 rounded-xl border px-3 py-2.5 ${section.tone}`}
                  >
                    <span
                      className={`flex h-7 min-w-7 shrink-0 items-center justify-center rounded-full px-2 text-xs font-bold text-white ${section.badge}`}
                    >
                      {mark}
                    </span>
                    <span className="text-[15px] leading-7">{text}</span>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </div>
    </div>
  )
}
