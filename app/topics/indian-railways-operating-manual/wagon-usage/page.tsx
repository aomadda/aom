import Link from 'next/link'

export const metadata = {
  title: 'Wagon Usage | AOM Adda',
}

const heading = 'Wagon Usage'

const startingTitle = 'Average Starting Wagon Load:'

const startingSteps = [
  {
    mark: '1',
    text: 'This figure is compiled separately for coal and coke, heavy merchandise and lightmerchandise, thus affording an indication of the extent to which wagon space is utilised by stations from which traffic originates. It is extremely important that wagons be given as full a load as possible because this means economy, in wagon usage and hence engine power and less strain on line and yard capacity. Even a slight improvement in the starting wagon load can mean a tremendous saving to the Railway.',
  },
  {
    mark: '2',
    text: 'The result is calculated by dividing the number of tonnes loaded by the number of wagons loaded (in terms of four wheelers), CR and TR vans as also wagons used for live stock and departmental purposes, however, are excluded.',
  },
]

const kilometresTitle = 'Wagon Kilometres per Wagon Day:'

const kilometresSteps = [
  {
    mark: '1',
    text: 'This figure is a measure of wagon mobility and indicates the average number of kilometres moved by a wagon, on the average, per day, both loaded and empty journeys being included. Delays in marshalling yards, delays at stations when loading or unloading, delays in clearance from roadside stations, decrease in average speed of goods trains, increase in the number of wagons awaiting repairs, and shorter loads of trains are some of the factors normally responsible for poor mobility.',
  },
  {
    mark: '2',
    text: 'This result is obtained by dividing wagon kilometres by wagon days which is the product of daily average number of wagons on line and number of days in period.',
  },
]

const netTitle = 'Net Tonne Kilometres per Wagon Day:'

const netSteps = [
  {
    mark: '1',
    text: 'This unit is a measure of the revenue earning work done by the wagons and reflects both mobility and loading. A decrease in this figure may be due interalia to any of the causes which effect the figure of wagon kilometres per wagon day. The proportion of loaded to total wagon kilometer age, the average loaded wagon and the relative amount of heavy and light merchandise carried, are some of the other factors which may effect this figure.',
  },
  {
    mark: '2',
    text: 'The numerator in this case is the net tonne kilometres (excluding departmental) and the denominator wagon days.',
  },
]

const turnTitle = 'Wagon Turn Round:'

const turn =
  'This future expresses the ratio between the total number of serviceable wagons on a Railway and the number of wagons required daily for effective use on the railway for its outward, inward and transhipment traffic. Stated in a different way, wagon turn round represents the average period of time in which a particular wagon completes its average loaded trip and after which it again becomes available for loading.'

const runTitle = 'Average Wagon Load during the Run:'

const runSteps = [
  {
    mark: '1',
    text: 'This unit is a good index of wagon utilisation as it refers to the average load of all loaded wagons carried. It suffers from the draw back that it does not directly reflect the performance of the division, gauge or railway to which it applies, as only a proportion of the loaded wagons carried is loaded locally and the balance consists of both received traffic and cross traffic.',
  },
  {
    mark: '2',
    text: 'For obtaining this figure net tonne kilometres are divided by loaded wagon kilometres, (the figure relating to departmental trains are excluded).',
  },
]

function Fraction({
  label,
  numerator,
  denominator,
}: {
  label: string
  numerator: string
  denominator: string
}) {
  return (
    <div className="mt-4 flex flex-wrap items-center gap-3 rounded-xl border border-indigo-100 bg-indigo-50/70 px-4 py-4">
      <span className="text-[15px] font-semibold leading-7 text-indigo-950">{label}</span>
      <span className="inline-flex min-w-44 flex-col items-center text-center text-[15px] leading-6">
        <span className="px-3">{numerator}</span>
        <span className="my-1 h-px w-full bg-indigo-400" />
        <span className="px-3">{denominator}</span>
      </span>
    </div>
  )
}

function Steps({
  items,
  badge,
}: {
  items: { mark: string; text: string }[]
  badge: string
}) {
  return (
    <ol className="mt-4 space-y-3">
      {items.map((item) => (
        <li key={item.mark} className="flex gap-3">
          <span
            className={`flex h-7 min-w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold text-white ${badge}`}
          >
            {item.mark}
          </span>
          <p className="text-[15px] leading-7">{item.text}</p>
        </li>
      ))}
    </ol>
  )
}

export default function WagonUsagePage() {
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
          <h2 className="text-lg font-bold leading-7 text-sky-800">{startingTitle}</h2>
          <Steps items={startingSteps} badge="bg-sky-600" />
          <Fraction
            label="Average Starting Wagon Load ="
            numerator="Tonnes Loaded"
            denominator="No. of Wagons Loaded"
          />
        </section>

        <section className="mt-4 rounded-2xl border border-slate-200 bg-white px-5 py-5 shadow-sm sm:px-6">
          <h2 className="text-lg font-bold leading-7 text-emerald-800">{kilometresTitle}</h2>
          <Steps items={kilometresSteps} badge="bg-emerald-600" />
          <Fraction
            label="Wagon Km. Per Wagon day ="
            numerator="Wagon Kms."
            denominator="Wagon Days"
          />
        </section>

        <section className="mt-4 rounded-2xl border border-slate-200 bg-white px-5 py-5 shadow-sm sm:px-6">
          <h2 className="text-lg font-bold leading-7 text-violet-800">{netTitle}</h2>
          <Steps items={netSteps} badge="bg-violet-600" />
          <Fraction
            label="Net Tonne km. Per wagon day ="
            numerator="Net Tonne kms."
            denominator="Wagon days"
          />
        </section>

        <section className="mt-4 rounded-2xl border border-slate-200 bg-white px-5 py-5 shadow-sm sm:px-6">
          <h2 className="text-lg font-bold leading-7 text-amber-800">{turnTitle}</h2>
          <p className="mt-3 text-[15px] leading-7">{turn}</p>
          <Fraction
            label="Wagon Turn Round ="
            numerator="No. of effective wagon holding"
            denominator="Loaded Wagons + Loaded received wagons"
          />
        </section>

        <section className="mt-4 rounded-2xl border border-slate-200 bg-white px-5 py-5 shadow-sm sm:px-6">
          <h2 className="text-lg font-bold leading-7 text-rose-800">{runTitle}</h2>
          <Steps items={runSteps} badge="bg-rose-600" />
          <Fraction
            label="Average Wagon Load during the run ="
            numerator="Net Tonnes Kms."
            denominator="Loaded Wagon kms."
          />
        </section>
      </div>
    </div>
  )
}
