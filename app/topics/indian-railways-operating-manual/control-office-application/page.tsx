import Link from 'next/link'

export const metadata = {
  title: 'Control Office Application | AOM Adda',
}

const introTitle = 'Introduction \u2013 General Information'

const whatTitle = 'What is Control Office Application?'

const whatParagraphs = [
  'Control Office Application (COA) is comprehensive software for the automation of Control Charting at a railway divisional control office. COA is intended to replace the tedious manual plotting of running trains on a chart. The core functionality of the control charting with ergonomics is intended to provide the Traffic Controllers d good look-and-feel and user-friendly work environment. The benefits of COA II/auld include- better planning and decision-making in train operations and thus contribute to increased operational efficiency.',
  'COA is designed to form the core application to drive the existing allied systems like FOIS. NTES and COIS. The integration with allied systems will be facilitated through a Central Application Server at CRIS. .',
  'The flow of data on real time basis to adjoining divisions will mark a significant breakthrough in the train operations without dependency on human interference.',
]

const scopeTitle = 'Scope of COA'

const scopeLead = 'COA covers the following core functionalities Control Office Operations. They include: -'

const scopeItems = [
  'Train Ordering',
  'Maintain Train Information',
  'Manage Train Movement (Abnormal Working, Stabling, Banker Movement)',
  'Report Unusual Occurrences.',
  'Management of Maintenance Blocks',
  'Caution Orders',
  'Plot Graph.',
  'Advance Plotting _ System / Manual',
  'Maintain referential data',
  'MIS Reports',
  'Yard Management Siding',
  'Miscellaneous Functions',
  'View Station Layout',
]

const scopeAfter =
  'The application will have interfacing capability with Data Logger to capture data pertaining to train movements in the final version of the product. .'

const audienceTitle = 'Intended Audience'

const audience = [
  'Operations Managers',
  'Train Controllers',
  'Key functionaries of sister departments.',
]

const benefitsTitle = 'Benefits:'

const benefits = [
  'Fully Automated work environment',
  'As an aid to the controller in terms of efficiency, precision & time management.',
  "Leverage to Controller's Experience in decision making through manual forecast",
  'Real time information on train operation without human dependence',
  'To serve as a backbone system for sharing of data between allied systems',
]

function Dots({ items, dot }: { items: string[]; dot: string }) {
  return (
    <ul className="mt-3 space-y-2">
      {items.map((item) => (
        <li key={item} className="flex gap-3">
          <span className={`mt-2 h-2.5 w-2.5 shrink-0 rounded-full ${dot}`} />
          <p className="text-[15px] leading-7">{item}</p>
        </li>
      ))}
    </ul>
  )
}

export default function ControlOfficeApplicationPage() {
  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10 text-slate-800 sm:px-6">
      <div className="mx-auto max-w-3xl">
        <Link
          href="/topics/indian-railways-operating-manual"
          className="text-sm font-semibold text-sky-700 hover:text-sky-800"
        >
          Indian Railways Operating Manual
        </Link>

        <header className="mt-4 flex items-center gap-3 rounded-2xl bg-linear-to-r from-sky-600 via-blue-600 to-indigo-600 px-6 py-7 shadow-md sm:px-8">
          <span className="flex h-9 min-w-9 shrink-0 items-center justify-center rounded-full bg-white text-sm font-bold text-sky-700">
            1
          </span>
          <h1 className="text-2xl font-bold leading-snug text-white sm:text-3xl">{introTitle}</h1>
        </header>

        <section className="mt-6 rounded-2xl border border-slate-200 bg-white px-5 py-5 shadow-sm sm:px-6">
          <div className="flex gap-3">
            <span className="flex h-7 min-w-9 shrink-0 items-center justify-center rounded-full bg-sky-600 px-2 text-xs font-bold text-white">
              1.1
            </span>
            <h2 className="text-lg font-bold leading-7 text-sky-800">{whatTitle}</h2>
          </div>
          {whatParagraphs.map((paragraph) => (
            <p key={paragraph} className="mt-3 text-[15px] leading-7">
              {paragraph}
            </p>
          ))}
        </section>

        <section className="mt-4 rounded-2xl border border-slate-200 bg-white px-5 py-5 shadow-sm sm:px-6">
          <div className="flex gap-3">
            <span className="flex h-7 min-w-9 shrink-0 items-center justify-center rounded-full bg-emerald-600 px-2 text-xs font-bold text-white">
              1.2
            </span>
            <h2 className="text-lg font-bold leading-7 text-emerald-800">{scopeTitle}</h2>
          </div>
          <p className="mt-3 text-[15px] leading-7">{scopeLead}</p>
          <Dots items={scopeItems} dot="bg-emerald-500" />
          <p className="mt-4 text-[15px] leading-7">{scopeAfter}</p>
        </section>

        <section className="mt-4 rounded-2xl border border-slate-200 bg-white px-5 py-5 shadow-sm sm:px-6">
          <div className="flex gap-3">
            <span className="flex h-7 min-w-9 shrink-0 items-center justify-center rounded-full bg-amber-600 px-2 text-xs font-bold text-white">
              1.3
            </span>
            <h2 className="text-lg font-bold leading-7 text-amber-800">{audienceTitle}</h2>
          </div>
          <Dots items={audience} dot="bg-amber-500" />
        </section>

        <section className="mt-4 rounded-2xl border border-slate-200 bg-white px-5 py-5 shadow-sm sm:px-6">
          <div className="flex gap-3">
            <span className="flex h-7 min-w-9 shrink-0 items-center justify-center rounded-full bg-rose-600 px-2 text-xs font-bold text-white">
              1.4
            </span>
            <h2 className="text-lg font-bold leading-7 text-rose-800">{benefitsTitle}</h2>
          </div>
          <Dots items={benefits} dot="bg-rose-500" />
        </section>
      </div>
    </div>
  )
}
