import type { ReactNode } from 'react'
import Link from 'next/link'

export const metadata = {
  title: 'Accident Returns | AOM Adda',
}

const colors = [
  'bg-rose-600',
  'bg-sky-600',
  'bg-emerald-600',
  'bg-amber-600',
  'bg-violet-600',
  'bg-cyan-700',
  'bg-indigo-600',
  'bg-teal-600',
  'bg-orange-600',
  'bg-fuchsia-700',
]

type Item = { mark: string; text: string; points?: Item[]; lines?: string[] }

function Badge({ mark, color }: { mark: string; color: string }) {
  return (
    <span
      className={`mt-0.5 inline-flex h-7 min-w-7 shrink-0 items-center justify-center rounded-full px-2 text-xs font-bold whitespace-nowrap text-white ${color}`}
    >
      {mark}
    </span>
  )
}

function Items({ items, color }: { items: Item[]; color: string }) {
  return (
    <ol className="mt-3 space-y-3">
      {items.map((item) => (
        <li key={`${item.mark}-${item.text}`} className="flex items-start gap-2">
          <Badge mark={item.mark} color={color} />
          <div className="min-w-0">
            <p className="text-[15px] leading-7">{item.text}</p>
            {item.lines?.map((line) =>
              line.startsWith('Note:') ? (
                <p
                  key={line}
                  className="mt-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-[15px] leading-7 text-amber-950"
                >
                  {line}
                </p>
              ) : (
                <p key={line} className="mt-2 text-[15px] leading-7">
                  {line}
                </p>
              ),
            )}
            {item.points ? <Items items={item.points} color={color} /> : null}
          </div>
        </li>
      ))}
    </ol>
  )
}

function Block({
  title,
  color,
  children,
}: {
  title: string
  color: string
  children: ReactNode
}) {
  return (
    <section className="mt-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
      <h2 className={`text-lg font-bold ${color}`}>{title}</h2>
      {children}
    </section>
  )
}

const returns: Item[] = [
  { mark: 'a', text: 'The returns shall be prepared by the railways in the forms Tables 1 to 7.' },
  {
    mark: 'b',
    text: "These returns should be submitted showing cumulative dates to end of June, September, December and March and reach Board's office not later than 55 days after the close of the period to which they relate. 'NIL' returns in the prescribed forms should be submitted if no reportable accidents occurred during the period covered.",
  },
  {
    mark: 'c',
    text: 'Only those accidents which occurred during the period to which the returns relate shall be included in the relevant returns. In regard to accidents where details are not available at the time of forwarding the returns for any reason, such accidents are to be included in the statement with a clear indication that further details would follow.',
  },
  {
    mark: 'd',
    text: "Accidents which are of a trivial nature such as minor accidents in shunting, failure of springs, bursting open of points by trains resulting in no further damage or consequence, land-slides not interrupting traffic should not be included in the returns except in the case of 'fires in trains' where the amount of damages caused is more than 50,000/-and upto 2 crore.",
  },
]

const included: Item[] = [
  { mark: 'i', text: 'Cases of loss of life or loss of limb or injury to limb, during the course of working of railways.' },
  { mark: 'ii', text: 'All cases of damage to the permanent way, works and rolling stock.' },
  {
    mark: 'iii',
    text: 'All cases, without exception, of cattle being thrown off the line or run over, i.e., all cases of cattle coming in contact with running trains shall be included in the accident returns.',
  },
  {
    mark: 'iv',
    text: 'While reporting the number of accidents, the figures should be given irrespective of the number of casualties to persons or cattle caused by each particular accident, which should be separately stated. Similarly, the number of collisions and derailments should be shown irrespective of the vehicles damaged or derailed by such collisions or derailments. Each accident must be shown only once and in the event of an accident falling in more than one category, it should be treated as an accident in the higher category.',
  },
  {
    mark: 'v',
    text: 'Collisions / derailments in the course of operations other than the operation of trains as herein defined in marshalling yards, sidings etc., should be separated from the train accidents and recorded under the heads other collisions / derailments.',
  },
]

