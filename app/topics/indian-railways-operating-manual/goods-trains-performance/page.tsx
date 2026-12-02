import Link from 'next/link'

export const metadata = {
  title: 'Goods Trains Performance | AOM Adda',
}

const heading = 'Goods Trains Performance'

const speedTitle = 'Average Speed of Goods Trains:'

const speedStep1 =
  "This result is calculated separately for 'through goods trains' and all goods trains and is arrived at by dividing the total train kilometres by total train engine hours of the concerned service. Detentions to goods trains at roadside stations enter into the calculations and have therefore the effect of bringing down average speeds."

const speedLead = 'Some of the factors on which the average speed of goods trains depends are:'

const speedFactors = [
  {
    mark: 'a',
    text: 'The proportion of the density of trains to the sectional capacity. The nearer a section is worked to its sectional capacity, the proper the speeds obtained.',
  },
  {
    mark: 'b',
    text: 'Hauling power of the engines used, quality of coal and quality and adequacy of water supply, standard of maintenance of engines and time taken by loco pilots for loco requirements.',
  },
  { mark: 'c', text: 'Loads of trains.' },
  { mark: 'd', text: 'Condition of rolling stock, particularly the brake power available.' },
  { mark: 'e', text: 'Standards and maintenance of signalling and interlocking.' },
  {
    mark: 'f',
    text: 'Facilities at watering stations, facilities at roadside stations to complete shunting in the minimum time and shorter block sections which will increase the sectional capacity.',
  },
  {
    mark: 'g',
    text: 'Engineering restrictions \u2013 permanent and temporary gradients and curves.',
  },
]

const netLoadTitle = 'Average Net Train Loads (in tonnes):'

const netLoad =
  'This figure refers to the average freight load carried in tonnes, i.e., to that portion of load which earns revenue for the railway.'

const grossTitle = 'Average Gross Train Loads (in tonnes):'

const gross =
  'This figure represents the average overall load of goods trains i.e. the freight load plus the weight of the rolling stock.'

const grossLead = 'The principal factors affecting this figure are:'

const grossFactors = [
  { mark: '1', text: 'The tractive capacity of engines on goods train services.' },
  { mark: '2', text: 'The gradients on various sections of the line.' },
  { mark: '3', text: 'The nature of goods carried.' },
]

const shuntingTitle = 'Shunting Engine Kilometres per 100 Train Kilometres:'

const shuntingSteps = [
  {
    mark: '1',
    text: 'This figure indicates the amount of non-revenue earning work done per 100 train kilometres (Goods and proportion of mixed). Its value is affected mainly by the load of goods trains, and the amount of terminal work involved.',
  },
  {
    mark: '2',
    text: 'However, for the same division or/railway, the pattern of traffic remaining the same, rise in this figure is indicative of wasteful shunting.',
  },
]

const engineTitle = 'Net Tonne Kilometres per Engine Hour:'

const engine =
  'The figure of net tonne kilometres per Engine hour is a very useful index of the efficiency of freight working on a division. Net tonne kilometres indicate the amount of revenue earning work done while engine hour measure the cost of if doing it.'

const engineLead = 'A decrease in net tonne Kilometres per engine hour may be due to factors such as:'

const engineFactors = [
  {
    mark: '1',
    text: 'Shunting engine hours not using cut down in proportion to the decrease in traffic offering.',
  },
  {
    mark: '2',
    text: 'Increase in departmental, assistance required, assisting hot required and light engine running.',
  },
  {
    mark: '3',
    text: 'Decreasing in the average train and or the average speed of goods train.',
  },
  {
    mark: '4',
    text: 'Decrease in the average starting wagon load or in the wagon loads of wagons received from other divisions.',
  },
  { mark: '5', text: 'Increase in the proportion of unbalanced traffic.' },
  { mark: '6', text: 'The type of traffic carried heavy or light.' },
]

const detentionTitle = 'Average Detention per Wagon:'

const detentionItems = [
  { mark: '1', text: 'All wagons' },
  { mark: '2', text: 'Through loaded wagons:' },
]

const detention =
  'Detention suffered by stock in a yard depends, interalia, on the layout of the yard and on the number of trains per day that can be despatched in various directions. Target figures have been laid down for each yard for detentions to all wagons and through loaded wagons. Such targets take into consideration the condition of work and facilities available in the yard concerned. Detentions in excess of this figure indicate inefficient yard work. Lesser detentions mean lesser cost of handling wagons in yards.'

const dealtTitle = 'Number of Wagons Dealt with per Shunting Engine Hour:'

const dealt =
  'The number of wagons that a given yard can deal with per shunting hour depends, interalia, on its layout. Accordingly a target figure has been prescribed for each yard to enable the efficiency of yard work to be gauged. As shunting involves cost, the higher this result, greater the efficiency of the yard.'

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

function Points({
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
            className={`flex h-7 min-w-7 shrink-0 items-center justify-center rounded-full px-2 text-xs font-bold text-white ${badge}`}
          >
            {item.mark}
          </span>
          <p className="text-[15px] leading-7">{item.text}</p>
        </li>
      ))}
    </ol>
  )
}

