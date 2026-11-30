import Link from 'next/link'

export const metadata = {
  title: 'Planning of Locomotives | AOM Adda',
}

const heading = 'Planning of Locomotives'

const barChartItems: [string, string][] = [
  ['a', 'time taken by running train'],
  ['b', 'time taken for Crew Changing'],
  ['c', 'time for Fuelling (Diesel Locos)'],
  ['d', 'time taken for Loco inspection'],
  ['e', 'time for repairs on line'],
  ['f', 'time for Light Engine running'],
  ['g', 'time taken for Shunting'],
  ['h', 'time spent at terminal/ destination'],
  ['i', 'enroute detention.'],
]

const pathItems: [string, string][] = [
  ['i', 'Find out line capacity of the section.'],
  ['ii', 'To highlight the set of suitable paths for guidance of Control, which can be used for, goods train ordering also.'],
  ['iii', 'To prepare tentative goods train time table for selected express stream of trains.'],
]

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

export default function PlanningOfLocomotivesPage() {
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
          <h2 className="flex items-center gap-3 text-lg font-bold text-teal-700">
            <span className="flex h-8 min-w-8 shrink-0 items-center justify-center rounded-full bg-teal-600 px-2 text-sm font-bold text-white">
              a
            </span>
            Power Plan:
          </h2>
          <div className="mt-3 space-y-3 text-[15px] leading-7">
            <p>
              The power plan indicates the daily average number of locos required and planned for freight
              services section wise for each division
            </p>
            <p>
              This bare requirement of Locos for Traffic use is calculated on the basis of the traffic turn
              round and average number of trains run on each section
            </p>
            <p>This represents the average number of locos needed on the Division.</p>
          </div>
        </section>

        <section className="mt-4 rounded-2xl border border-slate-200 bg-white px-5 py-5 shadow-sm sm:px-6">
          <h2 className="flex items-center gap-3 text-lg font-bold text-emerald-700">
            <span className="flex h-8 min-w-8 shrink-0 items-center justify-center rounded-full bg-emerald-600 px-2 text-sm font-bold text-white">
              b
            </span>
            Loco Outage and Loco Utilisation:
          </h2>
          <div className="mt-3 space-y-3 text-[15px] leading-7">
            <p>
              Loco Outage means the average number of locos available to traffic use in a day (24 hours). Since
              the Diesel and Electric Locos have long extended runs and may cover many divisions in a day, the
              position may be maintained graphically for the entire duration (0 to 24 hours) the loco is on
              line on the Division.
            </p>
            <p>
              Different colour graphic representation on Bar Chart can represent the time spent by each Loco
              to serve as a good Management Information System e.g.
            </p>
            <MarkedList items={barChartItems} badgeClassName="bg-emerald-600" />
            <p>
              Thus, the total hours for which the various Locos were available for Traffic use divided by 24
              (number of hours in a day) would give the Loco outage.
            </p>
            <p className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-center font-semibold text-emerald-900">
              Loco outage = Engine Hours for traffic use / 24
            </p>
            <p>
              Loco outage can be prepared service-wise/shed-wise/railway-wise, traction wise etc. The actual
              Loco outage should generally be around the target fixed for each Division.
            </p>
            <p>
              However, it should be appreciated that while the target is based on average, the actual
              requirement of Locos may fluctuate due to bunching of trains, increase in traffic or due to
              bottlenecks on account of operational reasons, equipment failure or after effect of interruption
              to traffic.
            </p>
          </div>
        </section>

        <section className="mt-4 rounded-2xl border border-slate-200 bg-white px-5 py-5 shadow-sm sm:px-6">
          <h2 className="flex items-center gap-3 text-lg font-bold text-indigo-700">
            <span className="flex h-8 min-w-8 shrink-0 items-center justify-center rounded-full bg-indigo-600 px-2 text-sm font-bold text-white">
              c
            </span>
            Control of Operating Department on Loco running:
          </h2>
          <div className="mt-3 space-y-3 text-[15px] leading-7">
            <p>
              Electric and Diesel Locos are maintained by the respective Loco Sheds and Locos once turned out
              of shed are available for utilisation for a number of days till prescribed maintenance/inspection
              schedule is due in the shed or the locos require out of course repairs. Thus, while the operating
              staff has the operational control over utilisation of Locos as well as flexibility of using the
              Locos as per operational requirement, they have to keep in view the maintenance/inspection
              schedules of the Locos and send the Locos to the Shed well in time. Overdue running of locos
              should be avoided by suitably planning the train running. Similarly, all out efforts should be
              made to send the dead locos or locos requiring attention in the home shed. The hauling capacity
              of the Locos and special restrictions as jointly agreed to by the officers of operations and loco
              departments should also be adhered to.
            </p>
            <p>
              While operating department has to optimise the work done by each Loco i.e. moving maximum
              traffic with the minimum number of Locos by adoption of operational strategies and improving the
              efficiency, the Shed and the Loco organisation should provide optimum number of Locos in good
              fettle, keeping in view the traffic needs as shortage of Locos can lead to transport bottlenecks
              and inability to move the existing and potential traffic.
            </p>
            <p>
              Along with the availability, reliability, safety and predictability have to be aimed. Loco
              failures, Loco troubles en-route and ineffective locos should be kept to the bare minimum.
            </p>
            <p>
              Balancing of Locos is also required to be done i.e. Locos without loads may be sent to other
              Divisions where they are required.
            </p>
            <p>
              Reduction in terminal detentions and increasing average speed of goods trains would substantially
              improve engine utilisation.
            </p>
          </div>
        </section>

        <section className="mt-4 rounded-2xl border border-slate-200 bg-white px-5 py-5 shadow-sm sm:px-6">
          <h2 className="flex items-center gap-3 text-lg font-bold text-amber-700">
            <span className="flex h-8 min-w-8 shrink-0 items-center justify-center rounded-full bg-amber-600 px-2 text-sm font-bold text-white">
              d
            </span>
            Availability of Engine Crew and Guard:
          </h2>
          <p className="mt-3 text-[15px] leading-7">
            Running staff for Goods operations are generally booked on the principle of first in and first
            out, Balancing of Crews/Guards by sending staff spare is also required to be done in case the
            running of trains is not even in both directions on a section.
          </p>
        </section>

        <section className="mt-4 rounded-2xl border border-slate-200 bg-white px-5 py-5 shadow-sm sm:px-6">
          <h2 className="flex items-center gap-3 text-lg font-bold text-violet-700">
            <span className="flex h-8 min-w-8 shrink-0 items-center justify-center rounded-full bg-violet-600 px-2 text-sm font-bold text-white">
              e
            </span>
            Availability of Path:
          </h2>
          <div className="mt-3 space-y-3 text-[15px] leading-7">
            <p>
              Theoretically, on a double line section, a Goods Train can always be run when load, power and
              crew are available and the next block section is clear.
            </p>
            <p>
              On single line sections despatching a train out of path, will be counter productive, due to
              Mail/Express Blocks, Peak timings of Suburban or Commuter traffic. Readiness of the interchange
              point or the terminal to accept the trains are to be kept in view before pushing a goods train
              ahead. It is better to have directional flow if possible.
            </p>
            <p>
              Master Charts incorporating all Passenger carrying trains and realistic goods train paths are
              prepared in consultation with Operating Officers, Controllers, Yard Staff, Power Controller,
              Station Masters of important stations etc. in order to:
            </p>
            <MarkedList items={pathItems} badgeClassName="bg-violet-600" />
          </div>
        </section>

        <section className="mt-4 rounded-2xl border border-slate-200 bg-white px-5 py-5 shadow-sm sm:px-6">
          <h2 className="flex items-center gap-3 text-lg font-bold text-rose-700">
            <span className="flex h-8 min-w-8 shrink-0 items-center justify-center rounded-full bg-rose-600 px-2 text-sm font-bold text-white">
              f
            </span>
            Lobby System:
          </h2>
          <div className="mt-3 space-y-3 text-[15px] leading-7">
            <p>
              A Lobby is like a Control Office in the field. It is established with the twin aim of reducing
              engine detention and crew detention in a Yard or a Crew or engine changing station by realistic
              ordering of trains and Crew/Guard booking.
            </p>
            <p>
              It is advantageous to have a combined Crew and Guard booking lobby so that both are available
              simultaneously. The lobby supervisors/staff can take forecast of a train running from the Deputy
              Controller/Section Controller along with details regarding the names of Crew, Guard and their
              signing in time, loco particulars, last C&amp;W examination etc.
            </p>
            <p>
              They can verify the dates of Loco Schedules from the Chart available with them and keep liaison
              with the Power Controller/TLC. They also keep watch on &quot;expect&quot; of train formation,
              examination, readiness etc. and by constant chasing, planning and updating of information, trains
              are ordered on realistic expect, Trains may be put back or cancelled, if required and Crew
              booking and engine allocation changed promptly.
            </p>
            <p>
              Some overlapping Crew/Guard may also be kept in the Lobby to take care of the last minute
              absenteeism. Shunters may also be kept in the Lobby of big yards/junctions to attach, detach, and
              run round locos or to pull the Train from Yards upto the Crew changing points, so as to avoid
              wastage of main line Loco pilots.
            </p>
            <p>
              The pre-departure detention to the Crew, Crew hours balancing, rescheduling of Locos and Yard
              detentions to Locos can be thoroughly monitored by the Lobby and remedial measures taken.
            </p>
          </div>
        </section>
      </div>
    </div>
  )
}
