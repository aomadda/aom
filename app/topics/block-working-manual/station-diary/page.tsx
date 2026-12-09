import Link from 'next/link'

export const metadata = {
  title: 'Station Diary | AOM Adda',
}

const colors = [
  'bg-rose-600',
  'bg-sky-600',
  'bg-emerald-600',
  'bg-amber-600',
  'bg-violet-600',
  'bg-cyan-700',
  'bg-indigo-600',
  'bg-orange-600',
  'bg-teal-700',
  'bg-fuchsia-700',
]

const intro = [
  'It is an important record maintained at all the stations.',
  'It is maintained shift-wise.',
  'The outgoing SM, before signing OFF duty, completes the columns pertaining to his shift and mentions in the station diary.',
  'The incoming SM, before signing ON duty, shall read the columns written by the previous SM and understand the contents clearly and then take over charge by mentioning in the station diary.',
]

const shiftColumns = [
  'Date & time and Name of the SM/ASM in that shift & name of other staff working under him.',
  'Condition of working of Block Instrument, Block Phone, Group Phones, Auto & BSNL Phones, Control Phones, and VHF sets; if failed, mention time of failure in remarks column.',
  'Condition of all the seals and locks of the S&T gears at the station.',
  'Condition of working of all S&T gears of the station; if Disconnection and Reconnection is given, mention in the remarks column of the diary.',
  'Condition of the Up and Down Block Sections in both directions; if blocked, reasons to be mentioned in the remarks column.',
  'If any trolley on line is in the section or not.',
  'Conditions of all the running lines and non-running lines of the station; if blocked, what are the vehicles and on which line and how secured.',
  'Serial number of all the caution orders in force in both Up and Down directions mentioned.',
  'Condition of weather (cloudy, raining, or drizzling) and actual condition of weather to be mentioned.',
  'Whether any weather warning received; if so, when and whether messages sent to the concerned officials or not.',
  'Name of the Patrolman with the arrival and departure timing.',
  'Whether any unusual incidents taken place during the duty hours; if so, mention the same in remarks.',
  'Whether any detentions have occurred to the trains during the duty hours and if so, the reasons.',
  'Handing over of the duty by the SM/ASM to be mentioned with the last PN issued by him.',
]

const closing = [
  'When signals are tested by SM or S&T staff, entry shall be made in this register.',
  'SS/SM of the station should scrutinize the station diary daily and fill the relevant columns pertaining to him.',
]

const ssColumns = [
  'Condition of cleanliness of the station buildings, offices, yards, platforms, and waiting halls.',
  'Daily inspection of signals and S&T gears and record the results in the diary.',
  'Visits by various Inspecting officials/Officers at the station.',
  'Signature of the SS/SM with remarks if any.',
]

const finalPoints = [
  'Inspecting officials, whenever they inspect the station, check the station diary and ensure it is correctly maintained and discrepancies to be reported to the higher officials.',
  'If prescribed form of authority is not available and manuscript memo used, mention to be made in the diary.',
  'Extension of line block, power block, and other blocks mentioned in the diary.',
  'The permit for the motor trolley given, to be surrendered at the next station after clearing the block section, to be pasted in the station diary.',
  'The track fit certificate or fit certificate of the vehicle/loco issued by the concerned officials after the accident taken place to be pasted in the diary.',
]

function Badge({ mark, color }: { mark: string; color: string }) {
  return (
    <span
      className={`mt-0.5 inline-flex h-7 min-w-7 shrink-0 items-center justify-center rounded-full px-2 text-xs font-bold whitespace-nowrap text-white ${color}`}
    >
      {mark}
    </span>
  )
}

function NumberedList({ items, start = 1, color = colors[6] }: { items: string[]; start?: number; color?: string }) {
  return (
    <ol className="space-y-3">
      {items.map((text, index) => (
        <li key={`${start + index}-${text.slice(0, 24)}`} className="flex items-start gap-2">
          <Badge mark={String(start + index)} color={color} />
          <p className="text-[15px] leading-7">{text}</p>
        </li>
      ))}
    </ol>
  )
}

export default function StationDiaryPage() {
  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10 text-slate-800 sm:px-6">
      <div className="mx-auto max-w-4xl">
        <Link href="/topics/block-working-manual" className="text-sm font-semibold text-sky-700 hover:text-sky-800">
          Block Working Manual
        </Link>

        <header className="mt-4 rounded-2xl bg-linear-to-r from-sky-600 via-indigo-600 to-violet-600 px-6 py-7 shadow-md sm:px-8">
          <h1 className="text-2xl font-bold leading-snug text-white sm:text-3xl">Station Diary</h1>
        </header>

        <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <NumberedList items={intro} color={colors[1]} />
        </section>

        <section className="mt-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <div className="flex items-start gap-2">
            <Badge mark="5" color={colors[2]} />
            <h2 className="text-[15px] font-semibold leading-7 text-emerald-800">
              The various columns-maintained shift-wise are:
            </h2>
          </div>
          <div className="mt-3">
            <NumberedList items={shiftColumns} color={colors[3]} />
          </div>
        </section>

        <section className="mt-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <NumberedList items={closing} start={6} color={colors[4]} />
        </section>

        <section className="mt-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <div className="flex items-start gap-2">
            <Badge mark="8" color={colors[5]} />
            <h2 className="text-[15px] font-semibold leading-7 text-cyan-800">
              The columns pertaining to the SS/SM include the following:
            </h2>
          </div>
          <div className="mt-3">
            <NumberedList items={ssColumns} color={colors[6]} />
          </div>
        </section>

        <section className="mt-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <NumberedList items={finalPoints} start={9} color={colors[7]} />
        </section>
      </div>
    </div>
  )
}
