import Link from 'next/link'

export const metadata = {
  title: 'Operating Statistics | AOM Adda',
}

const heading = 'Operating Statistics'

const steps: { mark: string; text: string }[] = [
  {
    mark: '1',
    text: "Operating Statistics for the various Indian Railways are issued in the form of various pamphlets published periodically by the Railway Board. Detailed Statistics relating to each division and gauge are contained in various parts of the 'Domestic' statistics issued quarterly (Parts, I, II and IIB & C).",
  },
  {
    mark: '2',
    text: 'Some of the important statistics include.',
  },
]

const ratioTitle = 'Operating ratio:'

const ratio =
  'The ratio of workings expense (excluding suspense but including appropriation to Depreciation Reserve Fund and Pension Fund) to Gross Earnings.'

const ratioNote =
  '(Expenditure incurred in connection with Administration, Operation, Maintenance and repairs of line open for traffic)'

export default function OperatingStatisticsPage() {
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

        <ol className="mt-6 space-y-4">
          {steps.map((step) => (
            <li
              key={step.mark}
              className="rounded-2xl border border-slate-200 bg-white px-5 py-5 shadow-sm sm:px-6"
            >
              <div className="flex gap-3">
                <span className="flex h-8 min-w-8 shrink-0 items-center justify-center rounded-full bg-sky-600 text-sm font-bold text-white">
                  {step.mark}
                </span>
                <p className="text-[15px] leading-7">{step.text}</p>
              </div>
              {step.mark === '2' ? (
                <div className="mt-4 ml-11 rounded-xl border border-amber-100 bg-amber-50/70 px-4 py-4">
                  <h2 className="text-[15px] font-bold leading-7 text-amber-900">{ratioTitle}</h2>
                  <p className="mt-2 text-[15px] leading-7">{ratio}</p>
                  <p className="mt-2 text-[15px] leading-7">{ratioNote}</p>
                </div>
              ) : null}
            </li>
          ))}
        </ol>
      </div>
    </div>
  )
}
