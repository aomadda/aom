import Link from 'next/link'

export const metadata = {
  title: 'Ex-Gratia for Accidents Relief to Passengers Involved in Train Accidents | AOM Adda',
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
            {item.text ? <p className="text-[15px] leading-7">{item.text}</p> : null}
            {item.lines?.map((line) => (
              <p key={line} className="mt-2 text-[15px] leading-7">
                {line}
              </p>
            ))}
            {item.points ? <Items items={item.points} color={color} /> : null}
          </div>
        </li>
      ))}
    </ol>
  )
}

function Lines({ lines }: { lines: string[] }) {
  return (
    <ul className="mt-3 space-y-2">
      {lines.map((line) => (
        <li key={line} className="flex items-start gap-2">
          <span className="mt-2.5 h-2 w-2 shrink-0 rounded-full bg-rose-500" />
          <p className="text-[15px] leading-7">{line}</p>
        </li>
      ))}
    </ul>
  )
}

const deathCases: Item[] = [
  { mark: 'i', text: 'Death in case of Accident: ₹50,000/-' },
  { mark: 'ii', text: 'Death in case of untoward incident: ₹15,000/-' },
]

const notes: Item[] = [
  {
    mark: '🔹',
    text: 'Ex-gratia payments are exclusively for passengers who are grievously injured in train accidents or untoward incidents, as defined under Section 123, read with Section 124/124-A, of the Railway Act, 1989.',
  },
  {
    mark: '🔹',
    text: 'For treatment as an indoor patient beyond 30 days, certification by a Railway Doctor is required for further ex-gratia payments (up to the remaining 11 months). If treatment is taken in a non-Railway hospital, it must still be certified by a Railway Doctor.',
  },
  {
    mark: '🔹',
    text: "Sr. Divisional Medical Officers must monitor injured persons receiving treatment outside Railway hospitals. Sr.DCM/DCMshould coordinate with Sr.DMO to arrange ex-gratia payments as per the prescribed schedule, ensuring delivery at the injured person's doorstep and minimizing inconvenience.",
  },
]

const trainAccidentPay: Item[] = [
  { mark: '💀', text: 'Death: ₹50,000/- by cash, and the remaining announced amount by cheque.' },
  { mark: '🤕', text: 'Grievous Injury: ₹25,000/- by cash, and the remaining announced amount by cheque.' },
  { mark: '🩹', text: 'Simple Injury: ₹5,000/- by cash, and the remaining announced amount by cheque.' },
]

const untowardPay: Item[] = [
  { mark: '💀', text: 'Death: ₹15,000/- by cash, and the remaining announced amount by cheque.' },
  { mark: '🤕', text: 'Grievous Injury: ₹5,000/- by cash, and the remaining announced amount by cheque.' },
  { mark: '🩹', text: 'Simple Injury: ₹500/- by cash, and the remaining announced amount by cheque.' },
]

const levelCrossingPay: Item[] = [
  { mark: '💀', text: 'Death: ₹50,000/- by cash, and the remaining announced amount by cheque.' },
  { mark: '🤕', text: 'Grievous Injury: ₹25,000/- by cash, and the remaining announced amount by cheque.' },
  { mark: '🩹', text: 'Simple Injury: ₹5,000/- by cash, and the remaining announced amount by cheque.' },
]

const roadUserPay: Item[] = [
  { mark: '💀', text: 'Death: ₹50,000/-' },
  { mark: '🤕', text: 'Grievous Injury: ₹25,000/-' },
  { mark: '🩹', text: 'Simple Injury: ₹5,000/-' },
]

const further: Item[] = [
  { mark: '🩹', text: 'Simple Injuries (Train Accident): ₹5,000/-' },
  { mark: '🩹', text: 'Simple Injuries (Untoward Incident): ₹500/-' },
  {
    mark: '⛔',
    text: 'No ex-gratia payment is admissible to trespassers, persons falling from trains, persons electrocuted by OHE, and road users at unmanned level crossings (UMLC).',
  },
]

