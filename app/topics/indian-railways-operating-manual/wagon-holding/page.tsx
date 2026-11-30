import Link from 'next/link'

export const metadata = {
  title: 'Wagon Holding | AOM Adda',
}

const heading = 'Wagon Holding'

const detentionChecks: [string, string][] = [
  ['1', 'outside signals or at stations adjacent to Goods Terminals,'],
  ['2', 'in shunting operations at road side stations and'],
  ['3', 'enroute detentions for various reasons should be exercised regularly.'],
]

const engineMeasures: [string, string][] = [
  ['a', 'Running of the Goods Trains on proper path: For this, the Master Charts have to be properly framed and consolidated.'],
  ['b', 'Proper co-ordination between Control and Line Staff.'],
  ['c', 'Reduction in Terminal detention of Locos by proper monitoring co-ordination and working of Yard Staff, C&W Staff etc.'],
  ['d', 'Judicious ordering of Trains and Right time starts of Goods Trains.'],
  ['e', 'Proper controlling, judicious crossings and preferences.'],
  ['f', 'Loop Lines on critical block sections should not be generally blocked.'],
  ['g', 'Stabling and picking up of load should be judicious and properly planned.'],
  ['h', 'Loco pilot should run at maximum permissible speed subject to restrictions.'],
  ['i', 'Light Engines can be coupled or attached to trains in order to save path and energy.'],
  ['j', 'Light Engines (Single or Couple) should run at maximum permissible speed, for which they are fit, subject to speed restrictions'],
  ['k', 'Signals must be taken off promptly at Stations. Distant/Warner Signals must always be taken off promptly.'],
  ['l', 'Tangible authority to proceed should be handed over at the appointed place instead of getting the train slowed down in front of the Station for handing over the Authority from the Platform.'],
  ['m', 'Trains should be run through Main Line (as far as possible) since looping results in extra time on run.'],
  ['n', 'Locomotives should be in good working order and staff should be well versed in Loco operations and trouble shooting.'],
  ['o', 'Hauling capacity of the Locomotives should be properly utilised.'],
  ['p', 'Engineering speed restrictions should be regularly reviewed and reduced by maximising the output of the Engineering staff and machines. Due care and foresight in offering blocks for track maintenance should be exercised.'],
  ['q', 'Regular foot plating by officers and staff involved in operations, motivates train crew and alerts the line staff.'],
  ['r', 'Effective control over traffic yards to reduce other engine hours, detention to locos at important loading/unloading points and industrial sidings.'],
  ['s', 'The factors adversely affecting the Locomotive utilisation, speed of goods train, terminal detention etc. should be got analysed by suitable multi departmental teams and remedial measures taken.'],
  ['t', 'Incentive schemes for motivation of staff connected with Goods Operation, so as to improve Engine utilisation Special watch on Loco pilots loosing time on run and not running on maximum permissible speed.'],
]

function SectionTitle({
  mark,
  title,
  titleClassName,
  badgeClassName,
}: {
  mark: string
  title: string
  titleClassName: string
  badgeClassName: string
}) {
  return (
    <h2 className={`flex items-center gap-3 text-lg font-bold ${titleClassName}`}>
      <span
        className={`flex h-8 min-w-8 shrink-0 items-center justify-center rounded-full px-2 text-xs font-bold text-white ${badgeClassName}`}
      >
        {mark}
      </span>
      {title}
    </h2>
  )
}

