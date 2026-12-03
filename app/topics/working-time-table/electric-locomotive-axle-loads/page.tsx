import Link from 'next/link'

export const metadata = {
  title: 'Electric Locomotive Axle Loads | AOM Adda',
}

type Loco = { name: string; service: string; load: string }

function LocoList({ locos }: { locos: Loco[] }) {
  return (
    <ul className="mt-4 space-y-3">
      {locos.map((loco) => (
        <li key={loco.name} className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3">
          <p className="text-[15px] font-semibold leading-7 text-slate-900">{loco.name}</p>
          <p className="mt-1 text-[15px] leading-7">Service: {loco.service}</p>
          <p className="text-[15px] leading-7">Axle Load: {loco.load}</p>
        </li>
      ))}
    </ul>
  )
}

const passenger: Loco[] = [
  { name: 'WAM4', service: 'Chg', load: '18.8 Tonnes' },
  { name: 'WAG5', service: 'Goods/Chg', load: '20 Tonnes' },
  { name: 'WAG7', service: 'Goods/Chg', load: '20.5 Tonnes' },
  { name: 'WAP1', service: 'Chg', load: '18.8 Tonnes' },
  { name: 'WAP4', service: 'Chg', load: '19 Tonnes' },
  { name: 'WAP5', service: 'Chg', load: '19.5 Tonnes' },
  { name: 'WAP7', service: 'Chg', load: '20.5 Tonnes' },
  { name: 'WAP7 HS', service: 'Chg', load: '18.08 Tonnes' },
  { name: 'WAG 9', service: 'Service Chg', load: '20.5 Tonnes' },
]

const goods: Loco[] = [
  { name: 'WAG 9H', service: 'Goods', load: '22 Tonnes' },
  { name: 'WAG 9HH', service: 'Goods', load: '22 Tonnes' },
  { name: 'WAG 9HC', service: 'Goods', load: '22 Tonnes' },
  { name: 'WAG 12B', service: 'Goods', load: '22.5 Tonnes' },
  { name: 'WAG 11', service: 'Goods', load: '21 Tonnes' },
  { name: 'WCAM 3', service: 'Goods', load: '20.2 Tonnes' },
  { name: 'WAG C3', service: 'Goods', load: '20.5 Tonnes' },
]

export default function ElectricLocomotiveAxleLoads() {
  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10 text-slate-800 sm:px-6">
      <div className="mx-auto max-w-4xl">
        <Link href="/topics/working-time-table" className="text-sm font-semibold text-teal-700 hover:text-teal-800">
          Working Time Table
        </Link>

        <header className="mt-4 rounded-2xl bg-linear-to-r from-teal-600 via-cyan-600 to-emerald-600 px-6 py-7 shadow-md sm:px-8">
          <h1 className="text-2xl font-bold leading-snug text-white sm:text-3xl">Electric Locomotive Axle Loads</h1>
        </header>

        <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <h2 className="text-[15px] font-semibold leading-7 text-sky-800">Passenger Locomotives</h2>
          <LocoList locos={passenger} />
        </section>

        <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <h2 className="text-[15px] font-semibold leading-7 text-amber-800">Goods Locomotives</h2>
          <LocoList locos={goods} />
        </section>
      </div>
    </div>
  )
}
