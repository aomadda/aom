import Link from 'next/link'

export const metadata = {
  title:
    'Normal period for which Station Operating Registers and Records are required to be preserved | AOM Adda',
}

const heading =
  'Normal period for which Station Operating Registers and Records are required to be preserved'

const rows: { sno: string; description: string; period: string }[] = [
  { sno: '1', description: 'Train passing registers/Books/Forms', period: '1 year' },
  { sno: '2', description: 'Muster Roll', period: 'Permanent record' },
  { sno: '3', description: 'Caution order register and Caution Order books', period: '1 year' },
  { sno: '4', description: 'Wagon Exchange Book/Wagon Exchange Register', period: '3 years' },
  { sno: '5', description: 'Sick Wagon and Transhipment Register', period: '3 years' },
  { sno: '6', description: "Guard's Signature Book", period: '3 years' },
  { sno: '7', description: 'Wagon Demand/Priority Register', period: '3 years' },
  { sno: '8', description: 'Indent and Loading Register', period: '3 years' },
  { sno: '9', description: 'Wagon Transfer Register', period: '3 years' },
  { sno: '10', description: 'Damaged Stock Register/ Sick Wagon Register', period: '3 years' },
  { sno: '11', description: 'Siding Voucher Book/Record of Time Wagon Handing over', period: '3 years' },
  { sno: '12', description: 'Control Order Book/Conference Book', period: '3 years' },
  { sno: '13', description: 'HQ Leaving Permission Register', period: '1 year' },
  { sno: '14', description: 'Uniform Register', period: 'Permanent Record' },
  { sno: '15', description: 'Record of Station Equipment sent for repairs', period: 'Permanent Record' },
  { sno: '16', description: 'Register of Inward and Outward Letters', period: '3 years' },
  { sno: '17', description: 'Register of Important Circulars', period: 'Permanent Record' },
  { sno: '18', description: 'Station Order Book', period: 'Permanent Record' },
  { sno: '19', description: 'Station Inspection Register', period: 'Permanent Record' },
  {
    sno: '20',
    description: 'Transportation Bio-data Register Register of Home Addresses of staff etc',
    period: 'Permanent Record',
  },
  { sno: '21', description: 'Spectacles Register', period: '1 year' },
  { sno: '22', description: 'Station Diary and Charge Book', period: '1 year' },
  { sno: '23', description: 'Unconnected Wagon Register', period: '3 years' },
  { sno: '24', description: 'Load Report Register', period: '3 years' },
  {
    sno: '25',
    description: 'Register showing Analysis of Late starts To Goods Trains at important Yards',
    period: '3 years',
  },
  { sno: '26', description: 'Watering Register', period: '3 years' },
  {
    sno: '27',
    description: 'Summary of Daily receipt and despatch of wagons and Work Done',
    period: 'Local Orders to be issued by DRM',
  },
  { sno: '28', description: 'Special Stock Register', period: 'Local Orders to be issued by DRM' },
  {
    sno: '29',
    description: 'Detention to Wagon at Train Marshalling stations',
    period: 'Local Orders to be issued by DRM',
  },
  { sno: '30', description: 'Register of occupation of reception lines', period: '3 years' },
  {
    sno: '31',
    description: 'Detention to Trains outside signals and at adjacent stations',
    period: '3 years',
  },
  {
    sno: '32',
    description: 'Marshalling Register for Inward and Outward trains',
    period: 'Local Orders to be issued by DRM',
  },
  {
    sno: '33',
    description:
      'Register showing detailed Arrival, Placement, Despatch and Detention particulars of PU, Repack wagons, etc.',
    period: 'Local Orders to be issued by DRM',
  },
  { sno: '34', description: 'Register of Long Distance Goods Train run', period: 'Local Orders to be issued by DRM' },
  { sno: '35', description: "Guard's and Assistant Guard Arrival Register", period: '3 years' },
  {
    sno: '36',
    description: 'Register showing Detention to wagons at Break of Gauge Transhipment point',
    period: '3 years',
  },
  { sno: '37', description: 'Number Taker Book', period: '3 years' },
  { sno: '38', description: 'Yard Wagon Balance Register', period: '1 year' },
  { sno: '39', description: "Guard's Duty Register", period: '3 years' },
  { sno: '40', description: "Guard's Rough Journal", period: '3 years' },
  { sno: '41', description: 'Register of Train Advices', period: '6 months' },
  { sno: '42', description: 'Form of Train Examination advice', period: '1 year' },
  {
    sno: '43',
    description: 'Register showing load of Goods Trains and Goods trains run under load',
    period: '3 years',
  },
  { sno: '44', description: 'Statement of running of Passenger Trains', period: '3 years' },
  { sno: '45', description: 'Diary of Yard Supervisor.', period: 'Permanent Record' },
  {
    sno: '46',
    description:
      'Unusual Register, other registers and Records maintained in control offices and at specified stations',
    period: 'Local Orders to be issued by DRM',
  },
]

const notes = [
  '(i) In calculating the one year or the three years period, the year to which the books and documents relate, and the year in which they are to be destroyed should be excluded.',
  '(ii) Record pertaining to Court Cases, departmental enquiries should not be destroyed till three years from the date the case is decided.',
  '(iii) Record pertaining to public claims etc., or those under reference from Home or other railways, should not be destroyed without permission from DRM concerned.',
]

function periodClass(period: string) {
  if (period === '1 year') return 'text-sky-700'
  if (period === '3 years') return 'text-emerald-700'
  if (period === '6 months') return 'text-violet-700'
  if (period === 'Permanent record' || period === 'Permanent Record') return 'text-amber-700'
  return 'text-indigo-700'
}

export default function RegistersAndRecordsPreservationPeriodPage() {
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

        <div className="mt-6 overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm">
          <table className="w-full min-w-190 border-collapse text-left text-[15px] leading-7">
            <thead>
              <tr className="bg-indigo-600 text-white">
                <th className="w-20 px-4 py-3 font-semibold">S.No.</th>
                <th className="px-4 py-3 font-semibold">Description of the Book/Form</th>
                <th className="w-72 px-4 py-3 font-semibold">
                  Period of preservation from the date of completion
                </th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.sno} className="border-t border-slate-200 odd:bg-white even:bg-slate-50">
                  <td className="px-4 py-3 align-top font-semibold text-slate-600">{row.sno}</td>
                  <td className="px-4 py-3 align-top">{row.description}</td>
                  <td className={`px-4 py-3 align-top font-semibold ${periodClass(row.period)}`}>
                    {row.period}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <section className="mt-6 rounded-2xl border border-amber-200 bg-amber-50 px-6 py-5">
          <h2 className="text-lg font-bold text-amber-700">Note:</h2>
          <div className="mt-3 space-y-3 text-[15px] leading-7">
            {notes.map((note) => (
              <p key={note}>{note}</p>
            ))}
          </div>
        </section>

        <p className="mt-6 rounded-2xl border border-slate-200 bg-white px-6 py-4 text-[15px] leading-7 shadow-sm">
          Most of these registers can be computerised, clubbed & some can be eliminated
        </p>
      </div>
    </div>
  )
}
