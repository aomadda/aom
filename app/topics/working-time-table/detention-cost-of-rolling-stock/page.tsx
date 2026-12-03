import Link from 'next/link'

export const metadata = {
  title: 'Detention Cost of Rolling Stock | AOM Adda',
}

function Badge({ mark, color }: { mark: string; color: string }) {
  return (
    <span
      className={`inline-flex h-7 min-w-7 shrink-0 items-center justify-center rounded-full px-2 text-xs font-bold whitespace-nowrap text-white ${color}`}
    >
      {mark}
    </span>
  )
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

const diesel: [string, string][] = [
  ['WDM-2', '₹16,754'],
  ['WDG-3A', '₹16,760'],
  ['WDG-4', '₹17,015'],
  ['WDM-3D', '₹16,801'],
]

const electrical: [string, string][] = [
  ['WAP-7', '₹23,174'],
  ['WAM-4', '₹21,333'],
  ['WAG-9', '₹21,125'],
]

const coaches: [string, string][] = [
  ['AC 1st', '₹1,687'],
  ['AC 2Tier', '₹2,020'],
  ['AC 3Tier', '₹1,913'],
  ['AC Chair Car', '₹2,044'],
  ['Sleeper', '₹1,297'],
  ['General', '₹1,242'],
  ['II Chair', '₹1,303'],
  ['II+Lug+Brake', '₹1,480'],
  ['Pantry', '₹1,173'],
]

const wagons: [string, string][] = [
  ['BCN', '₹1,273'],
  ['BOXN', '₹1,309'],
  ['Bogie BCNHL', '₹1,533'],
  ['Bogie BTPN', '₹1,145'],
]

export default function DetentionCostOfRollingStock() {
  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10 text-slate-800 sm:px-6">
      <div className="mx-auto max-w-4xl">
        <Link href="/topics/working-time-table" className="text-sm font-semibold text-teal-700 hover:text-teal-800">
          Working Time Table
        </Link>

        <header className="mt-4 rounded-2xl bg-linear-to-r from-teal-600 via-cyan-600 to-emerald-600 px-6 py-7 shadow-md sm:px-8">
          <h1 className="text-2xl font-bold leading-snug text-white sm:text-3xl">Detention Cost of Rolling Stock</h1>
          <p className="mt-2 text-sm font-medium leading-6 text-teal-50">
            Detentions result in Loss of Earnings besides higher Maintenance Costs!
          </p>
        </header>

        <section className="mt-6 rounded-2xl border border-amber-200 bg-amber-50 p-5 shadow-sm sm:p-6">
          <h2 className="text-lg font-bold text-amber-950">Do You Know?</h2>
          <p className="mt-3 text-[15px] leading-7">How much would Detention for one Hour Costs? Or</p>
          <p className="mt-2 text-[15px] leading-7">How much Money can you save by preventing Detention for one Hour?</p>
        </section>

        <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <div className="flex items-center gap-3">
            <Badge mark="I" color="bg-sky-600" />
            <h2 className="text-[15px] font-semibold leading-7 text-slate-900">LOCOMOTIVES</h2>
          </div>
          <h3 className="mt-4 text-[15px] font-semibold leading-7 text-sky-800">Diesel</h3>
          <Costs rows={diesel} />
          <h3 className="mt-5 text-[15px] font-semibold leading-7 text-violet-800">Electrical</h3>
          <Costs rows={electrical} />
        </section>

        <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <div className="flex items-center gap-3">
            <Badge mark="II" color="bg-emerald-600" />
            <h2 className="text-[15px] font-semibold leading-7 text-slate-900">COACHES</h2>
          </div>
          <Costs rows={coaches} />
        </section>

        <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <div className="flex items-center gap-3">
            <Badge mark="III" color="bg-amber-600" />
            <h2 className="text-[15px] font-semibold leading-7 text-slate-900">WAGONS</h2>
          </div>
          <Costs rows={wagons} />
        </section>

        <section className="mt-6 rounded-2xl bg-linear-to-r from-teal-700 via-cyan-700 to-emerald-700 px-6 py-6 text-white shadow-md">
          <p className="text-[15px] font-semibold leading-7">Minimise “Detentions” Keep Rolling Stock “Moving”</p>
          <p className="mt-2 text-[15px] leading-7">Enhance Revenue, Reduce Expenses, Improve Productivity</p>
        </section>
      </div>
    </div>
  )
}
