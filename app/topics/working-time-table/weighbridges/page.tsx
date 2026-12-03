import Link from 'next/link'

export const metadata = {
  title: 'WEIGHBRIDGES | AOM Adda',
}

const bridges: { mark: string; name: string; commissioned: string; id: string }[] = [
  { mark: '1', name: 'Rajahmundry', commissioned: '14.06.06', id: '#001' },
  { mark: '2', name: 'Bitragunta', commissioned: '05.05.06', id: '#002' },
  { mark: '3', name: 'Sarpavaram', commissioned: '08.11.20', id: '#003' },
  { mark: '4', name: 'Samalkot', commissioned: '24.10.14', id: '#004' },
  { mark: '5', name: 'Annavaram', commissioned: '06.09.18', id: '#005' },
  { mark: '6', name: 'Gudivada', commissioned: '18.07.22', id: '#006' },
  { mark: '7', name: 'Guntakal west', commissioned: '12.04.97', id: '#007' },
  { mark: '8', name: 'Garladinne', commissioned: '15.02.21', id: '#008' },
  { mark: '9', name: 'Malkapuram', commissioned: '28.02.09', id: '#009' },
  { mark: '10', name: 'Koduru', commissioned: '11.01.10', id: '#010' },
  { mark: '11', name: 'Nallapadu', commissioned: '10.01.06', id: '#011' },
  { mark: '12', name: 'Nandyal', commissioned: '30.06.20', id: '#012' },
  { mark: '13', name: 'Nadikudi', commissioned: '24.03.23', id: '#013' },
  { mark: '14', name: 'Tondalagopavaram', commissioned: '27.07.11', id: '#014' },
  { mark: '15', name: 'Manikgarh', commissioned: '31.03.08', id: '#015' },
  { mark: '16', name: 'Kazipet', commissioned: '30.10.06', id: '#016' },
  { mark: '17', name: 'Sulahelli', commissioned: '24.01.20', id: '#017' },
  { mark: '18', name: 'Sultanabad', commissioned: '09.06.15', id: '#018' },
  { mark: '19', name: 'Charlapalli', commissioned: '10.02.15', id: '#019' },
  { mark: '20', name: 'Shankarpalli', commissioned: '10.06.15', id: '#020' },
  { mark: '21', name: 'Hasanparthi Road', commissioned: '11.06.15', id: '#021' },
  { mark: '22', name: 'Metpalli', commissioned: '08.11.22', id: '#022' },
  { mark: '23', name: 'Sadashivapet Road', commissioned: '13.03.23', id: '#023' },
  { mark: '24', name: 'Shivani Shivapur', commissioned: '06.09.19', id: '#024' },
  { mark: '25', name: 'Maltekdi', commissioned: '08.11.21', id: '#025' },
  { mark: '26', name: 'Aurangabad', commissioned: '28.08.12', id: '#026' },
]

const stats = [
  ['26', 'Total Weighbridges'],
  ['Electronic', 'Type'],
  ['2023', 'Latest Commission'],
]

export default function Weighbridges() {
  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10 text-slate-800 sm:px-6">
      <div className="mx-auto max-w-4xl">
        <Link href="/topics/working-time-table" className="text-sm font-semibold text-teal-700 hover:text-teal-800">
          Working Time Table
        </Link>

        <header className="mt-4 rounded-2xl bg-linear-to-r from-teal-600 via-cyan-600 to-emerald-600 px-6 py-7 shadow-md sm:px-8">
          <h1 className="text-2xl font-bold leading-snug text-white sm:text-3xl">WEIGHBRIDGES</h1>
          <p className="mt-2 text-sm font-medium leading-6 text-teal-50">
            South Central Railway - Electronic Weighbridge Network
          </p>
          <p className="mt-2 text-sm leading-6 text-teal-50">
            Comprehensive electronic weighbridge network ensuring accurate parcel van weight measurement across SCR
          </p>
        </header>

        <section className="mt-6 grid gap-3 sm:grid-cols-3">
          {stats.map(([value, label]) => (
            <div key={label} className="rounded-2xl border border-slate-200 bg-white px-4 py-4 shadow-sm">
              <p className="text-xl font-bold text-teal-800">{value}</p>
              <p className="mt-1 text-[15px] leading-7">{label}</p>
            </div>
          ))}
        </section>

        <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <h2 className="text-[15px] font-semibold leading-7 text-slate-900">Weighbridge Network</h2>
          <ol className="mt-4 space-y-3">
            {bridges.map((bridge) => (
              <li
                key={bridge.id}
                className="flex items-start gap-3 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3"
              >
                <span className="inline-flex h-7 min-w-7 shrink-0 items-center justify-center rounded-full bg-teal-700 px-2 text-xs font-bold whitespace-nowrap text-white">
                  {bridge.mark}
                </span>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-sky-600 px-2.5 py-1 text-xs font-bold text-white">Electronic</span>
                    <p className="text-[15px] font-semibold leading-7 text-slate-900">{bridge.name}</p>
                  </div>
                  <p className="mt-1 text-[15px] leading-7">Commissioned: {bridge.commissioned}</p>
                  <p className="text-[15px] leading-7">
                    <span className="font-semibold text-slate-600">Weighbridge ID</span> {bridge.id}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </section>
      </div>
    </div>
  )
}
