import Link from 'next/link'

export const metadata = {
  title: 'Section Controller | AOM Adda',
}

const heading = 'Section Controller:'

const duties: [string, string][] = [
  ['ⅰ', 'Reporting for duty at the prescribed time and ascertaining the position of the section from his reliever.'],
  ['ⅱ', "Recording the movement of trains on the 'Control' graph including crossing, connections and shunting reasons for detentions etc."],
  ['ⅲ', 'Arranging for the supply and clearance of stock as ordered by Dy. Controller.'],
  ['ⅳ', 'Advising stations in advance of the work to be done on trains on move'],
  ['ⅴ', 'Informing sheds and stations about the late running of trains to avoid the calling of Crew and Guards earlier than necessary or to put back trains wherever advisable.'],
  ['ⅵ', 'Informing major stations and concerned Section Controller about the current running of trains on the section and their anticipated arrivals well in time'],
  ['ⅶ', 'Keeping in close touch with Engineering-blocks and working of material trains so as to give the maximum possible time with least detention to other traffic.'],
  ['ⅷ', 'Incident management to include adjusting movements of trains in view of the likely impact of the incident, informing all concerned'],
  ['ⅸ', 'Keeping a watch over damaged vehicles detached at road side stations and arranging repairs or transhipment of their contents and proper attention on the part of the train examining staff.'],
  ['ⅹ', 'Arrangement of ART & M/Van in case of accident.'],
  ['ⅺ', 'Eliminating all possible detention to train and stock.'],
  ['ⅻ', 'Watching the working of marshalling yards & major terminals.'],
  ['ⅼ', 'Making timely arrangements for the relief of Guards /loco pilots whose duty hours are likely to exceed enroute.'],
  ['ⅽ', 'Recording stock report (where stock clerks are not posted)'],
]

export default function SectionControllerPage() {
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
          <p className="text-[15px] leading-7">The Section Controller shall be responsible for:</p>
          <ul className="mt-4 space-y-2">
            {duties.map(([mark, text]) => (
              <li
                key={`${mark}-${text}`}
                className="flex gap-3 rounded-xl border border-sky-100 bg-sky-50/70 px-3 py-2.5"
              >
                <span className="flex h-7 min-w-7 shrink-0 items-center justify-center rounded-full bg-sky-600 px-2 text-xs font-bold text-white">
                  {mark}
                </span>
                <span className="text-[15px] leading-7">{text}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  )
}