const guidance: Item[] = [
  {
    mark: 'i',
    text: 'The accidents given in Table 1 to 3 shall be given separately for each gauge as well as for the system as a whole.',
  },
  {
    mark: 'ii',
    text: "Of the accidents included in the form marked Table 1 to 3, the accidents of the following description, which are reportable to the State Government shall be included under Col.2 thereof entitled 'Accidents reported to Local Government' under section 113 of the Railways Act 1989 (24 of 1989)",
  },
  { mark: 'iii', text: 'Collision between trains of which one is a passenger train.' },
  { mark: 'iv', text: 'Derailment of any train carrying passengers or part of such a train.' },
  { mark: 'v', text: 'Train wrecking or a attempted train wrecking involving passenger train' },
  { mark: 'vi', text: 'Fire in passenger train.' },
  { mark: 'vii', text: 'Passenger train running into road traffic at level crossing gates.' },
  {
    mark: 'viii',
    text: 'Passenger train running over obstruction placed on the line, other than those stated in clause (iii )and (vii) above.',
  },
  {
    mark: 'ix',
    text: 'Landslides or breaches by rain or flood which cause the interruption to any important through line of communication for at least 24 hours.',
  },
  {
    mark: 'x',
    text: 'Any other categories of accidents included in the Tables 1 to 3, but not covered above, and attended with loss of human life or with grievous hurt as defined in Section 320 of Indian Penal code or with serious injury to Railway property.',
  },
]

const table1: Item[] = [
  {
    mark: '🚆',
    text: 'Includes the number and outcome of train accidents on open lines.',
    lines: [
      'Train accidents: collisions, derailments, fires (including explosions), and accidents at level crossings.',
      'Note: Collisions between trains and push trollies are not included here; they are shown under item No.6 of Table 3.',
    ],
  },
  {
    mark: '🛤️',
    text: 'Derailments: Data should be given separately for derailments in mid-sections and within station limits.',
    lines: [
      'Train wrecking: Serious damage or derailments due to willful obstruction/tampering should be shown under 2.01A(d), 2.01B(d), 2.02A(d), 2.02B(d).',
      'No sabotage: If no intention of sabotage, report under 2.01A(b), 2.01B(b), 2.02A(b), 2.02B(b).',
    ],
  },
  {
    mark: '🔥',
    text: 'Fire in trains: Include all cases resulting in death, injury, or property damage of ₹50,000 and above up to ₹2 crore.',
    lines: ["Below ₹50,000:Accounted for under 'Miscellaneous accidents' in Table 3."],
  },
  {
    mark: '🚉',
    text: "Fire cases reporting: Report separately for 'passenger and mixed trains', 'EMU stock', and 'other trains'.",
    lines: [
      'EMU stock: Only log cases where fire spreads to passenger compartments. If confined to low/high tension compartment, treat as fire in electric/diesel engines (item 1.05, Table 2).',
    ],
  },
  {
    mark: '🚦',
    text: 'Level crossing accidents: Include trains running into road traffic and/or road traffic running into trains at level crossings.',
    lines: ['Separate figures: Provide for manned and unmanned level crossings, for both passenger and other trains.'],
  },
]

const table2: Item[] = [
  {
    mark: '🚆',
    text: 'Failures are classified as: rolling stock, permanent way, electric overhead equipment, and signalling apparatus failures.',
  },
  {
    mark: '⏱️',
    text: 'Engine failures are split into two categories:',
    points: [
      { mark: '•', text: 'Time failures: Engine fails on train causing delay of one hour or more.' },
      { mark: '•', text: 'Other failures: Excludes failures of shunting engines in yards.' },
    ],
  },
  { mark: '🔌', text: 'Failures of diesel and electric locomotives must be shown separately.' },
  {
    mark: '🔥',
    text: 'Failures due to fire in diesel and electric locomotives should be reported under item 1.05 of this Table.',
  },
  {
    mark: 'i',
    text: 'The cases of failure occurring in yards, except those on the running lines, should be excluded while reporting the cases of failure of Permanent Way against items 6.01, 6.02 and 6.03. Similarly the cases of rail fractures detected by Permanent Way staff should be excluded while reporting the cases of broken rails against item 6.04.',
  },
  {
    mark: 'ii',
    text: "The case of 'non-statistical engine failures' shall be reported separately for diesel and electric engines against item No.5 of this table. For reckoning a non-statistical engine failure, the following conditions and circumstances should be observed:",
  },
  {
    mark: 'iii',
    text: 'Loco going under repair at the end of its trip at out-station/terminal yard/shed and not being available for the return trip.',
  },
  {
    mark: 'iv',
    text: 'Failures on locos booked on trial after heavy schedules or change of major components like turbo etc., while working loads.',
  },
  {
    mark: 'v',
    text: 'Failures of locos which are overdue by more than 24 hours, particularly if the components that fail need attention during the schedule.',
  },
  {
    mark: 'vi',
    text: 'Cases of heavy time losses (more than 60 minutes) on the run as a result of inclement weather.',
  },
  {
    mark: 'vii',
    text: 'Cases of heavy time losses (more than 60 minutes) due to overload (load being more than specified).',
  },
]

