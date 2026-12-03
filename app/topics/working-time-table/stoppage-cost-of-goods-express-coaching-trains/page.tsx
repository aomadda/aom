import Link from 'next/link'

export const metadata = {
  title: 'Stoppage Cost of Goods Express Coaching Trains | AOM Adda',
}

function Costs({ rows }: { rows: [string, string][] }) {
  return (
    <ul className="mt-3 space-y-2">
      {rows.map(([name, amount]) => (
        <li
          key={name}
          className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5"
        >
          <span className="text-[15px] font-semibold leading-7 text-slate-900">{name}</span>
          <span className="rounded-full bg-emerald-600 px-3 py-1 text-sm font-bold whitespace-nowrap text-white">
            {amount}
          </span>
        </li>
      ))}
    </ul>
  )
}

function Group({ title, rows }: { title: string; rows: [string, string][] }) {
  return (
    <div className="mt-4">
      <h3 className="text-[15px] font-semibold leading-7 text-teal-800">{title}</h3>
      <Costs rows={rows} />
    </div>
  )
}

const points: { title: string; text: string }[] = [
  { title: 'Revenue Loss', text: 'Direct financial impact on railway revenue due to stoppages' },
  { title: 'Time Loss', text: 'Cumulative delay affecting multiple train services' },
  { title: 'Customer Impact', text: 'Reduced passenger satisfaction and freight reliability' },
  { title: 'Prevention Strategies', text: 'Effective measures to minimize unnecessary stoppages' },
  { title: 'Proactive Maintenance', text: 'Regular inspection and maintenance of rolling stock' },
  { title: 'Signal Optimization', text: 'Efficient signal management and route planning' },
  { title: 'Staff Training', text: 'Enhanced training for operational staff' },
  { title: 'Technology Integration', text: 'Advanced monitoring and control systems' },
  { title: 'Emergency Response', text: 'Quick response teams for rapid issue resolution' },
  { title: 'Performance Monitoring', text: 'Real-time tracking and performance analytics' },
]

export default function StoppageCostOfGoodsExpressCoachingTrains() {
  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10 text-slate-800 sm:px-6">
      <div className="mx-auto max-w-4xl">
        <Link href="/topics/working-time-table" className="text-sm font-semibold text-teal-700 hover:text-teal-800">
          Working Time Table
        </Link>

        <header className="mt-4 rounded-2xl bg-linear-to-r from-teal-600 via-cyan-600 to-emerald-600 px-6 py-7 shadow-md sm:px-8">
          <h1 className="text-2xl font-bold leading-snug text-white sm:text-3xl">
            Stoppage Cost of Goods Express Coaching Trains
          </h1>
          <p className="mt-2 text-sm font-medium leading-6 text-teal-50">
            Stoppages result in significant revenue loss and operational inefficiency!
          </p>
        </header>

        <section className="mt-6 rounded-2xl border border-amber-200 bg-amber-50 p-5 shadow-sm sm:p-6">
          <h2 className="text-lg font-bold text-amber-950">Critical Impact:</h2>
          <p className="mt-3 text-[15px] leading-7">
            Every minute of unnecessary stoppage costs money and affects passenger satisfaction and freight delivery
            timelines.
          </p>
        </section>

        <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <h2 className="text-[15px] font-semibold leading-7 text-slate-900">PASSENGER TRAINS</h2>
          <Group
            title="Express Trains"
            rows={[
              ['Rajdhani Express', '₹2,500/min'],
              ['Shatabdi Express', '₹2,200/min'],
              ['Duronto Express', '₹2,000/min'],
            ]}
          />
          <Group
            title="Mail Trains"
            rows={[
              ['Superfast Mail', '₹1,800/min'],
              ['Ordinary Mail', '₹1,500/min'],
            ]}
          />
        </section>

        <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <h2 className="text-[15px] font-semibold leading-7 text-slate-900">FREIGHT TRAINS</h2>
          <Group
            title="Container Trains"
            rows={[
              ['Double Stack', '₹3,200/min'],
              ['Single Stack', '₹2,800/min'],
            ]}
          />
          <Group
            title="Bulk Freight"
            rows={[
              ['Coal Trains', '₹2,500/min'],
              ['Iron Ore', '₹2,300/min'],
              ['General Goods', '₹2,000/min'],
            ]}
          />
        </section>

        <section className="mt-6 space-y-3">
          {points.map((point) => (
            <article key={point.title} className="rounded-2xl border border-slate-200 bg-white px-5 py-4 shadow-sm">
              <h2 className="text-[15px] font-semibold leading-7 text-slate-900">{point.title}</h2>
              <p className="mt-1 text-[15px] leading-7">{point.text}</p>
            </article>
          ))}
        </section>

        <section className="mt-6 rounded-2xl bg-linear-to-r from-teal-700 via-cyan-700 to-emerald-700 px-6 py-6 text-white shadow-md">
          <p className="text-[15px] font-semibold leading-7">Minimize Stoppages, Maximize Efficiency</p>
          <p className="mt-2 text-[15px] leading-7">
            Every minute saved is revenue earned and customer satisfaction improved
          </p>
        </section>
      </div>
    </div>
  )
}
