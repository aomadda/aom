import Link from 'next/link'
import type { ReactNode } from 'react'

export const metadata = {
  title: 'Staff Benefit Fund | AOM Adda',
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

const allocationTones: Tone[] = [
  'indigo',
  'sky',
  'violet',
  'rose',
  'amber',
  'orange',
  'fuchsia',
  'emerald',
  'teal',
  'cyan',
  'indigo',
  'rose',
  'violet',
  'amber',
  'sky',
]

const activityTones: Tone[] = [
  'indigo',
  'rose',
  'amber',
  'fuchsia',
  'emerald',
  'teal',
  'cyan',
  'violet',
  'orange',
  'sky',
  'indigo',
  'rose',
]

const allocationRows = [
  ['1', 'Higher Technical/Professional Education – wards of staff above Grade Pay ₹2,400', '116'],
  ['2', 'Higher Technical/Professional Education – Girl children of staff up to Grade Pay ₹2,400', '110'],
  ['3', 'Higher Technical/Professional Education – Male children of staff up to Grade Pay ₹2,400', '100'],
  ['4', 'Women empowerment activities', '28'],
  ['5', 'Recreation other than sports', '25'],
  ['6', 'Recreational facilities at Institutes and Clubs', '36'],
  ['7', 'Promotion of Cultural Activities', '16'],
  ['8', 'Relief of distress, sickness, etc.', '110'],
  ['9', 'Sports activities', '30'],
  ['10', 'Scouts and Guides activities', '22'],
  ['11', 'Indigenous systems of medicine including Homoeopathy', '36'],
  ['12', 'Immediate relief during calamities', '24'],
  ['13', 'Occupational skills for disabled Railway servants and their wards', '50'],
  ['14', 'Miscellaneous', '80'],
  ['15', 'Promotion of mental health and well-being of employees', '17'],
]

const amendmentRows = [
  ['RBE No. 83/2014', '₹800 per capita contribution and revised allocation'],
  ['RBE No. 54/2015', 'Cash awards for wards of Railway employees for outstanding academic and sports performance'],
  ['RBE No. 130/2017', 'Amendment relating to SBF scholarship provisions'],
  ['RBE No. 57/2020', 'Amendment to Rules 807 and 808; substitution of nominated members in Committee meetings/camps'],
  ['RBE No. 157/2022', 'Mental health and well-being added as a new SBF activity; revised allocation'],
  ['RBE No. 129/2023', 'Removal of Grade Pay ceiling for distress and sickness assistance under Head 8'],
  ['Railway Board letter dated 13.05.2024', 'Clarification regarding financial assistance for serious ailments'],
]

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
  tone?: 'amber' | 'rose' | 'sky' | 'emerald'
}) {
  const styles = {
    amber: 'border-amber-200 bg-amber-50 text-amber-900',
    rose: 'border-rose-200 bg-rose-50 text-rose-900',
    sky: 'border-sky-200 bg-sky-50 text-sky-900',
    emerald: 'border-emerald-200 bg-emerald-50 text-emerald-900',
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
                  className={`px-3 py-3 sm:px-4 ${cellIndex === 0 ? 'font-medium text-sky-800' : 'border-l border-slate-200'}`}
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

function Citation({ children }: { children: ReactNode }) {
  return (
    <p className="mt-2 inline-flex rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-semibold tracking-wide text-slate-600">
      {children}
    </p>
  )
}

function Field({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-[11px] font-semibold tracking-wide text-slate-500 uppercase">{label}</p>
      <p className="mt-0.5 text-[15px] leading-7 text-slate-800">{value}</p>
    </div>
  )
}

function RuleBox({ children }: { children: ReactNode }) {
  return (
    <div className="mt-3 rounded-2xl border border-sky-200 bg-sky-50 px-4 py-3 text-[15px] leading-7 text-slate-800">
      {children}
    </div>
  )
}

const StaffBenefitFundPage = () => {
  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10 text-slate-800 sm:px-6">
      <div className="mx-auto max-w-4xl">
        <Link href="/topics/establishment-rules" className="text-sm font-semibold text-sky-700 hover:text-sky-800">
          Establishment rules
        </Link>

        <header className="mt-4 rounded-2xl bg-linear-to-r from-sky-600 via-indigo-600 to-violet-600 px-6 py-7 shadow-md sm:px-8">
          <h1 className="text-2xl font-bold leading-snug text-white sm:text-3xl">Staff Benefit Fund</h1>
        </header>

        <Card>
          <P>
            The Railway Staff Benefit Fund was established in 1931 to promote the welfare of Railway employees and their
            families.
          </P>
          <P>
            The fund is intended to provide assistance and facilities in areas where ordinary Railway benefits or other
            schemes may not adequately meet staff welfare requirements.
          </P>
          <H3 tone="sky">Major objectives include:</H3>
          <StepList
            tone="sky"
            items={[
              'Educational assistance to Railway employees and their children.',
              'Financial assistance to employees facing distress or serious illness.',
              'Sports and recreational activities.',
              'Welfare of women employees.',
              'Assistance to Railway employees with disabilities and their wards.',
              'Cultural activities and mental health promotion.',
              'Immediate relief during calamities and emergencies.',
            ]}
          />
          <P>
            The SBF is a dedicated employee welfare fund governed by the Indian Railway Establishment Code and Railway
            Board instructions.
          </P>
          <Citation>irifm.indianrailways.gov.in+1</Citation>
        </Card>

        <Card>
          <H2 tone="indigo">2. Rule-wise explanation of Chapter 8</H2>
          <P>Rules 801–808</P>
        </Card>

        <Card>
          <H2 tone="rose">Rule 801 – Maintenance of Staff Benefit Fund</H2>
          <RuleBox>
            <span className="font-semibold">Rule:</span> A Railway Staff Benefit Fund shall be maintained for each Indian
            Railway.
          </RuleBox>
          <H3 tone="rose">Explanation:</H3>
          <StepList
            tone="rose"
            items={[
              'Each Indian Railway maintains its own Staff Benefit Fund.',
              'The fund is meant for employee welfare and related approved activities.',
              'Fund administration is carried out through the prescribed Staff Benefit Fund Committee mechanism.',
              'Funds are used for activities permitted under the Code and Railway Board instructions.',
            ]}
          />
          <Callout label="Exam point:" tone="rose">
            SBF is maintained separately for each Indian Railway.
          </Callout>
          <P>Reference: IREC Vol. I, Rule 801.</P>
          <Citation>Indian Railway Board+1</Citation>
        </Card>

        <Card>
          <H2 tone="amber">Rule 802 – Objects on which the fund may be spent</H2>
          <P>Rule 802 primarily deals with education and the authority to approve other welfare expenditure.</P>
          <H3 tone="amber">Rule 802(1): Education</H3>
          <P>
            The fund may be used for education of Railway staff and their children where educational assistance is not
            admissible under the provisions of IREM Volume II, Chapter XXII, Section A, relating to schooling facilities
            and educational assistance for children of Railway servants.
          </P>
          <P>
            A grant shall not be made to a school which is not in accordance with the applicable general or special order
            issued by the President.
          </P>
          <H3 tone="orange">Rule 802(2): Other welfare expenditure</H3>
          <P>
            If the Committee wishes to incur expenditure on any other object which it considers beneficial to staff, the
            matter must be referred to the General Manager.
          </P>
          <P>The General Manager&apos;s decision shall be final.</P>
          <Callout label="Important exam trap" tone="amber">
            The SBF Committee cannot independently approve every new category of expenditure. For other welfare objects
            under Rule 802(2), reference to the General Manager and his final decision are prescribed.
          </Callout>
          <P>Reference: IREC Vol. I, Rule 802.</P>
          <Citation>Indian Railway Board+2</Citation>
        </Card>

        <Card>
          <H2 tone="violet">Rule 803 – Restriction on benefits to Gazetted Railway servants</H2>
          <RuleBox>
            <span className="font-semibold">Rule:</span> No part of the fund shall be used for the benefit of any Gazetted
            Railway servant, except as provided in Rule 805(1).
          </RuleBox>
          <P>This is a fundamental restriction in the original Code.</P>
          <P>The rule also contains an important scholarship-related note:</P>
          <P>
            A scholarship granted to the child or ward of a Non-Gazetted Railway servant shall not be withdrawn merely
            because the employee is subsequently promoted to officiate in a Gazetted post, provided the student remains
            otherwise eligible.
          </P>
          <P>
            If the Railway servant is confirmed in a Gazetted post, the scholarship is discontinued. Recovery is not to be
            made merely for the period between confirmation and the issue of the confirmation notification.
          </P>
          <H3 tone="violet">Exam points:</H3>
          <StepList
            tone="violet"
            items={[
              'Promotion to officiate in a Gazetted post does not automatically stop an otherwise admissible scholarship.',
              'Confirmation in the Gazetted post leads to discontinuation.',
              "Recovery for the intervening notification period is not required under the rule's note.",
            ]}
          />
          <P>Reference: IREC Vol. I, Rule 803 and Note.</P>
          <Citation>irot.in+1</Citation>
        </Card>

        <Card>
          <H2 tone="emerald">Rule 804 – Credits to the Fund</H2>
          <P>Rule 804 specifies the sources from which the Staff Benefit Fund receives money.</P>
          <H3 tone="emerald">The following amounts are credited:</H3>
          <NumberedSteps
            tone="emerald"
            items={[
              { mark: '1', text: 'All receipts from fines.' },
              {
                mark: '2',
                text: 'All receipts from forfeited Provident Fund bonuses, except forfeited bonuses of Gazetted Railway servants.',
              },
            ]}
          />
          <H3 tone="emerald">Explanation:</H3>
          <P>
            The SBF is not financed solely by an annual Railway grant. It also receives money from specified internal
            sources.
          </P>
          <Callout label="Exam trap:" tone="emerald">
            Forfeited PF bonuses of Gazetted Railway servants are excluded.
          </Callout>
          <P>Reference: IREC Vol. I, Rule 804.</P>
          <Citation>Indian Railway Board+1</Citation>
        </Card>

        <Card>
          <H2 tone="sky">Rule 805 – Annual grant and allocation of funds</H2>
          <P>Rule 805 is one of the most important provisions for examinations.</P>
          <P>It prescribes the annual grant to SBF and the allocation among various welfare activities.</P>
          <P>
            The original provision has been amended over time. The current study material should reflect the ₹800
            per-capita contribution and the revised allocation under ACS No. 143, circulated through Railway Board letter
            dated 21.12.2022, RBE No. 157/2022.
          </P>
          <Callout label="Exam focus: ₹800 per capita" tone="sky">
            The annual contribution is based on the sanctioned strength of Non-Gazetted Railway employees, permanent and
            temporary, as on 31 March, excluding posts charged to Capital.
          </Callout>
          <P>
            The fund is credited provisionally on 1 April with an amount equal to the contribution for the previous year.
            Adjustment is made after the correct amount is determined.
          </P>
          <P>Reference: IREC Vol. I, Rule 805, as amended by ACS No. 130 and ACS No. 143.</P>
          <Citation>Indian Railway Board+2</Citation>
        </Card>

        <Card>
          <H2 tone="indigo">3. Current allocation of ₹800 per capita under Rule 805</H2>
          <P>
            As per ACS No. 143 / Railway Board letter E(W)2022/SBF/5 dated 21.12.2022 (RBE No. 157/2022)
          </P>

          <div className="mt-4 hidden overflow-x-auto rounded-xl border border-slate-200 md:block">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="bg-linear-to-r from-sky-600 via-indigo-600 to-violet-600 text-white">
                  <th className="px-3 py-3 font-semibold sm:px-4">Sl. No.</th>
                  <th className="px-3 py-3 font-semibold sm:px-4">Activity / Head</th>
                  <th className="px-3 py-3 font-semibold sm:px-4">Allocation (₹)</th>
                </tr>
              </thead>
              <tbody className="text-[15px] leading-7">
                {allocationRows.map((row, index) => (
                  <tr key={row[0]} className={index % 2 === 1 ? 'bg-slate-50' : 'bg-white'}>
                    <td className="px-3 py-3 sm:px-4">
                      <span
                        className={`inline-flex h-8 min-w-8 items-center justify-center rounded-full px-2 text-xs font-extrabold ${markerTone[allocationTones[index]]}`}
                      >
                        {row[0]}
                      </span>
                    </td>
                    <td className="border-l border-slate-200 px-3 py-3 sm:px-4">{row[1]}</td>
                    <td className="border-l border-slate-200 px-3 py-3 font-semibold text-indigo-800 sm:px-4">{row[2]}</td>
                  </tr>
                ))}
                <tr className="bg-indigo-50">
                  <td className="px-3 py-3 sm:px-4" />
                  <td className="border-l border-slate-200 px-3 py-3 font-semibold text-indigo-800 sm:px-4">Total</td>
                  <td className="border-l border-slate-200 px-3 py-3 font-bold text-indigo-900 sm:px-4">800</td>
                </tr>
              </tbody>
            </table>
          </div>

          <ol className="mt-4 md:hidden">
            {allocationRows.map((row, index) => (
              <li key={row[0]} className="flex gap-3 pb-3 last:pb-0 sm:gap-4">
                <ListMark
                  label={row[0]}
                  tone={allocationTones[index]}
                  connect={index < allocationRows.length - 1}
                  wide
                />
                <div className="min-w-0 flex-1 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3">
                  <p className="text-[15px] font-semibold leading-7 text-indigo-800">{row[1]}</p>
                  <div className="mt-2">
                    <Field label="Allocation (₹)" value={row[2]} />
                  </div>
                </div>
              </li>
            ))}
            <li className="mt-1 rounded-2xl border border-indigo-200 bg-indigo-50 px-4 py-3">
              <p className="text-[15px] font-semibold leading-7 text-indigo-800">Total</p>
              <p className="mt-1 text-lg font-bold text-indigo-900">800</p>
            </li>
          </ol>

          <Formula>₹800 per capita</Formula>
          <P>Source: ACS No. 143, Railway Board letter dated 21.12.2022.</P>
          <Citation>StaffNews+1</Citation>
        </Card>

        <Card>
          <H2 tone="violet">4. Explanation of each SBF welfare activity</H2>
        </Card>

        <Card>
          <div className="flex items-start gap-3">
            <ListMark label="1" tone={activityTones[0]} />
            <div className="min-w-0 flex-1">
              <H2 tone={activityTones[0]}>Education and Scholarships</H2>
              <p className="mt-2 inline-flex rounded-full bg-indigo-50 px-3 py-1 text-sm font-semibold text-indigo-800">
                Allocation: ₹326
              </p>
              <StepList
                tone={activityTones[0]}
                items={[
                  'Higher technical and professional education.',
                  'Scholarships for eligible wards of Railway employees.',
                  'Separate allocations for girl and male children in the prescribed pay categories.',
                  'Assistance for recognised degree, diploma and professional courses.',
                  'Cash awards for outstanding academic and sports performance of wards, under applicable Railway Board instructions.',
                ]}
              />
              <P>Reference: Rule 805, Heads 1–3; RBE No. 54/2015 and ACS No. 143.</P>
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-start gap-3">
            <ListMark label="2" tone={activityTones[1]} />
            <div className="min-w-0 flex-1">
              <H2 tone={activityTones[1]}>Women Empowerment</H2>
              <p className="mt-2 inline-flex rounded-full bg-rose-50 px-3 py-1 text-sm font-semibold text-rose-800">
                Allocation: ₹28
              </p>
              <StepList
                tone={activityTones[1]}
                items={[
                  'Training programmes and seminars.',
                  'Gender sensitisation.',
                  'Support to crèches.',
                  'Safety and welfare arrangements for women Railway employees.',
                ]}
              />
              <P>Reference: Rule 805, Head 4.</P>
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-start gap-3">
            <ListMark label="3" tone={activityTones[2]} />
            <div className="min-w-0 flex-1">
              <H2 tone={activityTones[2]}>Recreation and Club Facilities</H2>
              <p className="mt-2 inline-flex rounded-full bg-amber-50 px-3 py-1 text-sm font-semibold text-amber-800">
                Allocation: ₹61
              </p>
              <StepList
                tone={activityTones[2]}
                items={[
                  'Gym equipment and recreational facilities.',
                  'Holiday camps for employees and their wards.',
                  'Study tours.',
                  'Improvement of recreational facilities at Institutes and Clubs.',
                ]}
              />
              <P>Reference: Rule 805, Heads 5–6.</P>
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-start gap-3">
            <ListMark label="4" tone={activityTones[3]} />
            <div className="min-w-0 flex-1">
              <H2 tone={activityTones[3]}>Cultural Activities</H2>
              <p className="mt-2 inline-flex rounded-full bg-fuchsia-50 px-3 py-1 text-sm font-semibold text-fuchsia-800">
                Allocation: ₹16
              </p>
              <StepList
                tone={activityTones[3]}
                items={[
                  'Cultural programmes in Railway residential colonies.',
                  'Programmes at Divisions and schools.',
                  'Purchase and maintenance of musical instruments.',
                  'Promotion of cultural participation among employees and wards.',
                ]}
              />
              <P>Reference: Rule 805, Head 7.</P>
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-start gap-3">
            <ListMark label="5" tone={activityTones[4]} />
            <div className="min-w-0 flex-1">
              <H2 tone={activityTones[4]}>Relief of Distress and Sickness</H2>
              <p className="mt-2 inline-flex rounded-full bg-emerald-50 px-3 py-1 text-sm font-semibold text-emerald-800">
                Allocation: ₹110
              </p>
              <StepList
                tone={activityTones[4]}
                items={[
                  'Immediate financial assistance in distress.',
                  'Relief for employees suffering from serious ailments.',
                  'Assistance to employees who are long sick and hospitalised.',
                  'Support in cases of prolonged leave without pay and hardship.',
                  'Funeral assistance as prescribed under the applicable instructions.',
                ]}
              />
              <P>Reference: Rule 805, Head 8; ACS No. 147 and Railway Board clarification dated 13.05.2024.</P>
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-start gap-3">
            <ListMark label="6" tone={activityTones[5]} />
            <div className="min-w-0 flex-1">
              <H2 tone={activityTones[5]}>Sports Activities</H2>
              <p className="mt-2 inline-flex rounded-full bg-teal-50 px-3 py-1 text-sm font-semibold text-teal-800">
                Allocation: ₹30
              </p>
              <StepList
                tone={activityTones[5]}
                items={[
                  'Purchase of sports equipment.',
                  'Sports training.',
                  'Encouragement of sporting activities.',
                  'Support to Railway employees and wards through sports facilities and programmes.',
                ]}
              />
              <P>Reference: Rule 805, Head 9.</P>
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-start gap-3">
            <ListMark label="7" tone={activityTones[6]} />
            <div className="min-w-0 flex-1">
              <H2 tone={activityTones[6]}>Scouts and Guides</H2>
              <p className="mt-2 inline-flex rounded-full bg-cyan-50 px-3 py-1 text-sm font-semibold text-cyan-800">
                Allocation: ₹22
              </p>
              <StepList
                tone={activityTones[6]}
                items={[
                  'Training facilities.',
                  'Camps and activities.',
                  'Development of discipline, service and leadership.',
                  'Extension of training facilities throughout Railways.',
                ]}
              />
              <P>Reference: Rule 805, Head 10.</P>
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-start gap-3">
            <ListMark label="8" tone={activityTones[7]} />
            <div className="min-w-0 flex-1">
              <H2 tone={activityTones[7]}>Indigenous Systems of Medicine</H2>
              <p className="mt-2 inline-flex rounded-full bg-violet-50 px-3 py-1 text-sm font-semibold text-violet-800">
                Allocation: ₹36
              </p>
              <StepList
                tone={activityTones[7]}
                items={[
                  'Indigenous systems of medicine.',
                  'Homoeopathy.',
                  'Welfare-related health facilities as permitted by the applicable rules.',
                ]}
              />
              <P>Reference: Rule 805, Head 11.</P>
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-start gap-3">
            <ListMark label="9" tone={activityTones[8]} />
            <div className="min-w-0 flex-1">
              <H2 tone={activityTones[8]}>Immediate Relief During Calamities</H2>
              <p className="mt-2 inline-flex rounded-full bg-orange-50 px-3 py-1 text-sm font-semibold text-orange-800">
                Allocation: ₹24
              </p>
              <StepList
                tone={activityTones[8]}
                items={['Floods.', 'Famines.', 'Landslides.', 'Fires.', 'Other calamities causing serious hardship.']}
              />
              <P>Reference: Rule 805, Head 12.</P>
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-start gap-3">
            <ListMark label="10" tone={activityTones[9]} />
            <div className="min-w-0 flex-1">
              <H2 tone={activityTones[9]}>Occupational Skills and Disability Support</H2>
              <p className="mt-2 inline-flex rounded-full bg-sky-50 px-3 py-1 text-sm font-semibold text-sky-800">
                Allocation: ₹50
              </p>
              <StepList
                tone={activityTones[9]}
                items={[
                  'Skill development for Railway employees with disabilities.',
                  'Assistance to their wards.',
                  'Wheelchairs and other aids.',
                  'Special software and equipment.',
                  'Workshops, seminars and training camps.',
                ]}
              />
              <P>Reference: Rule 805, Head 13.</P>
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-start gap-3">
            <ListMark label="11" tone={activityTones[10]} />
            <div className="min-w-0 flex-1">
              <H2 tone={activityTones[10]}>Miscellaneous Welfare</H2>
              <p className="mt-2 inline-flex rounded-full bg-indigo-50 px-3 py-1 text-sm font-semibold text-indigo-800">
                Allocation: ₹80
              </p>
              <StepList
                tone={activityTones[10]}
                items={[
                  'Improvement of holiday homes and rest houses.',
                  'Entertainment and information facilities.',
                  'Television and electrical appliances.',
                  'Maintenance and recurring expenses of permitted welfare facilities.',
                ]}
              />
              <P>Reference: Rule 805, Head 14.</P>
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-start gap-3">
            <ListMark label="12" tone={activityTones[11]} />
            <div className="min-w-0 flex-1">
              <H2 tone={activityTones[11]}>Mental Health and Well-being</H2>
              <p className="mt-2 inline-flex rounded-full bg-rose-50 px-3 py-1 text-sm font-semibold text-rose-800">
                Allocation: ₹17
              </p>
              <StepList
                tone={activityTones[11]}
                items={[
                  'Counselling.',
                  'Stress reduction.',
                  'Meditation and yoga.',
                  'Lifestyle improvement.',
                  'Promotion of employee mental well-being.',
                ]}
              />
              <P>Reference: Rule 805, Head 15; ACS No. 143 / RBE No. 157/2022.</P>
            </div>
          </div>
        </Card>

        <Card>
          <P>
            The revised allocation reflects the expansion of Railway employee welfare activities to include mental health,
            disability support and broader distress relief.
          </P>
          <Citation>StaffNews+1</Citation>
        </Card>

        <Card>
          <H2 tone="orange">5. Rule 806 – Expenditure from the Fund</H2>
          <RuleBox>
            <span className="font-semibold">Rule:</span> Subject to the general supervision of the General Manager,
            expenditure from the Staff Benefit Fund shall be authorised by the Committee or by a Sub-Committee duly
            appointed under Rule 808.
          </RuleBox>
          <H3 tone="orange">Explanation</H3>
          <StepList
            tone="orange"
            items={[
              'The General Manager exercises general supervision over SBF expenditure.',
              'The SBF Committee or properly appointed Sub-Committee authorises expenditure.',
              'Expenditure must be within the approved welfare objectives and financial limits.',
              'The Committee cannot spend money independently outside the prescribed rules.',
            ]}
          />
          <H3 tone="orange">Important distinction</H3>
          <DataTable
            headers={['Item', 'Source of expenditure']}
            rows={[
              ['Welfare expenditure', 'Staff Benefit Fund'],
              ['Stationery and printing of forms', 'Railway Revenues'],
              ['Postage and other fund-related contingencies', 'Railway Revenues'],
              ['Entertainment during SBF Committee meetings', 'Staff Benefit Fund'],
            ]}
          />
          <Callout label="Exam trap:" tone="amber">
            Entertainment expenditure during SBF Committee meetings is met from the Fund itself, while stationery,
            printing, postage and other contingent expenses are met from Railway Revenues.
          </Callout>
          <P>Reference: IREC Vol. I, Rule 806.</P>
          <Citation>Indian Railway Board</Citation>
        </Card>

        <Card>
          <H2 tone="teal">6. Rule 807 – Management of the Fund</H2>
          <P>
            The Fund shall be managed by a Committee at the headquarters of the Railway, presided over by the Chief
            Personnel Officer.
          </P>
          <H3 tone="teal">Headquarters Staff Benefit Fund Committee</H3>
          <DataTable
            headers={['Position', 'Member']}
            rows={[
              ['Chairman', 'Chief Personnel Officer'],
              ['Member', 'Chief Medical Officer'],
              ['Member', 'Additional Chief Engineer'],
              ['Secretary', 'Welfare Officer nominated by General Manager'],
              [
                'Staff representatives',
                'Six members from recognised unions, equally divided among the recognised unions',
              ],
            ]}
          />
          <H3 tone="teal">Important provisions</H3>
          <StepList
            tone="teal"
            items={[
              'The Welfare Officer nominated by the GM acts as Secretary.',
              'In Production Units where Staff Councils are functioning, members elected by the Central Staff Councils are represented on the SBF Committee.',
              'Committee membership and representation are subject to applicable Railway Board amendments.',
            ]}
          />
          <P>Reference: IREC Vol. I, Rule 807; Railway Board instructions and ACS No. 144.</P>
          <Citation>Indian Railway Board+1</Citation>
        </Card>

        <Card>
          <H2 tone="cyan">7. Rule 808 – Divisional and Workshop Staff Benefit Fund Committees</H2>
          <H3 tone="cyan">Divisional Staff Benefit Fund Committee</H3>
          <P>A Divisional Staff Benefit Fund Committee shall be established on each Division.</P>
          <DataTable
            headers={['Position', 'Member']}
            rows={[
              ['Chairman', 'Divisional Personnel Officer'],
              ['Member', 'One officer nominated by DRM'],
              ['Staff representatives', 'Two representatives from each recognised union'],
              ['Secretary', 'Welfare Inspector nominated by Divisional Manager'],
            ]}
          />
          <H3 tone="cyan">Workshop Staff Benefit Fund Committee</H3>
          <P>Each workshop shall also have a Workshop Staff Benefit Fund Committee.</P>
          <P>The constitution is generally the same as prescribed for the Division.</P>
          <P>If there is no Senior Scale Personnel Officer in a workshop:</P>
          <NumberedSteps
            tone="cyan"
            items={[
              { mark: '1', text: 'The Works Manager takes his place.' },
              { mark: '2', text: 'If there is no Works Manager, the Assistant Works Manager takes his place.' },
            ]}
          />
          <H3 tone="cyan">Powers of Divisional and Workshop Committees</H3>
          <StepList
            tone="cyan"
            items={[
              'They can allot funds for approved welfare objects.',
              'They must follow the rules and limitations prescribed by the Headquarters Committee.',
              'In case of disagreement with the decision of the Divisional or Workshop Sub-Committee, the matter is referred to the DRM or Deputy Chief Mechanical Engineer in charge of the workshop, as applicable.',
              'The decision of the designated authority is final.',
            ]}
          />
          <H3 tone="rose">Other important restrictions</H3>
          <StepList
            tone="rose"
            items={[
              'Retired employees and outsiders cannot be nominated by recognised unions to serve on the SBF Committee.',
              'Railway employees under suspension are not permitted to participate in SBF Committee meetings.',
              'Substitutes may take the place of members who are disqualified for the period concerned.',
            ]}
          />
          <P>Reference: IREC Vol. I, Rule 808 and Railway Board instructions.</P>
          <Citation>Indian Railway Board+1</Citation>
        </Card>

        <Card>
          <H2 tone="fuchsia">8. Rule 809 – Tenure of Committee Members</H2>
          <P>A member of the Committee or Sub-Committee shall hold office for one year, unless:</P>
          <StepList
            tone="fuchsia"
            items={['Removed by the General Manager; or', 'The member resigns.']}
          />
          <P>The member shall remain eligible for renomination or re-election.</P>
          <Callout label="Exam trap" tone="rose">
            The normal tenure is one year, but the member is eligible for renomination or re-election.
          </Callout>
          <P>Reference: IREC Vol. I, Rule 809.</P>
          <Citation>Indian Railway Board</Citation>
        </Card>

        <Card>
          <H2 tone="rose">9. Rule 810 – Disagreement between Chairman and Committee</H2>
          <P>
            If the Chairman disagrees with the majority of the Committee regarding any of the following, the matter shall
            be referred to the General Manager:
          </P>
          <NumberedSteps
            tone="rose"
            items={[
              { mark: '1', text: 'Financial propriety of expenditure from the Fund.' },
              { mark: '2', text: 'Whether the grant falls within the objects specified in Rule 802.' },
              {
                mark: '3',
                text: 'Whether the expenditure conflicts with the recognised policy of the Government or Railway.',
              },
            ]}
          />
          <P>The General Manager&apos;s decision shall be final.</P>
          <Callout label="Exam point:" tone="rose">
            Rule 810 is about disagreement between the Chairman and the majority of the Committee on financial propriety,
            permitted objects or Government/Railway policy.
          </Callout>
          <P>Reference: IREC Vol. I, Rule 810.</P>
          <Citation>Indian Railway Board</Citation>
        </Card>

        <Card>
          <H2 tone="emerald">10. Rule 811 – Accounts and Audit</H2>
          <P>The General Manager shall make necessary arrangements for maintaining the accounts of the Fund.</P>
          <P>Audit shall be conducted in the manner directed by the President.</P>
          <H3 tone="emerald">Exam point:</H3>
          <StepList
            tone="emerald"
            items={['Accounts: Arrangements made by the General Manager.', 'Audit: As directed by the President.']}
          />
          <P>Reference: IREC Vol. I, Rule 811.</P>
          <Citation>Indian Railway Board</Citation>
        </Card>

        <Card>
          <H2 tone="sky">11. Rule 812 – Annual Report</H2>
          <P>
            The General Manager shall submit an annual report to the Railway Board regarding the working of the Fund
            during the previous financial year.
          </P>
          <Callout label="Exam point:" tone="sky">
            Annual reporting authority is the General Manager, and the report is submitted to the Railway Board.
          </Callout>
          <P>Reference: IREC Vol. I, Rule 812.</P>
          <Citation>Indian Railway Board</Citation>
        </Card>

        <Card>
          <H2 tone="amber">12. Latest important Railway Board amendments</H2>
          <P>
            For departmental examinations, the original Code must be studied along with these important amendments and
            clarifications.
          </P>
          <div className="mt-4 hidden overflow-x-auto rounded-xl border border-slate-200 md:block">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="bg-linear-to-r from-sky-600 via-indigo-600 to-violet-600 text-white">
                  <th className="px-3 py-3 font-semibold sm:px-4">Railway Board instruction</th>
                  <th className="px-3 py-3 font-semibold sm:px-4">Subject</th>
                </tr>
              </thead>
              <tbody className="text-[15px] leading-7">
                {amendmentRows.map((row, index) => (
                  <tr key={row[0]} className={index % 2 === 1 ? 'bg-slate-50' : 'bg-white'}>
                    <td className="px-3 py-3 font-medium text-sky-800 sm:px-4">{row[0]}</td>
                    <td className="border-l border-slate-200 px-3 py-3 sm:px-4">{row[1]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <ol className="mt-4 md:hidden">
            {amendmentRows.map((row, index) => (
              <li key={row[0]} className="flex gap-3 pb-3 last:pb-0 sm:gap-4">
                <ListMark
                  label={String(index + 1)}
                  tone={allocationTones[index]}
                  connect={index < amendmentRows.length - 1}
                />
                <div className="min-w-0 flex-1 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3">
                  <p className="text-[15px] font-semibold leading-7 text-sky-800">{row[0]}</p>
                  <p className="mt-1 text-[15px] leading-7 text-slate-800">{row[1]}</p>
                </div>
              </li>
            ))}
          </ol>
        </Card>
      </div>
    </div>
  )
}

export default StaffBenefitFundPage