const table3: Item[] = [
  { mark: 'i', text: 'Trains running over cattle on the line but not derailed.' },
  { mark: 'ii', text: 'Attempted train wrecking.' },
  {
    mark: 'iii',
    text: 'Trains running over obstructions but not derailed (which are not covered under the above circumstances or under the train accidents at level crossings)',
  },
  { mark: 'iv', text: 'Passenger trains running in wrong directions trail through points but not derailed.' },
  { mark: 'v', text: 'Fires including explosions in trains when the amount of damage is less than 50,000/-.' },
  {
    mark: 'vi',
    text: 'The collisions and derailments between light engines or/and vehicles or/and wagons or those between light engines and push trolleys.',
  },
]

const table5: Item[] = [
  {
    mark: '🚫',
    text: 'Includes the number of persons killed or injured by accidents on open railway lines not covered under Table 1 to 4, i.e., accidents where the movement of vehicles was not involved.',
  },
  {
    mark: '💧',
    text: 'Excludes casualties from causes unconnected with railway working, such as:',
    points: [
      { mark: '🛌', text: 'Death of passengers in carriages or at stations from natural causes' },
      { mark: '🕳️', text: 'Falling into wells or drowning in wells/ponds within station limits' },
      { mark: '🤕', text: "Slight abrasions or bruises incidental to a person's ordinary duties" },
    ],
  },
]

const table6: Item[] = [
  { mark: 'i', text: 'in railway workshops; or' },
  { mark: 'ii', text: 'on new works not opened for traffic; or' },
  { mark: 'iii', text: 'on lines under construction; or' },
  { mark: 'iv', text: 'on lines not used for the public carriage of passengers, animals or goods; or' },
  { mark: 'v', text: 'to steamers or flats working in connection with railways.' },
]

export default function AccidentReturnsPage() {
  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10 text-slate-800 sm:px-6">
      <div className="mx-auto max-w-4xl">
        <Link href="/topics/accident-manual" className="text-sm font-semibold text-sky-700 hover:text-sky-800">
          Accident Manual
        </Link>

        <header className="mt-4 rounded-2xl bg-linear-to-r from-teal-600 via-cyan-600 to-sky-600 px-6 py-7 shadow-md sm:px-8">
          <h1 className="text-2xl font-bold leading-snug text-white sm:text-3xl">Accident Returns</h1>
        </header>

        <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <Items items={returns} color={colors[0]} />
        </section>

        <section className="mt-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <p className="text-[15px] font-semibold leading-7 text-sky-800">
            Accidents to be included for the purpose of these statistics are:
          </p>
          <Items items={included} color={colors[1]} />
        </section>

        <section className="mt-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <div className="flex items-start gap-3">
            <Badge mark="423.1" color={colors[2]} />
            <div className="min-w-0">
              <p className="text-[15px] font-semibold leading-7 text-slate-900">
                For guidance in the matter of compilation of Tables, the following general instructions are given:
              </p>
              <Items items={guidance} color={colors[2]} />
            </div>
          </div>
        </section>

        <Block title="Table 1: Train Accidents on Open Lines" color="text-rose-700">
          <Items items={table1} color={colors[3]} />
        </Block>

        <Block title="Table 2: Failure of Railway Equipment" color="text-indigo-700">
          <Items items={table2} color={colors[4]} />
        </Block>

        <Block title="Table 3: Miscellaneous Accidents" color="text-emerald-700">
          <p className="mt-2 text-[15px] leading-7">
            Miscellaneous accidents include the following category of accidents to trains in addition to other
            accidents not involving trains:
          </p>
          <Items items={table3} color={colors[5]} />
        </Block>

        <Block title="Table 4: Casualties by Movement of Trains" color="text-amber-700">
          <p className="mt-2 text-[15px] leading-7">
            Shall include the number of persons killed and injured by the movement of trains and railway vehicles (on
            open lines) exclusive of accidents covered by Table 1 to 3, in three parts namely I. Passengers, II.
            Railway Employees and III. Others.
          </p>
        </Block>

        <Block title="Table 5: Other Accidents on Open Lines" color="text-violet-700">
          <Items items={table5} color={colors[6]} />
          <p className="mt-4 text-[15px] leading-7">Such accidents should not be included in Table 5 or these returns.</p>
        </Block>

        <Block title="Table 6: Accidents in Special Areas" color="text-cyan-800">
          <p className="mt-2 text-[15px] leading-7">Shall include the following type of accidents:</p>
          <Items items={table6} color={colors[7]} />
        </Block>

        <Block title="Table 7: Railway Employee Accidents" color="text-orange-700">
          <p className="mt-2 text-[15px] leading-7">
            Shall include the number of railway employees killed or injured due to accidents occurred during shunting
            of vehicles or engines and other accidents (included in Table 4) under various causes. The total of items 1
            to 5 of this table should tally with the number of casualties to railway servants given in Table No.4.
          </p>
        </Block>
      </div>
    </div>
  )
}