function MarkedList({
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

export default function WagonHoldingPage() {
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
          <p className="text-[15px] leading-7">
            For a given amount of originating loading and receipts of loaded wagons from other Railways and
            making an allowance for percentage of stock out of commission for repairs, etc., there is an
            optimum number of wagons that a Railway, and separately its constituent divisions, should hold to
            maintain the fluidity of transport system. More wagons than the optimum number might lead to
            increase in the repairs and maintenance percentage, heavier detentions to wagons and trains and
            transport bottlenecks, i.e. more congestion in sidings, yards and sections without a proportionate
            increase in the tonnes lifted, or in the efficiency of operations. Similarly, excessive shortage of
            Wagons may lead to loss of traffic. Proper estimation and projection of requirement, proper
            planning and working at various stages of freight operations is necessary for keeping wagon holding
            low. &quot;Ineffective Stock&quot; percentage should also be kept minimum.
          </p>
        </section>

        <section className="mt-4 rounded-2xl border border-slate-200 bg-white px-5 py-5 shadow-sm sm:px-6">
          <SectionTitle
            mark="i"
            title="Interchange Balance:"
            titleClassName="text-teal-700"
            badgeClassName="bg-teal-600"
          />
          <p className="mt-3 text-[15px] leading-7">
            Maintenance of the interchange target is an indication of a Railway&apos;s overall operating
            performance and its efforts to meet inter railway obligations, hence interchange balance should not
            be very high, even when maximum trains are interchanged. However, attempts should be made to see
            that on busy sections, interchange is not only confined to few hours of the day but uniformly
            distributed.
          </p>
        </section>

        <section className="mt-4 rounded-2xl border border-slate-200 bg-white px-5 py-5 shadow-sm sm:px-6">
          <SectionTitle
            mark="ii"
            title="Load of trains:"
            titleClassName="text-emerald-700"
            badgeClassName="bg-emerald-600"
          />
          <p className="mt-3 text-[15px] leading-7">
            A train is a unit of transport. Depending upon the load, suitable loco is provided for its haulage.
            In order to get the optimum use of motive power and to increase the capacity utilisation and
            throughput, each Locomotive is given a load approximately to the maximum hauling capacity, unless
            operating necessity requires utilisation of a loco for lesser load. The stations should also ensure
            that wagons are loaded to the carrying capacity or the minimum weight prescribed for some
            commodities.
          </p>
        </section>

        <section className="mt-4 rounded-2xl border border-slate-200 bg-white px-5 py-5 shadow-sm sm:px-6">
          <SectionTitle
            mark="iii"
            title="Loading and Unloading:"
            titleClassName="text-sky-700"
            badgeClassName="bg-sky-600"
          />
          <p className="mt-3 text-[15px] leading-7">
            To optimise the loading is one of the most important items in freight operations because it is
            through loading that Railway earns the maximum revenue. Similarly, unloading is necessary so that
            wagon becomes available for next loading. Reducing the time taken for loading/unloading by
            technology upgradation and other strategies in co-ordination with the customers has to be
            endeavored.
          </p>
        </section>

        <section className="mt-4 rounded-2xl border border-slate-200 bg-white px-5 py-5 shadow-sm sm:px-6">
          <SectionTitle
            mark="Iv"
            title="Empty Running:"
            titleClassName="text-amber-700"
            badgeClassName="bg-amber-600"
          />
          <p className="mt-3 text-[15px] leading-7">
            Ideally it is waste of transport capacity to run a wagon empty or with light load, but much of
            empty running is inescapable on account of the unbalanced nature and quantity of outward and inward
            traffic at terminals and necessity of supplying empty wagons. Certain special type of wagons for
            POL, Steel, Coal, Natural Gas, Ammonia, LPG etc. have to be generally run empty to the loading
            points. Operating skill lies in avoiding or reducing the extent of empty haulage and cross movements
            of similar type of empty stock.
          </p>
        </section>

        <section className="mt-4 rounded-2xl border border-slate-200 bg-white px-5 py-5 shadow-sm sm:px-6">
          <SectionTitle
            mark="v"
            title="Despatch in Block Rakes:"
            titleClassName="text-violet-700"
            badgeClassName="bg-violet-600"
          />
          <p className="mt-3 text-[15px] leading-7">
            Despatching of wagons in small numbers always means transit delay while a block load can go direct
            to the farthest destination skipping many yards, thereby eliminating detention that the wagons
            might have suffered in the intermediate yards. Piecemeal wagons passing through a number of
            marshalling yards, where they have to be combined with other wagons to form train loads, cause huge
            amount of work for the staff and result in loss of efficiency, avoidable delay, anxiety and
            uncertainty regarding their arrival at destination. Unit train movement, i.e. a train load
            consigned by single consignee to single consignor, is ideal. Consignees can also be motivated to
            club their Indents to get trainload and block rakes. Also two points loading on same engine run can
            improve wagon usage. Close circuit rake movement can also be resorted to between selected pair of
            stations or rakes. Maintaining the purity of freight rakes has also to be ensured.
          </p>
        </section>

        <section className="mt-4 rounded-2xl border border-slate-200 bg-white px-5 py-5 shadow-sm sm:px-6">
          <SectionTitle
            mark="vi"
            title="Long Distance Trains:"
            titleClassName="text-rose-700"
            badgeClassName="bg-rose-600"
          />
          <p className="mt-3 text-[15px] leading-7">
            It is an age-old principle of operations that full train loads should be formed at the earliest
            point for the longest possible distance. Long distance trains should have least stoppages like long
            distance passenger trains. Trains can also be run as &quot;crack trains&quot; or Link Train. A crack
            train/Link Train is a train when the same crew (and engine if possible) instead of &quot;Signing
            off&quot; at the intermediate crew changing point works a train to farther junction. Thus, a train
            running from Ujjain to Godhra or vice versa without Crew/Guard change at Ratlam can be run as X
            &apos;Crack&apos;. The Crew can also be utilised on &apos;Crack&apos; basis when the same Crew
            perform a round trip without &quot;Signing off&quot; at the outstation and is promptly provided a
            load so that Crew returns to its Head Quarters within normal duty hours.
          </p>
        </section>

        <section className="mt-4 rounded-2xl border border-slate-200 bg-white px-5 py-5 shadow-sm sm:px-6">
          <SectionTitle
            mark="vii"
            title="Wagon Turn Round:"
            titleClassName="text-indigo-700"
            badgeClassName="bg-indigo-600"
          />
          <div className="mt-3 space-y-3 text-[15px] leading-7">
            <p>
              The interval between two successive loadings calculated from the time a wagon is placed for
              loading till the time it again becomes available for reloading is the actual turn round. As the
              calculations for individual wagons in the manner stated above are not practicable, the following
              statistical formula is generally used:
            </p>
            <p className="rounded-xl border border-indigo-200 bg-indigo-50 px-4 py-3 text-center font-semibold text-indigo-900">
              Wagon Turn Round (T) = S / (L+R)
            </p>
            <p>
              Where &apos;S&apos; stand for the effective daily wagon holding or midnight wagon balance of a day
              (excluding sick, POH wagons in or waiting for shops, like departmental wagons, wagons lent for
              departmental use, and the wagons used for coaching traffic). &apos;L&apos; stands for the total
              number of wagons loaded on the Division/Railways plus the wagons loaded at Transhipment Point,
              &apos;R&apos; stands for the total number of loaded wagons received from other Railway/Divisions.
            </p>
            <p>
              Thus, for example, if a Division loads 350 Wagons on BG (including 50 BG Wagons loaded through
              transhipment of MG Wagons), 150 inward loaded wagons are received from other Divisions and its
              effective wagon holding at the end of the day (midnight) is 2250 wagons, the Divisional Wagon
              turn round will be 4.5 days.
            </p>
            <p className="rounded-xl border border-indigo-200 bg-indigo-50 px-4 py-3 text-center font-semibold text-indigo-900">
              i.e. 2250 / (350+150) = 2250 / 500 = 4.5 days WTR (Wagon Turn Round)
            </p>
          </div>
        </section>

        <section className="mt-4 rounded-2xl border border-slate-200 bg-white px-5 py-5 shadow-sm sm:px-6">
          <SectionTitle
            mark="viii"
            title="Detention to Trains and Wagons:"
            titleClassName="text-cyan-700"
            badgeClassName="bg-cyan-600"
          />
          <div className="mt-4 rounded-xl border border-cyan-100 bg-cyan-50/60 px-4 py-4">
            <h3 className="flex items-center gap-3 font-bold text-cyan-800">
              <span className="flex h-7 min-w-7 shrink-0 items-center justify-center rounded-full bg-cyan-600 px-2 text-xs font-bold text-white">
                a
              </span>
              Detention to Trains:
            </h3>
            <p className="mt-3 text-[15px] leading-7">A check on the detention to trains</p>
            <MarkedList items={detentionChecks} badgeClassName="bg-cyan-600" />
          </div>
          <div className="mt-3 rounded-xl border border-cyan-100 bg-cyan-50/60 px-4 py-4">
            <h3 className="flex items-center gap-3 font-bold text-cyan-800">
              <span className="flex h-7 min-w-7 shrink-0 items-center justify-center rounded-full bg-cyan-600 px-2 text-xs font-bold text-white">
                b
              </span>
              Detention to Wagons:
            </h3>
            <p className="mt-3 text-[15px] leading-7">
              Close watch should be kept on the areas, e.g. Marshalling Yards, Goods Terminals, Stabling Points
              etc., where wagons are likely to suffer avoidable detention during various phases. Although this
              is watched through periodical data, special attention should be paid to pockets, where piecemeal
              Wagons suffer prolonged detention and often remain out of sight.
            </p>
          </div>
        </section>

        <section className="mt-4 rounded-2xl border border-slate-200 bg-white px-5 py-5 shadow-sm sm:px-6">
          <SectionTitle
            mark="Ix"
            title="Engine Utilisation:"
            titleClassName="text-orange-700"
            badgeClassName="bg-orange-600"
          />
          <p className="mt-3 text-[15px] leading-7">
            Engines being costly resources their utilization have to be carefully monitored. Some of the
            measures for improving Engine Utilizations are as under:
          </p>
          <MarkedList items={engineMeasures} badgeClassName="bg-orange-600" />
        </section>

        <section className="mt-4 rounded-2xl border border-slate-200 bg-white px-5 py-5 shadow-sm sm:px-6">
          <SectionTitle
            mark="x"
            title="Average Speed of Goods Trains:"
            titleClassName="text-fuchsia-700"
            badgeClassName="bg-fuchsia-600"
          />
          <div className="mt-3 space-y-3 text-[15px] leading-7">
            <p>The average speed of goods trains is calculated by the following formula:-</p>
            <p className="rounded-xl border border-fuchsia-200 bg-fuchsia-50 px-4 py-3 text-center font-semibold text-fuchsia-900">
              Speed = (Average No. of Goods Trains X Distance travelled by each train in 24 hrs.) / Total time
              taken by all the Goods Trains run.
            </p>
            <p>
              The distance and the time taken are calculated from the Control Charts. Thus all detention to
              Goods Trains enroute enters into calculation and has the effect of bringing down the average
              speed. Almost all the factors affecting engine utilisation play part in the average speed of
              goods trains, the difference being that in the calculation of average speed of goods trains, the
              detention at originating point and terminating point as well as the Light Engine Running are not
              taken into consideration. While computing average speed of freight trains
            </p>
          </div>
        </section>
      </div>
    </div>
  )
}
