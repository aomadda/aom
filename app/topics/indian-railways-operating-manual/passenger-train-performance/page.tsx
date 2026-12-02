import Link from 'next/link'

export const metadata = {
  title: 'Passenger Train Performance | AOM Adda',
}

const heading = 'Passenger Train Performance'

const punctualityTitle = 'Punctuality:'

const punctualityIntro =
  "Punctuality is the main criterion for judging passenger train performance, some of the statistics compiled separately for 'Mail and Express trains', 'Other Passenger Trains', and 'Mixed' trains are:"

const punctualityTerms = [
  { mark: 'RT', text: 'Trains arriving Right Time' },
  { mark: 'NLT', text: 'Trains not loosing time' },
]

const vehicleTitle = 'Vehicle Kilometres per Vehicles Day:'

const vehicleLead =
  'This figure indicates by the vehicle days which are the product of average number of coaching vehicles on line /in use and the number of days in the period under reference.'

const vehicleMove =
  "This figure indicates the extent to which coaching vehicles are kept 'on the move'. The main factors affecting its value are:"

const vehicleFactors = [
  { mark: 'a', text: 'The average speed of trains' },
  { mark: 'b', text: 'The average length of train run (average load)' },
  { mark: 'c', text: 'The idle periods provided for in rake links.' },
]

const vehicleSince =
  'Since in the short run, train composition is not susceptible to change, it is only by increasing the speeds of trains and tightening up rake links that an improved performance can be achieved.'

const vehicleResult =
  'This result is calculated by dividing the coaching vehicles kilometres by the vehicles days which is the product of average number of coaching vehicles on line and the number of days in the period under reference.'

const speedsTitle = 'Average Speeds:'

const speeds =
  'This figure represents the average time tabled speeds of passenger trains. The higher this figure, the better the service to the passengers'

const shuntingTitle =
  'Shunting Kilometres per 100 Train Kilometres (Passenger including proportion of Mixed):'

const shuntingSteps = [
  {
    mark: '1',
    text: 'This figure indicates the amount of unproductive service that has to be performed per 100 train kilometres (Passenger including proportion of mixed). Since the amount of shunting to be done on a passenger train depends upon various local factors, the figure will vary from Division to Division and from Railway to Railway, traffic conditions remaining constant, is indicative of wasteful shunting.',
  },
  {
    mark: '2',
    text: 'The figure is arrived at by multiplying by 100 the quotient of shunting kilometres divided by train kilometres (passenger including proportion of mixed). It can be depicted by formula given below:-',
  },
]

function Fraction({
  label,
  numerator,
  denominator,
  suffix,
}: {
  label?: string
  numerator: string
  denominator: string
  suffix?: string
}) {
  return (
    <div className="mt-4 flex flex-wrap items-center gap-3 rounded-xl border border-indigo-100 bg-indigo-50/70 px-4 py-4">
      {label ? <span className="text-[15px] font-semibold leading-7 text-indigo-950">{label}</span> : null}
      <span className="inline-flex min-w-44 flex-col items-center text-center text-[15px] leading-6">
        <span className="px-3">{numerator}</span>
        <span className="my-1 h-px w-full bg-indigo-400" />
        <span className="px-3">{denominator}</span>
      </span>
      {suffix ? <span className="text-[15px] font-semibold leading-7 text-indigo-950">{suffix}</span> : null}
    </div>
  )
}

export default function PassengerTrainPerformancePage() {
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
          <h2 className="text-lg font-bold leading-7 text-sky-800">{punctualityTitle}</h2>
          <p className="mt-3 text-[15px] leading-7">{punctualityIntro}</p>
          <Fraction
            label="Punctuality ="
            numerator="RT + NLT"
            denominator="Total no. of Mail/Express trains"
            suffix="x 100"
          />
          <ul className="mt-4 space-y-2">
            {punctualityTerms.map((term) => (
              <li key={term.mark} className="flex items-start gap-3">
                <span className="flex h-7 min-w-7 shrink-0 items-center justify-center rounded-full bg-teal-600 px-2 text-xs font-bold text-white">
                  {term.mark}
                </span>
                <p className="text-[15px] leading-7">
                  <span className="font-semibold text-teal-800">= </span>
                  {term.text}
                </p>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-4 rounded-2xl border border-slate-200 bg-white px-5 py-5 shadow-sm sm:px-6">
          <h2 className="text-lg font-bold leading-7 text-emerald-800">{vehicleTitle}</h2>
          <p className="mt-3 text-[15px] leading-7">{vehicleLead}</p>
          <p className="mt-3 text-[15px] leading-7">{vehicleMove}</p>
          <ol className="mt-4 space-y-3">
            {vehicleFactors.map((item) => (
              <li key={item.mark} className="flex gap-3">
                <span className="flex h-7 min-w-7 shrink-0 items-center justify-center rounded-full bg-emerald-600 text-xs font-bold text-white">
                  {item.mark}
                </span>
                <p className="text-[15px] leading-7">{item.text}</p>
              </li>
            ))}
          </ol>
          <p className="mt-4 text-[15px] leading-7">{vehicleSince}</p>
          <p className="mt-3 text-[15px] leading-7">{vehicleResult}</p>
          <Fraction
            label="Vehicle km. Per Vehicle day ="
            numerator="Coaching Vehicle Km"
            denominator="Vehicle day"
          />
        </section>

        <section className="mt-4 rounded-2xl border border-slate-200 bg-white px-5 py-5 shadow-sm sm:px-6">
          <h2 className="text-lg font-bold leading-7 text-amber-800">{speedsTitle}</h2>
          <p className="mt-3 text-[15px] leading-7">{speeds}</p>
        </section>

        <section className="mt-4 rounded-2xl border border-slate-200 bg-white px-5 py-5 shadow-sm sm:px-6">
          <h2 className="text-lg font-bold leading-7 text-rose-800">{shuntingTitle}</h2>
          <ol className="mt-4 space-y-3">
            {shuntingSteps.map((step) => (
              <li key={step.mark} className="flex gap-3">
                <span className="flex h-7 min-w-7 shrink-0 items-center justify-center rounded-full bg-rose-600 text-xs font-bold text-white">
                  {step.mark}
                </span>
                <p className="text-[15px] leading-7">{step.text}</p>
              </li>
            ))}
          </ol>
          <Fraction numerator="Shunting Kms x 100" denominator="Train kms." />
        </section>
      </div>
    </div>
  )
}