export default function GoodsTrainsPerformancePage() {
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
          <h2 className="text-lg font-bold leading-7 text-sky-800">{speedTitle}</h2>
          <div className="mt-4 flex gap-3">
            <span className="flex h-7 min-w-7 shrink-0 items-center justify-center rounded-full bg-sky-600 text-xs font-bold text-white">
              1
            </span>
            <p className="text-[15px] leading-7">{speedStep1}</p>
          </div>
          <Fraction
            label="Average Speed of Goods Trains ="
            numerator="Train kms."
            denominator="Train Engine hours."
          />
          <div className="mt-4 flex gap-3">
            <span className="flex h-7 min-w-7 shrink-0 items-center justify-center rounded-full bg-sky-600 text-xs font-bold text-white">
              2
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-[15px] leading-7">{speedLead}</p>
              <ol className="mt-3 space-y-3">
                {speedFactors.map((item) => (
                  <li key={item.mark} className="flex gap-3">
                    <span className="flex h-7 min-w-7 shrink-0 items-center justify-center rounded-full bg-emerald-600 text-xs font-bold text-white">
                      {item.mark}
                    </span>
                    <p className="text-[15px] leading-7">{item.text}</p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        <section className="mt-4 rounded-2xl border border-slate-200 bg-white px-5 py-5 shadow-sm sm:px-6">
          <h2 className="text-lg font-bold leading-7 text-teal-800">{netLoadTitle}</h2>
          <p className="mt-3 text-[15px] leading-7">{netLoad}</p>
          <Fraction label="Average Net Train Loads =" numerator="Net Tonne kms." denominator="Train kms." />
        </section>

        <section className="mt-4 rounded-2xl border border-slate-200 bg-white px-5 py-5 shadow-sm sm:px-6">
          <h2 className="text-lg font-bold leading-7 text-amber-800">{grossTitle}</h2>
          <p className="mt-3 text-[15px] leading-7">{gross}</p>
          <Fraction label="Average Gross Train Loads =" numerator="Gross Tonne kms." denominator="Train kms." />
          <p className="mt-4 text-[15px] leading-7">{grossLead}</p>
          <Points items={grossFactors} badge="bg-amber-600" />
        </section>

        <section className="mt-4 rounded-2xl border border-slate-200 bg-white px-5 py-5 shadow-sm sm:px-6">
          <h2 className="text-lg font-bold leading-7 text-rose-800">{shuntingTitle}</h2>
          <div className="mt-4 flex gap-3">
            <span className="flex h-7 min-w-7 shrink-0 items-center justify-center rounded-full bg-rose-600 text-xs font-bold text-white">
              1
            </span>
            <p className="text-[15px] leading-7">{shuntingSteps[0].text}</p>
          </div>
          <Fraction
            label="Shunting Engine kms. per 100 Train kms. ="
            numerator="Shunting kms. x 100"
            denominator="Train kms."
          />
          <div className="mt-4 flex gap-3">
            <span className="flex h-7 min-w-7 shrink-0 items-center justify-center rounded-full bg-rose-600 text-xs font-bold text-white">
              2
            </span>
            <p className="text-[15px] leading-7">{shuntingSteps[1].text}</p>
          </div>
        </section>

        <section className="mt-4 rounded-2xl border border-slate-200 bg-white px-5 py-5 shadow-sm sm:px-6">
          <h2 className="text-lg font-bold leading-7 text-violet-800">{engineTitle}</h2>
          <p className="mt-3 text-[15px] leading-7">{engine}</p>
          <Fraction
            label="Net Tonne Kilometers per Engine Hours ="
            numerator="Net Tonne kms."
            denominator="Engine hours"
          />
          <p className="mt-4 text-[15px] leading-7">{engineLead}</p>
          <Points items={engineFactors} badge="bg-violet-600" />
        </section>

        <section className="mt-4 rounded-2xl border border-slate-200 bg-white px-5 py-5 shadow-sm sm:px-6">
          <h2 className="text-lg font-bold leading-7 text-fuchsia-800">{detentionTitle}</h2>
          <Points items={detentionItems} badge="bg-fuchsia-600" />
          <p className="mt-4 text-[15px] leading-7">{detention}</p>
          <Fraction
            label="Average Detention per Wagon ="
            numerator="Total Detention Hours"
            denominator="No. of Wagons despatched"
          />
        </section>

        <section className="mt-4 rounded-2xl border border-slate-200 bg-white px-5 py-5 shadow-sm sm:px-6">
          <h2 className="text-lg font-bold leading-7 text-cyan-800">{dealtTitle}</h2>
          <p className="mt-3 text-[15px] leading-7">{dealt}</p>
          <Fraction
            label="No. of wagons dealt with per shunting engine hour ="
            numerator="No. of Wagons dealt with"
            denominator="Shunting Engine hours"
          />
        </section>
      </div>
    </div>
  )
}
