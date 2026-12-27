import Link from 'next/link'
import type { ReactNode } from 'react'

export const metadata = {
  title: 'Joining Time | AOM Adda',
}

const markerTone = {
  rose: 'bg-rose-600 text-white',
  sky: 'bg-sky-600 text-white',
  violet: 'bg-violet-600 text-white',
  emerald: 'bg-emerald-600 text-white',
  amber: 'bg-amber-600 text-white',
  cyan: 'bg-cyan-700 text-white',
  orange: 'bg-orange-600 text-white',
  indigo: 'bg-indigo-600 text-white',
  teal: 'bg-teal-700 text-white',
  fuchsia: 'bg-fuchsia-700 text-white',
} as const

type Tone = keyof typeof markerTone

const lineTone: Record<Tone, string> = {
  rose: 'bg-rose-400/35',
  sky: 'bg-sky-400/35',
  violet: 'bg-violet-400/35',
  emerald: 'bg-emerald-400/35',
  amber: 'bg-amber-400/35',
  cyan: 'bg-cyan-400/35',
  orange: 'bg-orange-400/35',
  indigo: 'bg-indigo-400/35',
  teal: 'bg-teal-400/35',
  fuchsia: 'bg-fuchsia-400/35',
}

const headingTone: Record<Tone, string> = {
  rose: 'text-rose-800',
  sky: 'text-sky-800',
  violet: 'text-violet-800',
  emerald: 'text-emerald-800',
  amber: 'text-amber-800',
  cyan: 'text-cyan-800',
  orange: 'text-orange-800',
  indigo: 'text-indigo-800',
  teal: 'text-teal-800',
  fuchsia: 'text-fuchsia-800',
}

function ListMark({
  label,
  tone,
  connect = false,
  wide = false,
}: {
  label: string
  tone: Tone
  connect?: boolean
  wide?: boolean
}) {
  return (
    <div className={`relative flex shrink-0 justify-center ${wide ? 'w-16' : 'w-14'}`}>
      {connect ? <span className={`absolute top-10 bottom-0 w-px ${lineTone[tone]}`} aria-hidden /> : null}
      <span
        className={`relative z-10 inline-flex h-9 items-center justify-center rounded-full px-2.5 text-[11px] font-extrabold tracking-tight shadow-md ring-1 ${wide ? 'min-w-14' : 'min-w-12'} ${markerTone[tone]}`}
      >
        {label}
      </span>
    </div>
  )
}

function StepList({
  items,
  tone,
  numbered = true,
}: {
  items: ReactNode[]
  tone: Tone
  numbered?: boolean
}) {
  return (
    <ol className="mt-3">
      {items.map((item, index) => (
        <li key={index} className="flex gap-3 pb-3 last:pb-0 sm:gap-4">
          <ListMark
            label={numbered ? String(index + 1) : '•'}
            tone={tone}
            connect={index < items.length - 1}
          />
          <div className="min-w-0 flex-1 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-[15px] leading-7 text-slate-800">
            {item}
          </div>
        </li>
      ))}
    </ol>
  )
}

function NumberedSteps({
  items,
  tone,
}: {
  items: { mark: string; text: ReactNode }[]
  tone: Tone
}) {
  return (
    <ol className="mt-3">
      {items.map((item, index) => (
        <li key={item.mark} className="flex gap-3 pb-3 last:pb-0 sm:gap-4">
          <ListMark label={item.mark} tone={tone} connect={index < items.length - 1} wide />
          <div className="min-w-0 flex-1 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-[15px] leading-7 text-slate-800">
            {item.text}
          </div>
        </li>
      ))}
    </ol>
  )
}

function Callout({
  label,
  children,
  tone = 'amber',
}: {
  label: string
  children: ReactNode
  tone?: Tone
}) {
  const styles = {
    amber: 'border-amber-200 bg-amber-50 text-amber-900',
    rose: 'border-rose-200 bg-rose-50 text-rose-900',
    sky: 'border-sky-200 bg-sky-50 text-sky-900',
    emerald: 'border-emerald-200 bg-emerald-50 text-emerald-900',
    violet: 'border-violet-200 bg-violet-50 text-violet-900',
    cyan: 'border-cyan-200 bg-cyan-50 text-cyan-900',
    orange: 'border-orange-200 bg-orange-50 text-orange-900',
    indigo: 'border-indigo-200 bg-indigo-50 text-indigo-900',
    teal: 'border-teal-200 bg-teal-50 text-teal-900',
    fuchsia: 'border-fuchsia-200 bg-fuchsia-50 text-fuchsia-900',
  }[tone]

  return (
    <div className={`mt-4 rounded-2xl border px-4 py-3 text-[15px] leading-7 ${styles}`}>
      <p className="font-semibold">{label}</p>
      <div className="mt-1 text-slate-800">{children}</div>
    </div>
  )
}

