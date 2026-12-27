import Link from 'next/link'
import type { ReactNode } from 'react'

export const metadata = {
  title: 'Central Training Institutes | AOM Adda',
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

const instituteTones: Tone[] = ['indigo', 'sky', 'orange', 'amber', 'cyan', 'emerald', 'violet', 'rose']

const institutes = [
  {
    sno: '1',
    institute: 'NAIR',
    fullName: 'National Academy of Indian Railways',
    location: 'Vadodara, Gujarat',
    specialisation: 'General Management & Multidisciplinary',
  },
  {
    sno: '2',
    institute: 'IRICEN',
    fullName: 'Indian Railways Institute of Civil Engineering',
    location: 'Pune, Maharashtra',
    specialisation: 'Civil Engineering',
  },
  {
    sno: '3',
    institute: 'IRIMEE',
    fullName: 'Indian Railways Institute of Mechanical and Electrical Engineering',
    location: 'Jamalpur, Bihar',
    specialisation: 'Mechanical Engineering',
  },
  {
    sno: '4',
    institute: 'IRIEEN',
    fullName: 'Indian Railways Institute of Electrical Engineering',
    location: 'Nashik, Maharashtra',
    specialisation: 'Electrical Engineering',
  },
  {
    sno: '5',
    institute: 'IRISET',
    fullName: 'Indian Railways Institute of Signal Engineering and Telecommunications',
    location: 'Secunderabad, Telangana',
    specialisation: 'Signal & Telecommunication',
  },
  {
    sno: '6',
    institute: 'IRIFM',
    fullName: 'Indian Railways Institute of Financial Management',
    location: 'Secunderabad, Telangana',
    specialisation: 'Accounts & Financial Management',
  },
  {
    sno: '7',
    institute: 'IRITM',
    fullName: 'Indian Railways Institute of Transport Management',
    location: 'Lucknow, Uttar Pradesh',
    specialisation: 'Traffic & Transportation Management',
  },
  {
    sno: '8',
    institute: 'JRRPF Academy',
    fullName: 'Jagjivan Ram Railway Protection Force Academy',
    location: 'Lucknow, Uttar Pradesh',
    specialisation: 'Railway Protection Force / Security',
  },
]

const examPoints = [
  { mark: '1', text: 'NAIR – Formerly known as Railway Staff College (RSC).' },
  { mark: '2', text: 'NAIR Headquarters / Academy – Vadodara, Gujarat.' },
  { mark: '3', text: 'IRICEN – Pune – Civil Engineering.' },
  { mark: '4', text: 'IRIMEE – Jamalpur – Mechanical Engineering.' },
  { mark: '5', text: 'IRIEEN – Nashik – Electrical Engineering.' },
  { mark: '6', text: 'IRISET – Secunderabad – Signal & Telecommunication.' },
  { mark: '7', text: 'IRIFM – Secunderabad – Financial Management.' },
  { mark: '8', text: 'IRITM – Lucknow – Transport Management.' },
  { mark: '9', text: 'JRRPF Academy – Lucknow – RPF training.' },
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

function Card({ children }: { children: ReactNode }) {
  return <section className="mt-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">{children}</section>
}

function H2({ children, tone }: { children: ReactNode; tone: Tone }) {
  return <h2 className={`text-[15px] font-semibold leading-7 sm:text-base ${headingTone[tone]}`}>{children}</h2>
}

function P({ children }: { children: ReactNode }) {
  return <p className="mt-3 text-[15px] leading-7 text-slate-800">{children}</p>
}

function Citation() {
  return (
    <p className="mt-2 inline-flex rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-semibold tracking-wide text-slate-600">
      C & D+1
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

const CentralTrainingInstitutes = () => {
  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10 text-slate-800 sm:px-6">
      <div className="mx-auto max-w-5xl">
        <Link href="/topics/establishment-rules" className="text-sm font-semibold text-sky-700 hover:text-sky-800">
          Establishment rules
        </Link>

        <header className="mt-4 rounded-2xl bg-linear-to-r from-sky-600 via-indigo-600 to-violet-600 px-6 py-7 shadow-md sm:px-8">
          <h1 className="text-2xl font-bold leading-snug text-white sm:text-3xl">Central Training Institutes</h1>
        </header>

        <Card>
          <P>
            Indian Railways has 8 Centralised Training Institutes (CTIs) that provide probationary, specialised,
            functional, managerial and professional training to railway officers.
          </P>
          <P>
            The list is confirmed in Indian Railways&apos; official training institute records and the Indian Railways
            Year Book.
          </P>
          <Citation />
        </Card>

        <Card>
          <H2 tone="indigo">Complete list of 8 CTIs</H2>

          <div className="mt-4 hidden overflow-x-auto rounded-xl border border-slate-200 md:block">
            <table className="w-full min-w-200 border-collapse text-left text-sm">
              <thead>
                <tr className="bg-linear-to-r from-sky-600 via-indigo-600 to-violet-600 text-white">
                  <th className="px-3 py-3 font-semibold sm:px-4">S.No.</th>
                  <th className="px-3 py-3 font-semibold sm:px-4">Institute</th>
                  <th className="px-3 py-3 font-semibold sm:px-4">Full Name</th>
                  <th className="px-3 py-3 font-semibold sm:px-4">Location</th>
                  <th className="px-3 py-3 font-semibold sm:px-4">Department / Specialisation</th>
                </tr>
              </thead>
              <tbody className="text-[15px] leading-7">
                {institutes.map((row, index) => (
                  <tr key={row.sno} className={index % 2 === 1 ? 'bg-slate-50' : 'bg-white'}>
                    <td className="px-3 py-3 sm:px-4">
                      <span
                        className={`inline-flex h-8 min-w-8 items-center justify-center rounded-full px-2 text-xs font-extrabold ${markerTone[instituteTones[index]]}`}
                      >
                        {row.sno}
                      </span>
                    </td>
                    <td className="border-l border-slate-200 px-3 py-3 font-semibold text-indigo-800 sm:px-4">
                      {row.institute}
                    </td>
                    <td className="border-l border-slate-200 px-3 py-3 sm:px-4">{row.fullName}</td>
                    <td className="border-l border-slate-200 px-3 py-3 sm:px-4">{row.location}</td>
                    <td className="border-l border-slate-200 px-3 py-3 sm:px-4">{row.specialisation}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <ol className="mt-4 md:hidden">
            {institutes.map((row, index) => (
              <li key={row.sno} className="flex gap-3 pb-3 last:pb-0 sm:gap-4">
                <ListMark
                  label={row.sno}
                  tone={instituteTones[index]}
                  connect={index < institutes.length - 1}
                  wide
                />
                <div className="min-w-0 flex-1 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3">
                  <p className="text-[15px] font-semibold leading-7 text-indigo-800">{row.institute}</p>
                  <div className="mt-2 grid gap-2">
                    <Field label="Full Name" value={row.fullName} />
                    <Field label="Location" value={row.location} />
                    <Field label="Department / Specialisation" value={row.specialisation} />
                  </div>
                </div>
              </li>
            ))}
          </ol>

          <P>Source: Indian Railways CTI directory and training institute records.</P>
          <Citation />
        </Card>

        <Card>
          <H2 tone="amber">Important examination points</H2>
          <NumberedSteps tone="amber" items={examPoints} />
        </Card>
      </div>
    </div>
  )
}

export default CentralTrainingInstitutes
