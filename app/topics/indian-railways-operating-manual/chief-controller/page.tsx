import Link from 'next/link'

export const metadata = {
  title: 'Chief Controller | AOM Adda',
}

const heading = 'Chief Controller'

const inCharge: [string, string][] = [
  ['i', 'A review of previous day\'s performance to confirm that all forecasts made have been fully met. For shortfalls, cogent reasons have to be pinpointed to prevent recurrence'],
  ['ii', 'Prepare current forecast indicating assistance needed from Hedquarters, adjoining Divisions, railways'],
  ['iii', 'These will generally relate to interchange, loading and locomotive utilisation'],
  ['iv', 'Checking control charts and bringing to the notice of the Senior Divisional Operations Manager/Divisional Operations Manger all avoidable detention to trains.'],
  ['v', 'Punctuality performance with particular reference to trains which lost punctuality'],
  ['vi', 'Maintaining statistics regarding the punctuality of passenger trains.'],
  ['vii', 'Scrutiny of stock papers, Monitoring interchange obligations.'],
  ['viii', 'Watching detention to stock at stations and terminals'],
  ['ix', 'Watching the work of marshalling yards/freight terminals.'],
  ['x', 'Maintaining liaison with neighbouring Divisions'],
  ['xi', 'Watching utilisation of loco and their terminal detention.'],
  ['xii', 'Checking duty hours of running staff and balancing of crews.'],
  ['xiii', 'Granting engineering blocks, power blocks etc.,'],
  ['xiv', 'Attending control office in cases of accident'],
  ['xv', 'Establishment work of control office'],
]

const movement: [string, string][] = [
  ['i', 'Running of goods trains, preparing interchange forecast, and monitoring the same, loco utilisation and passenger and goods train operations in general.'],
  ['ii', 'Allotting empty stock/rakes to loading stations in accordance with current priority regulations along with Dy. Chief Controller (Stock) ,maintaining constant touch with adjacent divisions through regular conference to facilitate the smooth flow of traffic.'],
  ['iii', 'Dealing immediately with significant detentions or transport bottlenecks and other unusuals.'],
  ['iv', 'Keeping constant touch with the working of major terminals & Marshalling yards and taking timely action to deal with congestion.'],
  ['v', 'Giving advice of serious accidents to all concerned, and taking, charge of the affected sections.'],
  ['vi', 'Supervising the running of oversized consignments.'],
  ['vii', 'Maintaining liaison with the Power Controller.'],
  ['viii', 'Co-ordinate the work of various Section Controllers.'],
  ['ix', 'Maintain discipline among control staff in the absence of Chief Controller.'],
  ['x', 'Maintain co-ordination and liaison with various functionaries involved in train running.'],
]

const stock: [string, string][] = [
  ['i', 'Scrutinising the indent register in details with regard to the oldest date of registration, nature of goods and type of stock required for lifting goods as per the oldest date of registration.'],
  ['ii', 'Checking Divisional stock report and position of empties.'],
  ['iii', 'Checking of different stock reports received from the various points and planning in advance the supply of stock, loading and clearance keeping in view interchange obligation and orders received'],
  ['iv', 'Checking transhipment activity'],
  ['v', 'Chasing movements of stock as per supply order issued on the previous day.'],
  ['vi', 'Keeping a close watch over hot axle, special type and unconnected wagons.'],
  ['vii', 'Cross checking the daily Restriction Bulletin with Restriction Messages received from HQ office and issuing the same.'],
  ['viii', 'Assisting the Sr. DOM/DOM in allotments.'],
  ['ix', 'Keeping a close watch over the movements of seasonal perishable traffic and supply of suitable stock for its clearance.'],
  ['x', "Watching movements of damaged loaded stock in sick line and yards on their division."],
  ['xi', "Informing all major customers about their inward trains' expected arrival based on FOIS pipe line, Optimising loading, unloading, transhipment etc."],
]

const punctuality: [string, string][] = [
  ['i', 'Ensuring punctuality of passenger trains in system'],
  ['ii', 'Ensuring punctuality at the start of all outgoing passenger train'],
  ['iii', 'Maintaining Detention Reports of Coaching trains'],
  ['iv', 'Ensure that late running trains make up time'],
]

function Points({
  items,
  badgeClassName,
}: {
  items: [string, string][]
  badgeClassName: string
}) {
  return (
    <ul className="mt-3 space-y-2">
      {items.map(([mark, text]) => (
        <li
          key={`${mark}-${text}`}
          className="flex gap-3 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5"
        >
          <span
            className={`flex h-7 min-w-7 shrink-0 items-center justify-center rounded-full px-2 text-xs font-bold text-white ${badgeClassName}`}
          >
            {mark}
          </span>
          <span className="text-[15px] leading-7">{text}</span>
        </li>
      ))}
    </ul>
  )
}

export default function ChiefControllerPage() {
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
          <h2 className="text-lg font-bold text-teal-700">Chief Controller (In-charge):</h2>
          <p className="mt-3 text-[15px] leading-7">
            The Chief controller is in- overall charge of control office and is responsible for the total
            transportation of the Division on day to day basis. His duties include-
          </p>
          <Points items={inCharge} badgeClassName="bg-teal-600" />
        </section>

        <section className="mt-4 rounded-2xl border border-slate-200 bg-white px-5 py-5 shadow-sm sm:px-6">
          <h2 className="text-lg font-bold text-indigo-700">
            Chief controller (Movement)/Dy. Chief Controller / Shift duty:
          </h2>
          <p className="mt-3 text-[15px] leading-7">He is responsible for:</p>
          <Points items={movement} badgeClassName="bg-indigo-600" />
        </section>

        <section className="mt-4 rounded-2xl border border-slate-200 bg-white px-5 py-5 shadow-sm sm:px-6">
          <h2 className="text-lg font-bold text-amber-700">Chief Controller (stock) / Dy. Chief Controller:</h2>
          <p className="mt-3 text-[15px] leading-7">He is responsible for:</p>
          <Points items={stock} badgeClassName="bg-amber-600" />
        </section>

        <section className="mt-4 rounded-2xl border border-slate-200 bg-white px-5 py-5 shadow-sm sm:px-6">
          <h2 className="text-lg font-bold text-rose-700">Duties of Deputy Chief Controller (Punctuality):</h2>
          <Points items={punctuality} badgeClassName="bg-rose-600" />
        </section>
      </div>
    </div>
  )
}
