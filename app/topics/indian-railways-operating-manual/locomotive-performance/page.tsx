import Link from 'next/link'

export const metadata = {
  title: 'Locomotive Performance | AOM Adda',
}

const heading = 'Locomotive Performance'

const useTitle = 'Engine Kilometres per Day per Engine in Use:'

const useIntro =
  "This figure is compiled separately for passenger, mixed and goods train services as well as for all services refers to 'engines in use'. This is affected by such factors as:"

const useFactors = [
  { mark: '1', text: 'The average run of trains.' },
  { mark: '2', text: 'The average speed of trains.' },
  { mark: '3', text: 'The engine links' },
  {
    mark: '4',
    text: 'The location of engine shed with respects to the stations which they serve.',
  },
]

const lineTitle = 'Engine Kilometres per Day per Engine on Line:'

const line =
  "This figure is also compiled by services and for all services put together. The proportion that this figure bears to the corresponding figure of 'engine kilometres per engine day per engine in use' indicates the proportion of available engines 'on line' that were put to effective use during the period in question."

const fuelKmTitle = 'Quantity of Fuel Consumed per Engine Kilometre by Service:'

const fuelKm =
  'This figure indicates the fuel consumption in relation to engine kilometres only and does not reflect the tonnes hauled.'

const fuelGrossTitle = 'Quantity of Fuel Consumed per 1000 Gross Tonne Kilometres by Services:'

const fuelGross =
  'This figure indicates the fuel consumption in relation to the work done and is, therefore, a better index of fuel consumption than the quantity of fuel consumed per engine kilometer figure. The main factor that influences this result is the gross load of the train. It is derived by the formula given below:'

const traction =
  'Traction Energy consumption per engine km and per 1000 gross tonne kms is worked out exactly in the same way, replacing 1000 litres of diesel by kwhs.'

function Fraction({
  label,
  numerator,
  denominator,
}: {
  label?: string
  numerator: string
  denominator: string
}) {
  return (
    <div className="mt-4 flex flex-wrap items-center gap-3 rounded-xl border border-indigo-100 bg-indigo-50/70 px-4 py-4">
      {label ? <span className="text-[15px] font-semibold leading-7 text-indigo-950">{label}</span> : null}
      <span className="inline-flex min-w-44 flex-col items-center text-center text-[15px] leading-6">
        <span className="px-3">{numerator}</span>
        <span className="my-1 h-px w-full bg-indigo-400" />
        <span className="px-3">{denominator}</span>
      </span>
    </div>
  )
}

export default function LocomotivePerformancePage() {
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
          <h2 className="text-lg font-bold leading-7 text-sky-800">{useTitle}</h2>
          <p className="mt-3 text-[15px] leading-7">{useIntro}</p>
          <ol className="mt-4 space-y-3">
            {useFactors.map((item) => (
              <li key={item.mark} className="flex gap-3">
                <span className="flex h-7 min-w-7 shrink-0 items-center justify-center rounded-full bg-sky-600 text-xs font-bold text-white">
                  {item.mark}
                </span>
                <p className="text-[15px] leading-7">{item.text}</p>
              </li>
            ))}
          </ol>
          <Fraction
            label="Engine kms. per day per engine in use ="
            numerator="Engine kms."
            denominator="Engine days in use"
          />
        </section>

        <section className="mt-4 rounded-2xl border border-slate-200 bg-white px-5 py-5 shadow-sm sm:px-6">
          <h2 className="text-lg font-bold leading-7 text-emerald-800">{lineTitle}</h2>
          <p className="mt-3 text-[15px] leading-7">{line}</p>
          <Fraction
            label="Engine kms. per day per eigine on line ="
            numerator="Engine kms."
            denominator="Engine days on line"
          />
        </section>

        <section className="mt-4 rounded-2xl border border-slate-200 bg-white px-5 py-5 shadow-sm sm:px-6">
          <h2 className="text-lg font-bold leading-7 text-amber-800">{fuelKmTitle}</h2>
          <p className="mt-3 text-[15px] leading-7">{fuelKm}</p>
          <Fraction
            label="Quantity of fuel consumed per engine km by service ="
            numerator="Quantity of Fuel Consumed"
            denominator="Engine kms."
          />
        </section>

        <section className="mt-4 rounded-2xl border border-slate-200 bg-white px-5 py-5 shadow-sm sm:px-6">
          <h2 className="text-lg font-bold leading-7 text-rose-800">{fuelGrossTitle}</h2>
          <p className="mt-3 text-[15px] leading-7">{fuelGross}</p>
          <Fraction numerator="Quantity of Fuel Consumed x 1000" denominator="Gross Tonne kms." />
          <p className="mt-4 text-[15px] leading-7">{traction}</p>
        </section>
      </div>
    </div>
  )
}