const afterRoad: Item[] = [
  {
    mark: '⚖️',
    text: 'For road users injured at manned level crossings, such ex-gratia payments will be adjusted against compensation if awarded by a Court of Law under the law of Torts.',
  },
  {
    mark: '👷‍♂️',
    text: 'Ex-gratia payments are also admissible to railway servants killed or injured while on duty by a moving train (e.g., gangmen accidentally run over while working on track).',
  },
  {
    mark: '📝',
    text: 'Payments should preferably be sanctioned and arranged on the spot by a Senior Scale or higher Officer nominated by the General Manager, after reasonable on-the-spot enquiry and ensuring immediate medical needs of the injured.',
  },
  {
    mark: '📝',
    text: 'Ex-gratia payments (except for road users at manned level crossings) are not to be considered during the settlement of formal compensation claims.',
  },
  {
    mark: '🏨',
    text: 'Relatives of the deceased may be allowed to use waiting rooms and/or retiring rooms at junction stations, free of charge, if necessary and without inconvenience to other passengers.',
  },
  { mark: '💸', text: 'Withdrawal of money from station earnings is permitted for making ex-gratia payments.' },
  {
    mark: '📂',
    text: 'Allocation: Ex-gratia payments are to be charged to G–1502–Other Compensation (Demand No.9).',
    lines: ['Drawal: Amounts should be drawn using Station Pay Orders (Form No. Com. 480/B/A/Rev.55).'],
  },
]

const reportItems: Item[] = [
  { mark: '🔹', text: 'Full accident details' },
  { mark: '🔹', text: 'Names & addresses of injured/deceased' },
  { mark: '🔹', text: 'Amounts paid as ex-gratia' },
  { mark: '🔹', text: 'Names, addresses, and relationship of payees' },
  {
    mark: '🔹',
    text: 'Certification that payments were made to deserving persons of limited means, with the name and designation of the officer who made the payment',
  },
]