function DataTable({
  headers,
  rows,
}: {
  headers: string[]
  rows: string[][]
}) {
  return (
    <div className="mt-3 overflow-x-auto rounded-xl border border-slate-200">
      <table className="w-full border-collapse text-left text-sm">
        <thead>
          <tr className="bg-linear-to-r from-sky-600 via-indigo-600 to-violet-600 text-white">
            {headers.map((header) => (
              <th key={header} className="px-3 py-3 font-semibold sm:px-4">
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="text-[15px] leading-7">
          {rows.map((row, index) => (
            <tr key={row.join('-')} className={index % 2 === 1 ? 'bg-slate-50' : 'bg-white'}>
              {row.map((cell, cellIndex) => (
                <td
                  key={`${row[0]}-${cellIndex}`}
                  className={`px-3 py-3 sm:px-4 ${cellIndex === 0 ? 'font-medium text-sky-800' : 'border-l border-slate-200'} ${
                    cell === 'Yes' ? 'font-semibold text-emerald-700' : ''
                  } ${cell === 'No' ? 'font-semibold text-rose-700' : ''}`}
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

function Formula({ children }: { children: ReactNode }) {
  return (
    <div className="mt-3 rounded-2xl border border-indigo-200 bg-indigo-50 px-4 py-4 text-center">
      <p className="text-lg font-bold tracking-tight text-slate-900 sm:text-xl">{children}</p>
    </div>
  )
}

function Card({ children }: { children: ReactNode }) {
  return <section className="mt-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">{children}</section>
}

function H2({ children, tone }: { children: ReactNode; tone: Tone }) {
  return <h2 className={`text-[15px] font-semibold leading-7 sm:text-base ${headingTone[tone]}`}>{children}</h2>
}

function H3({ children, tone }: { children: ReactNode; tone: Tone }) {
  return <h3 className={`mt-5 text-[15px] font-semibold leading-7 ${headingTone[tone]}`}>{children}</h3>
}

function P({ children }: { children: ReactNode }) {
  return <p className="mt-3 text-[15px] leading-7 text-slate-800">{children}</p>
}

const paraIndex = [
  ['1101', 'Extent of application'],
  ['1102', 'Temporary transfer'],
  ['1103', 'Discharge for appointment at another station'],
  ['1104', 'First appointment'],
  ['1105', 'Commencement of joining time'],
  ['1106', 'Time and place from which joining time is calculated'],
  ['1107', 'Joining within the same station'],
  ['1108', 'Joining time on transfer'],
  ['1109', 'Extension of joining time'],
  ['1110', 'Crediting unutilised joining time to leave account'],
  ['1111', 'Combination with vacation'],
  ['1112', 'Modification of transfer orders'],
  ['1113', 'Joining time pay and allowances'],
  ['1114', 'Deputation outside Railways'],
  ['1115', 'Deputation to Railways'],
]

const JoiningTime = () => {
  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10 text-slate-800 sm:px-6">
      <div className="mx-auto max-w-4xl">
        <Link href="/topics/establishment-rules" className="text-sm font-semibold text-sky-700 hover:text-sky-800">
          Establishment rules
        </Link>

        <header className="mt-4 rounded-2xl bg-linear-to-r from-sky-600 via-indigo-600 to-violet-600 px-6 py-7 shadow-md sm:px-8">
          <h1 className="text-2xl font-bold leading-snug text-white sm:text-3xl">Joining Time</h1>
        </header>

        <Card>
          <P>
            Joining Time Rules in Indian Railways govern the period of time permitted to a railway servant to join a
            new post when transferred or appointed under circumstances covered by the rules.
          </P>
          <H3 tone="sky">The rules are important for understanding:</H3>
          <StepList
            tone="sky"
            items={[
              'Transfer from one station to another.',
              'Joining time admissible on transfer.',
              'Calculation of joining time based on distance.',
              'Transfer involving change of headquarters.',
              'Joining time when travelling by road, rail or other modes.',
              'Extension of joining time and treatment of excess absence.',
              'Relinquishment of charge, joining of duty and leave-related situations.',
            ]}
          />
          <Callout label="Important:" tone="sky">
            The rules should be read with the applicable Indian Railway Establishment Code, Fundamental Rules (FR),
            Supplementary Rules (SR) and Railway Board instructions. Some joining-time provisions have been amended or
            clarified through subsequent orders, so the latest applicable text should be verified before using a rule
            number in an official decision.
          </Callout>
        </Card>

        <Card>
          <H2 tone="indigo">1. Official source and rule structure</H2>
          <P>
            The official Indian Railways Establishment Code, Volume I, Chapter XI contains 15 paragraphs, numbered 1101
            to 1115.
          </P>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <div className="rounded-2xl border border-indigo-200 bg-indigo-50 px-4 py-3">
              <p className="text-xs font-bold tracking-wide text-indigo-800 uppercase">Primary reference</p>
              <p className="mt-1 text-[15px] leading-7">Indian Railways Official Establishment Code – Chapter XI.</p>
            </div>
            <div className="rounded-2xl border border-violet-200 bg-violet-50 px-4 py-3">
              <p className="text-xs font-bold tracking-wide text-violet-800 uppercase">Supplementary instructions</p>
              <p className="mt-1 text-[15px] leading-7">Railway Board Master Circular No. 6, RBE No. 137/2019.</p>
            </div>
          </div>
          <DataTable headers={['Para.', 'Topic']} rows={paraIndex} />
        </Card>

        <Card>
          <H2 tone="violet">2. Detailed explanation of each rule</H2>
        </Card>

        <Card>
          <H2 tone="rose">Para 1101 – Extent of application</H2>
          <P>
            Joining Time is granted to a Railway servant who is transferred in public interest to enable him to join the
            new post, either at the same station or at a new station.
          </P>
          <H3 tone="rose">Main purpose:</H3>
          <StepList
            tone="rose"
            items={[
              'To provide reasonable time to travel to the new headquarters.',
              'To allow preparation and shifting of personal belongings and family where necessary.',
              'To facilitate joining the new post without treating the admissible period as leave.',
            ]}
          />
          <Callout label="Exam trap:" tone="rose">
            Joining Time is not an automatic entitlement for every kind of transfer. Railway Board instructions
            specifically exclude transfers made at the employee&apos;s own request from Joining Time entitlement under
            the normal transfer rules. pbtpj.in+1
          </Callout>
        </Card>

        <Card>
          <H2 tone="amber">Para 1102 – Temporary transfer</H2>
          <P>No Joining Time is admissible in the case of temporary transfer for a period not exceeding 180 days.</P>
          <P>Only actual transit time, as admissible in the case of a journey on tour, is allowed.</P>
          <H3 tone="amber">Example:</H3>
          <P>A Railway servant is temporarily transferred from Warangal to Hyderabad for 90 days.</P>
          <StepList
            tone="amber"
            items={[
              'He does not get normal Joining Time under this provision.',
              'Actual journey transit time may be admissible.',
              'His temporary transfer benefits are governed by the applicable rules and orders.',
            ]}
          />
          <Callout label="Exam point:" tone="amber">
            Temporary transfer ≤ 180 days → No normal Joining Time; actual transit time only.
          </Callout>
        </Card>

        <Card>
          <H2 tone="emerald">Para 1103 – Discharge for taking appointment at another station</H2>
          <P>
            This provision applies to Railway servants discharged due to reduction of establishment from one Railway
            office and appointed to another Railway office.
          </P>
          <P>Two situations are covered:</P>
          <div className="mt-4 rounded-2xl border border-emerald-200 bg-emerald-50/60 p-4">
            <div className="flex items-start gap-3">
              <ListMark label="1" tone="emerald" />
              <div className="min-w-0 flex-1">
                <p className="text-[15px] font-semibold leading-7 text-emerald-800">
                  Situation 1: Appointment order received before discharge
                </p>
                <p className="mt-2 text-[15px] leading-7">
                  If appointment orders for the new post are received while the employee is still working in the old
                  post, he is entitled to Joining Time under the rules.
                </p>
              </div>
            </div>
          </div>
          <div className="mt-3 rounded-2xl border border-teal-200 bg-teal-50/60 p-4">
            <div className="flex items-start gap-3">
              <ListMark label="2" tone="teal" />
              <div className="min-w-0 flex-1">
                <p className="text-[15px] font-semibold leading-7 text-teal-800">Situation 2: Appointment after discharge</p>
                <p className="mt-2 text-[15px] leading-7">
                  The period of break may be converted into Joining Time without pay by the Head of Department,
                  provided:
                </p>
                <StepList
                  tone="teal"
                  items={[
                    'The break does not exceed 30 days.',
                    'The employee has rendered at least 3 years of continuous service on the date of discharge.',
                  ]}
                />
              </div>
            </div>
          </div>
          <Callout label="Exam trap:" tone="emerald">
            30 days maximum break and 3 years minimum continuous service.
          </Callout>
        </Card>

        <Card>
          <H2 tone="sky">Para 1104 – First appointment</H2>
          <P>
            This applies to appointments to Railway posts through competitive examinations and/or interviews open to
            Railway servants and others.
          </P>
          <H3 tone="sky">The following are entitled to Joining Time under the rules:</H3>
          <StepList
            tone="sky"
            items={[
              'Serving Railway employees.',
              'Permanent or provisionally permanent Central Government employees.',
              'Permanent or provisionally permanent State Government employees.',
            ]}
          />
          <P>
            Temporary Railway employees who have not completed 3 years of regular continuous service are also entitled
            to Joining Time, but not to Joining Time Pay.
          </P>
          <Callout label="Exam trap:" tone="sky">
            <DataTable
              headers={['Category', 'Joining Time', 'Joining Time Pay']}
              rows={[
                ['Eligible serving Railway servant', 'Yes', 'As admissible'],
                ['Eligible permanent Central/State Govt. employee', 'Yes', 'As admissible'],
                ["Temporary Railway servant with less than 3 years' service", 'Yes', 'No'],
              ]}
            />
          </Callout>
        </Card>

        <Card>
          <H2 tone="violet">Para 1105 – Commencement of Joining Time</H2>
          <P>
            Joining Time commences from the date of relinquishment of charge of the old post, depending on the time at
            which charge is handed over.
          </P>
          <DataTable
            headers={['Relinquishment of charge', 'Commencement']}
            rows={[
              ['Forenoon', 'Same date'],
              ['Afternoon', 'Following date'],
            ]}
          />
          <H3 tone="violet">Example:</H3>
          <StepList
            tone="violet"
            items={[
              'Employee relieved at 11:00 hrs on 10 January → Joining Time starts on 10 January.',
              'Employee relieved at 15:00 hrs on 10 January → Joining Time starts on 11 January.',
            ]}
          />
          <Callout label="Exam trap:" tone="violet">
            The commencement is based on relinquishment of charge, not necessarily the date on which the transfer order
            was issued or received.
          </Callout>
        </Card>

        <Card>
          <H2 tone="cyan">Para 1106 – Time and place from which Joining Time is calculated</H2>
          <P>Joining Time is calculated from the employee&apos;s old headquarters in all cases.</P>
          <H3 tone="cyan">This includes situations where:</H3>
          <NumberedSteps
            tone="cyan"
            items={[
              { mark: '1', text: 'Transfer orders are received at a place other than the old headquarters.' },
              { mark: '2', text: 'Charge of the old post is handed over at a place other than the old headquarters.' },
              { mark: '3', text: 'An employee is on tour and his headquarters is changed to the tour station.' },
              { mark: '4', text: 'A temporary transfer is converted into permanent transfer.' },
            ]}
          />
          <Callout label="Important principle:" tone="sky">
            The place where the employee physically receives the transfer order or hands over charge does not
            automatically become the starting point for calculating the admissible Joining Time.
          </Callout>
        </Card>

        <Card>
          <H2 tone="orange">Para 1107 – Joining within the same station</H2>
          <P>Not more than one day&apos;s Joining Time is allowed when:</P>
          <StepList
            tone="orange"
            items={[
              'The employee joins a new post within the same station; or',
              'The transfer does not involve a change of residence from one station to another.',
            ]}
          />
          <P>
            For this purpose, the expression &quot;same station&quot; includes the area falling within the jurisdiction
            of the municipality or corporation, including contiguous suburban municipalities, notified areas and
            cantonments.
          </P>
          <Callout label="Exam trap:" tone="amber">
            Same station does not necessarily mean the same railway station building or railway premises. It refers to
            the applicable municipal or local geographical definition.
          </Callout>
        </Card>

        <Card>
          <H2 tone="indigo">Para 1108 – Joining Time on transfer</H2>
          <P>This is one of the most important paragraphs for departmental examinations.</P>
          <P>
            Where transfer involves a change of station and change of residence, Joining Time is allowed with reference
            to the distance between the old and new headquarters by the direct route and ordinary modes of travel.
          </P>
          <H3 tone="indigo">The basic schedule in IREC Para 1108 is:</H3>
          <DataTable
            headers={['Distance between old and new headquarters', 'Joining Time']}
            rows={[
              ['1,000 km or less', '10 days'],
              ['More than 1,000 km', '12 days'],
              ['More than 2,000 km', '15 days'],
              ['Travel by air', 'Maximum 12 days'],
            ]}
          />
          <P>
            The distance brackets are interpreted as the commonly applied schedule under the Joining Time Master
            Circular. Confirm the applicable official schedule and amendments before using it for an actual transfer
            calculation. Indian Railways+1
          </P>
          <H3 tone="indigo">Distance calculation:</H3>
          <StepList
            tone="indigo"
            items={[
              'Distance means actual distance.',
              'It does not mean weighted mileage for which railway fare may be charged in certain ghat or hill sections.',
              'The direct route and ordinary mode of travel are relevant.',
            ]}
          />
          <H3 tone="indigo">Example:</H3>
          <P>
            An employee transferred from Hyderabad to Pune, involving change of residence, would be assessed under the
            applicable distance bracket using the actual distance between old and new headquarters.
          </P>
          <Callout label="Exam trap:" tone="rose">
            The entitlement is linked to change of station and change of residence, not simply the fact that the
            employee has received a transfer order.
          </Callout>
        </Card>

        <Card>
          <H2 tone="fuchsia">Para 1109 – Extension of Joining Time</H2>
          <P>Joining Time may be extended beyond the normal limits prescribed in Para 1108 in special circumstances.</P>
          <H3 tone="fuchsia">Competent authorities:</H3>
          <StepList
            tone="fuchsia"
            items={[
              'Extension up to 30 days: Head of Department; on Divisions, DRM in the case of Group C and Group D staff, as specified in the rule.',
              'Extension beyond 30 days: Ministry of Railways.',
            ]}
          />
          <H3 tone="fuchsia">Guiding principle for calculation:</H3>
          <P>The total period of Joining Time should approximately equal:</P>
          <Formula>8 days preparation + reasonable transit time + admissible holidays</Formula>
          <H3 tone="fuchsia">Additional time may be considered for unavoidable circumstances such as:</H3>
          <StepList
            tone="fuchsia"
            items={[
              'Disruption of transport due to strike.',
              'Natural calamities.',
              'Waiting for departure of steamer or other transport.',
              'Unavoidable transport delays.',
            ]}
          />
          <Callout label="Exam trap:" tone="rose">
            Extension is not automatic. It must be justified by circumstances and sanctioned by the competent authority.
          </Callout>
        </Card>

        <Card>
          <H2 tone="teal">Para 1110 – Crediting unutilised Joining Time to leave account</H2>
          <P>
            If a Railway servant joins the new post without availing the full admissible Joining Time, the unutilised
            portion may be credited to his Leave on Average Pay (LAP) account, subject to the prescribed ceiling.
          </P>
          <H3 tone="teal">The rule provides:</H3>
          <StepList
            tone="teal"
            items={[
              'Maximum credit under this provision: 15 days.',
              'Credit is calculated by deducting Joining Time actually availed from the Joining Time admissible.',
              'Normal accumulation limits of LAP apply.',
              'Special Casual Leave cannot be granted in lieu of Joining Time.',
            ]}
          />
          <H3 tone="teal">Example:</H3>
          <P>Suppose an employee is entitled to 12 days of Joining Time but actually uses 7 days.</P>
          <P>Unutilised Joining Time:</P>
          <Formula>12 − 7 = 5 days</Formula>
          <P>Subject to the applicable accumulation restrictions, 5 days may be credited to the LAP account.</P>
          <Callout label="Exam trap:" tone="rose">
            Unutilised Joining Time is not automatically converted into cash or Special Casual Leave.
          </Callout>
        </Card>

        <Card>
          <H2 tone="emerald">Para 1111 – Combination with vacation</H2>
          <P>Joining Time may be combined with:</P>
          <StepList
            tone="emerald"
            items={['Vacation.', 'Regular leave of any kind.', 'Regular leave of any duration.']}
          />
          <P>However, it cannot be combined with Casual Leave.</P>
          <Callout label="Exam trap:" tone="emerald">
            <DataTable
              headers={['Type', 'Can be combined with Joining Time?']}
              rows={[
                ['LAP', 'Yes'],
                ['LHAP', 'Yes'],
                ['Other regular leave', 'Yes, subject to applicable rules'],
                ['Vacation', 'Yes'],
                ['Casual Leave', 'No'],
              ]}
            />
          </Callout>
        </Card>

        <Card>
          <H2 tone="sky">Para 1112 – When transfer orders are modified</H2>
          <P>
            This rule applies when a Railway servant is already in transit on transfer and the transfer orders are
            modified, directing him to a different destination.
          </P>
          <H3 tone="sky">The employee is entitled to:</H3>
          <NumberedSteps
            tone="sky"
            items={[
              { mark: '1', text: 'Joining Time already availed up to the date of receipt of the revised orders.' },
              { mark: '2', text: 'A fresh full spell of Joining Time from the date following the receipt of revised orders.' },
            ]}
          />
          <P>
            The fresh Joining Time is calculated from the place where the revised orders are received, as if the
            employee were transferred from that place.
          </P>
          <H3 tone="sky">Example:</H3>
          <P>An employee is transferred from Hyderabad to Pune.</P>
          <P>While travelling, he receives revised orders directing him to Mumbai.</P>
          <P>
            He is entitled to the Joining Time already availed up to receipt of the revised orders, plus a fresh
            admissible spell of Joining Time for the revised destination.
          </P>
          <Callout label="Exam trap:" tone="rose">
            The fresh spell begins from the day following receipt of revised orders.
          </Callout>
        </Card>

        <Card>
          <H2 tone="violet">Para 1113 – Joining Time Pay and Allowances</H2>
          <P>A Railway servant on Joining Time is regarded as being on duty.</P>
          <H3 tone="violet">He is entitled to:</H3>
          <StepList
            tone="violet"
            items={[
              'Joining Time Pay equal to the pay drawn before relinquishment of charge in the old post.',
              'Dearness Allowance, if applicable, on Joining Time Pay.',
              'Compensatory allowances such as HRA and CCA, as applicable to the old station.',
            ]}
          />
          <H3 tone="rose">He is not entitled to:</H3>
          <StepList
            tone="rose"
            items={['Conveyance Allowance.', 'Permanent Travelling Allowance.']}
          />
          <Callout label="Exam trap:" tone="violet">
            Joining Time is treated as duty, not leave.
          </Callout>
        </Card>

        <Card>
          <H2 tone="amber">Para 1114 – Deputation outside Railways</H2>
          <P>When a Railway servant is transferred to the control of:</P>
          <StepList
            tone="amber"
            items={[
              'Central Government.',
              'Defence Services.',
              'Another organisation having its own Joining Time rules.',
            ]}
          />
          <P>
            The Joining Time for the journey to join the new organisation and for the return journey is governed by the
            rules of that organisation, unless different provisions are expressly agreed upon in the deputation or
            foreign service terms by mutual agreement between the lending and borrowing authorities.
          </P>
        </Card>

        <Card>
          <H2 tone="cyan">Para 1115 – Deputation to Railways</H2>
          <P>
            When employees from the following organisations are appointed to Railway services or posts on deputation or
            foreign service basis:
          </P>
          <StepList
            tone="cyan"
            items={[
              'Central Government.',
              'Armed Forces.',
              'Defence Services.',
              'State Government.',
              'Other organisations.',
            ]}
          />
          <P>
            Their Joining Time for joining the Railways and for the return journey is regulated by Indian Railway
            Joining Time Rules, unless different provisions are expressly agreed upon in the deputation or foreign
            service terms by mutual agreement between the lending and borrowing authorities.
          </P>
        </Card>
      </div>
    </div>
  )
}

export default JoiningTime
