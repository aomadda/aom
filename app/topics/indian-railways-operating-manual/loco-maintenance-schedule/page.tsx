import Link from 'next/link'

export const metadata = {
  title: 'LOCO MAINTENANCE SCHEDULE | AOM Adda',
}

const heading = 'LOCO MAINTENANCE SCHEDULE'

const conventionalTitle = '(I) & (II) Conventional Locos'

const coachingAuthority =
  'Coaching Locos (Railway Board Letter No.92/Elect (TRS)/138/5 Pt. I, dated 18.01.2001 & Railway Board Letter No.9/Elect (TRS)/138/5 Pt.II, dated 21.12.001)'

const coachingRows = [
  ['Trip Inspection(TI)', 'After 3000 kms or one trip, whichever is later', '2 hrs'],
  ['IA', '40 + 3days.', '4hrs'],
  ['IB', '80 + 3days', '6 hrs'],
  ['IC', '120 + 3days', '8 hrs'],
  ['AOH', '12 months + 15 days', '6 days'],
  ['IOH', '36 months + 1 month or 4(6 lakh for wAP-1/4 loco) lakh kms. whichever is earlier.', '9 days'],
  ['POH', '6 years+ 3 months or 8 lakh kms. (12 lakh for WP-1/4 loco) whichever is earlier.', '28 days'],
]

const freightAuthority =
  'Freight Locos (Railway Board Letter No.92/Elect (TRS)/138/5 Pt. I, dated 18.01.2001)'

const freightRows = [
  ['Trip Inspection(TI)', '15 days (Fitted with TAO TMs) (20 days (fitted with Hitachi TMs)', '2 hrs'],
  ['IA', '45+ 3 days', '4 hrs'],
  ['IB', '90+ 3 days', '6 hrs'],
  ['IC', '135+ 3 days', '8 hrs'],
  ['AOH', '18 months + 10 days', '6 working days'],
  ['IOH', '54 months + 1 monthy or 6 lakh kms whichever is earlier', '9 working days'],
  ['POH', '9 years + 3 months or 12 lakh kms whichever earlier', '28 working days'],
]

const threePhaseTitle = '(iii) 3-Ph.ABB Locomotives'

const threePhaseAuthority =
  '(Railway Board Letter No.97/Elect (TRS)/440/18/44 (3Ph, dated 23.02.07)'

const wapTitle = 'Coaching Locos (WAP5/WAP7 Locos)'

const wapRows = [
  ['Trip Inspection', '3000 kms or one trip, whichever is later', '2 hrs'],
  ['IA', '90 days.', '6 hrs'],
  ['IB', '180 days', '6 hrs'],
  ['IC', '270 days', '8 hrs'],
  ['MOH', '18 months', '6 working days'],
  ['IOH', '4.5 years + 6 months or 12 lakh kms. whichever is earlier', '11 working days'],
  ['POH', '9 years+ 6 months or 24 lakh kms. whichever is earlier.', '28 working days'],
]

const wagTitle = 'Freight Locos (WAG9/WAG9H Locos)'

const wagRows = [
  ['Trip Inspection', '45 days', '4 hrs'],
  ['IA', '90 days', '6 hrs'],
  ['IB', '180 days', '6 hrs'],
  ['IC', '270 days', '8 hrs'],
  ['MOH', '18 months', '2nd MOH'],
  ['IOH', '6 years + 6 months or 12 lakh kms. whichever is earlier.', '11 working days'],
  ['POH', '12 years + 6 months or 24 lakh kms. whichever is earlier', '28 working days'],
]

const badgeTone: Record<string, string> = {
  IA: 'bg-emerald-600',
  IB: 'bg-teal-600',
  IC: 'bg-cyan-600',
  AOH: 'bg-amber-600',
  MOH: 'bg-orange-600',
  IOH: 'bg-violet-600',
  POH: 'bg-rose-600',
}

function ScheduleTable({
  scheduleHeader,
  rows,
}: {
  scheduleHeader: string
  rows: string[][]
}) {
  return (
    <div className="mt-4 overflow-x-auto">
      <table className="w-full min-w-180 border-collapse text-left text-[15px] leading-7">
        <thead>
          <tr className="bg-slate-100 text-slate-900">
            <th className="border border-slate-200 px-3 py-2 font-semibold">{scheduleHeader}</th>
            <th className="border border-slate-200 px-3 py-2 font-semibold">Periodicity</th>
            <th className="border border-slate-200 px-3 py-2 font-semibold">Duration</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.join('|')} className="bg-white">
              <td className="border border-slate-200 px-3 py-2 align-top">
                <span
                  className={`inline-flex min-h-7 items-center justify-center rounded-full px-3 text-xs font-bold text-white ${badgeTone[row[0]] ?? 'bg-sky-600'}`}
                >
                  {row[0]}
                </span>
              </td>
              <td className="border border-slate-200 px-3 py-2 align-top">{row[1]}</td>
              <td className="border border-slate-200 px-3 py-2 align-top">{row[2]}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default function LocoMaintenanceSchedulePage() {
  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10 text-slate-800 sm:px-6">
      <div className="mx-auto max-w-5xl">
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
          <h2 className="text-lg font-bold leading-7 text-sky-800">{conventionalTitle}</h2>
          <h3 className="mt-4 text-[16px] font-bold leading-7 text-emerald-800">{coachingAuthority}</h3>
          <ScheduleTable scheduleHeader="Maintenance schedule" rows={coachingRows} />
          <h3 className="mt-6 text-[16px] font-bold leading-7 text-amber-800">{freightAuthority}</h3>
          <ScheduleTable scheduleHeader="Maintenance schedule" rows={freightRows} />
        </section>

        <section className="mt-4 rounded-2xl border border-slate-200 bg-white px-5 py-5 shadow-sm sm:px-6">
          <h2 className="text-lg font-bold leading-7 text-violet-800">{threePhaseTitle}</h2>
          <p className="mt-3 text-[15px] leading-7">{threePhaseAuthority}</p>
          <h3 className="mt-5 text-[16px] font-bold leading-7 text-rose-800">{wapTitle}</h3>
          <ScheduleTable scheduleHeader="Maintenance schedule" rows={wapRows} />
          <h3 className="mt-6 text-[16px] font-bold leading-7 text-cyan-800">{wagTitle}</h3>
          <ScheduleTable scheduleHeader="Maintenance Schedule" rows={wagRows} />
        </section>
      </div>
    </div>
  )
}