export default function ExGratiaForAccidentsReliefPage() {
  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10 text-slate-800 sm:px-6">
      <div className="mx-auto max-w-4xl">
        <Link href="/topics/accident-manual" className="text-sm font-semibold text-sky-700 hover:text-sky-800">
          Accident Manual
        </Link>

        <header className="mt-4 rounded-2xl bg-linear-to-r from-emerald-600 via-teal-600 to-cyan-600 px-6 py-7 shadow-md sm:px-8">
          <h1 className="text-2xl font-bold leading-snug text-white sm:text-3xl">
            Ex-Gratia for Accidents Relief to Passengers Involved in Train Accidents
          </h1>
        </header>

        <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <div className="flex items-start gap-3">
            <Badge mark="📋" color={colors[1]} />
            <p className="text-[15px] leading-7">
              The amount of Ex-gratia relief payable to Bonafide passengers involved in train accidents/untoward
              incidents should be as under:
            </p>
          </div>
        </section>

        <section className="mt-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <div className="flex items-start gap-3">
            <Badge mark="💀" color={colors[0]} />
            <div className="min-w-0">
              <div className="flex items-start gap-3">
                <Badge mark="a" color={colors[0]} />
                <p className="text-[15px] font-semibold leading-7 text-slate-900">Death Cases</p>
              </div>
              <Items items={deathCases} color={colors[0]} />
            </div>
          </div>
        </section>

        <section className="mt-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <div className="flex items-start gap-3">
            <Badge mark="🏥" color={colors[2]} />
            <div className="min-w-0">
              <div className="flex items-start gap-3">
                <Badge mark="b" color={colors[2]} />
                <p className="text-[15px] font-semibold leading-7 text-slate-900">Grievous Injury Cases</p>
              </div>
              <p className="mt-3 text-[15px] leading-7">
                The rate and conditions for payment of Ex.Gratia relief in case of grievously injured passengers who
                are hospitalized in case of train accidents and untoward incidents as defined under section 123, read
                with section 124/124-A of the Railway Act, 1989 as follows:-
              </p>
              <p className="mt-4 text-[15px] font-semibold leading-7 text-emerald-800">In case of Train Accident</p>
              <Lines
                lines={[
                  '₹25,000/- lump sum for hospitalization up to 30 days to take care of initial expenses.',
                  'Thereafter ₹300/- per day be released at the end of every 10 day period or discharge, whichever is earlier',
                  '₹1,000/- per week or part thereof of the period for indoor treatment up to further six months of hospitalization.',
                ]}
              />
              <p className="mt-4 text-[15px] font-semibold leading-7 text-teal-800">In case of Untoward Incident</p>
              <Lines
                lines={[
                  '₹5,000/- up to 30 days of hospitalization.',
                  '₹500/- per week or part thereof the period for indoor treatment up to further five months of hospitalization.',
                ]}
              />
            </div>
          </div>
        </section>

        <section className="mt-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <div className="flex items-start gap-3">
            <Badge mark="⏰" color={colors[3]} />
            <p className="text-[15px] leading-7">
              The maximum period for which ex-gratia is payable to the grievously injured passenger will be 12 months
            </p>
          </div>
        </section>

        <section className="mt-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <div className="flex items-start gap-3">
            <Badge mark="📝" color={colors[4]} />
            <div className="min-w-0">
              <p className="text-[15px] font-semibold leading-7 text-slate-900">Important Notes</p>
              <Items items={notes} color={colors[4]} />
            </div>
          </div>
        </section>

        <section className="mt-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <div className="flex items-start gap-3">
            <Badge mark="✨" color={colors[5]} />
            <div className="min-w-0">
              <p className="text-[15px] font-semibold leading-7 text-slate-900">
                Enhanced Ex-Gratia by Ministry of Railways
              </p>
              <p className="mt-2 text-[15px] leading-7">
                When the Ministry of Railways announces enhanced ex-gratia as a special case under discretionary
                powers, the amount equivalent to the normal rate of ex-gratia for death or injury (in train accidents,
                untoward incidents, or manned level crossing accidents due to railway’s prima facie liability) is to be
                paid in cash. The remaining portion of the enhanced ex-gratia is to be paid by account payee cheque.
              </p>
              <p className="mt-4 text-[15px] font-semibold leading-7 text-rose-800">
                For Train Accidents (Section 124 of the Act):
              </p>
              <Items items={trainAccidentPay} color={colors[0]} />
              <p className="mt-4 text-[15px] font-semibold leading-7 text-sky-800">
                For Untoward Incidents (Section 124A of the Act):
              </p>
              <Items items={untowardPay} color={colors[1]} />
              <p className="mt-4 text-[15px] font-semibold leading-7 text-amber-800">
                For Accidents at Manned Level Crossings (Railway’s Prima Facie Liability):
              </p>
              <Items items={levelCrossingPay} color={colors[3]} />
            </div>
          </div>
        </section>

        <section className="mt-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <p className="text-[15px] font-semibold leading-7 text-slate-900">Additional Ex-Gratia Payment Provisions</p>
          <Items items={further} color={colors[6]} />
          <p className="mt-4 text-[15px] font-semibold leading-7 text-violet-800">
            Ex-Gratia for Road Users (Manned Level Crossing, Railway’s Prima Facie Liability):
          </p>
          <Items items={roadUserPay} color={colors[7]} />
          <Items items={afterRoad} color={colors[8]} />
        </section>

        <section className="mt-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <div className="flex items-start gap-3">
            <Badge mark="👤" color={colors[9]} />
            <div className="min-w-0">
              <p className="text-[15px] font-semibold leading-7 text-slate-900">Authority to Grant Ex-gratia Relief:</p>
              <div className="mt-3 overflow-x-auto rounded-xl border border-slate-200">
                <table className="w-full min-w-[420px] border-collapse text-left">
                  <thead>
                    <tr className="bg-linear-to-r from-emerald-600 to-teal-600 text-white">
                      <th className="px-4 py-3 text-sm font-semibold">Designation</th>
                      <th className="px-4 py-3 text-sm font-semibold">Area</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="px-4 py-3 text-[15px] leading-7">DRM & Sr.DCM</td>
                      <td className="px-4 py-3 text-[15px] leading-7">Their respective Divisions</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p className="mt-4 text-[15px] leading-7">
                In emergencies, the DRM may nominate a Senior Scale Officer present at the site to make ex-gratia
                payments for a particular accident.
              </p>
            </div>
          </div>
        </section>

        <section className="mt-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <div className="flex items-start gap-3">
            <Badge mark="📑" color={colors[1]} />
            <div className="min-w-0">
              <p className="text-[15px] leading-7">
                Reporting: After payments, the concerned DRM must submit a detailed report to the Divisional Accounts
                Officer, including original payee receipts. Copies should be sent to FA & CAO (Headquarters Expenditure
                Section) Secunderabad and Chief Commercial Manager (Claims Branch) Secunderabad.
              </p>
              <p className="mt-4 text-[15px] font-semibold leading-7 text-slate-900">The report must include:</p>
              <Items items={reportItems} color={colors[2]} />
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}
