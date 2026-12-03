import Link from 'next/link'

export const metadata = {
  title: 'Carrying Capacity Routes | AOM Adda',
}

type Cc8 = { mark: string; speed: string; name: string; date: string; length: string }
type Cc6 = { mark: string; division: string; name: string; length: string }

const speedColor: Record<string, string> = {
  '60 kmph': 'bg-emerald-600',
  '50 kmph': 'bg-sky-600',
  '40 kmph': 'bg-amber-600',
  '30 kmph': 'bg-rose-600',
  '20 kmph': 'bg-violet-600',
}

function Badge({ mark }: { mark: string }) {
  return (
    <span className="inline-flex h-7 min-w-7 shrink-0 items-center justify-center rounded-full bg-teal-700 px-2 text-xs font-bold whitespace-nowrap text-white">
      {mark}
    </span>
  )
}

const cc8: Cc8[] = [
  { mark: '1', speed: '60 kmph', name: 'Bellary - Guntakal', date: '15.05.05', length: '46.20 km' },
  { mark: '2', speed: '60 kmph', name: 'Guntakal-Renigunta', date: '15.05.05', length: '309.50 km' },
  { mark: '3', speed: '60 kmph', name: 'Guntakal-Guntur', date: '06.02.06', length: '401.28 km' },
  { mark: '4', speed: '60 kmph', name: 'Guntur-Krishna canal Jn.', date: '06.02.06', length: '27.12 km' },
  { mark: '5', speed: '60 kmph', name: 'Krishna canal Jn.-Vijayawada', date: '06.02.06', length: '5.05 km' },
  { mark: '6', speed: '60 kmph', name: 'Vijayawada-Samalkot', date: '06.02.06', length: '199.57 km' },
  { mark: '7', speed: '60 kmph', name: 'Visakhapatnam – Samalkot (incl By pass line Duvvada)', date: '11.07.07', length: '131.37 km' },
  { mark: '8', speed: '60 kmph', name: 'Samalkot-Kakinada Port', date: '06.02.06', length: '15.60 km' },
  { mark: '9', speed: '60 kmph', name: 'Vijayawada - Kondapalli Power House', date: '11.07.07', length: '17.49 km' },
  { mark: '10', speed: '60 kmph', name: 'Dornakal - Kondapalli incl. Siding', date: '30.11.07', length: '107.69 km' },
  { mark: '11', speed: '60 kmph', name: 'Manikgarh - Dornakal', date: '31.12.07', length: '319.41 km' },
  { mark: '12', speed: '60 kmph', name: 'Manikgarh - Ballarshah', date: '31.12.07', length: '6.91 km' },
  { mark: '13', speed: '60 kmph', name: 'Manuguru- Bhadrachalam Rd incl Siding', date: '30.11.07', length: '51.10 km' },
  { mark: '14', speed: '60 kmph', name: 'Bhadrachalam Rd - Dornakal incl. Siding', date: '30.11.07', length: '56.01 km' },
  { mark: '15', speed: '60 kmph', name: 'Komatpalli (incl Kazipet bypass)-Kazipet - SC -(incl by pass ) -WADI', date: '31.12.07', length: '327.75 km' },
  { mark: '16', speed: '60 kmph', name: 'Vijayawada - Gudur', date: '31.12.07', length: '294.46 km' },
  { mark: '17', speed: '60 kmph', name: 'Pendekallu - Gooty - Dharmavaram - Bangalore Area', date: '31.12.07', length: '119.88 km' },
  { mark: '18', speed: '60 kmph', name: 'Secunderabad - Manmad', date: '31.12.07', length: '617.40 km' },
  { mark: '19', speed: '60 kmph', name: 'Vikarabad - Parbhani', date: '31.12.07', length: '331.38 km' },
  { mark: '20', speed: '60 kmph', name: 'Wadi - Raichur - Guntakal', date: '17.04.08', length: '226.44 km' },
  { mark: '21', speed: '60 kmph', name: 'Motumari - Jagayapet Town branch line', date: '17.04.08', length: '25.82 km' },
  { mark: '22', speed: '60 kmph', name: 'Renigunta - Gudur Jn', date: '17.04.08', length: '83.17 km' },
  { mark: '23', speed: '60 kmph', name: 'Renigunta - Tirupati', date: '17.3.16', length: '9.79 km' },
  { mark: '24', speed: '60 kmph', name: 'Guntur Jn - Tenali Jn', date: '17.04.08', length: '25.47 km' },
  { mark: '25', speed: '30 kmph', name: 'Singreni Collieries- Karepalli Branch line', date: '17.04.08', length: '10.36 km' },
  { mark: '26', speed: '60 kmph', name: 'Gadchandur - Manikgarh Jn Branch line (inc. Bye-Pass Line)', date: '17.04.08', length: '31.51 km' },
  { mark: '27', speed: '60 kmph', name: 'Guntakal-Kalluru', date: '20.07.10', length: '40.26 km' },
  { mark: '28', speed: '60 kmph', name: 'Adilabad-Mudkhed', date: '20.07.10', length: '161.95 km' },
  { mark: '29', speed: '60 kmph', name: 'Pimpalkutti-Adilabad', date: '20.07.10', length: '20.40 km' },
  { mark: '30', speed: '60 kmph', name: 'Purna-Akola', date: '25.06.11', length: '206.88 km' },
  { mark: '31', speed: '60 kmph', name: 'Venkatachalam-Krishnapatnam', date: '25.06.11', length: '20.28 km' },
  { mark: '32', speed: '60 kmph', name: 'Peddapalli-Karimnagar', date: '02.03.15', length: '34.93 km' },
  { mark: '33', speed: '20 kmph', name: "Malkajgiri - Moula-Ali 'B' Cabin Chord Line", date: '17.3.16', length: '4.90 km' },
  { mark: '34', speed: '60 kmph', name: 'Katpadi - Tirupati', date: '17.3.16', length: '103.59 km' },
  { mark: '35a', speed: '60 kmph', name: 'Karimnagar-Lingampet Jagityal', date: '16.2.18', length: '47.83 km' },
  { mark: '35b', speed: '60 kmph', name: 'LingampetJagityal-Mortad-Nizamabad', date: '16.2.18', length: '95.05 km' },
  { mark: '36', speed: '60 kmph', name: 'Nallapadu-Nadikude', date: '8.12.18', length: '90.25 km' },
  { mark: '37', speed: '60 kmph', name: 'Pagidipalli-Nadikude', date: '8.12.18', length: '148.67 km' },
  { mark: '38', speed: '60 kmph', name: 'Vijayawada-Gudivada-Bhimavaram-Nidadavolu (incl. Bye-Pass)', date: '16.5.19', length: '155.76 km' },
  { mark: '39', speed: '60 kmph', name: 'Gudivada-Machilipatnam', date: '16.5.19', length: '36.74 km' },
  { mark: '40', speed: '60 kmph', name: 'Bhimavaram-Narasapur', date: '16.5.19', length: '29.48 km' },
  { mark: '41', speed: '60 kmph', name: 'Obulavaripalle-Venkatachalam Rd.Jn.', date: '4.7.19', length: '95.40 km' },
  { mark: '42', speed: '50 kmph', name: 'Janakampet-Bodhan', date: '11.11.19', length: '20.05 km' },
  { mark: '43', speed: '40 kmph', name: 'Jaggayyapeta Town – Janpahad-Vishnupuram', date: '11.11.19', length: '62.99 km' },
  { mark: '44', speed: '50 kmph', name: 'Bhadrachalam Road(excl.) – Bhavanapalem (SL)', date: '27.05.22', length: '37.567 km' },
  { mark: '45', speed: '40 kmph', name: 'Bhavanapalem (excl.) – Sattupalli (SL)', date: '27.05.22', length: '13.949 km' },
  { mark: '46', speed: '40 kmph', name: 'Akanapet-Medak', date: '08.07.22', length: '17.338 km' },
  { mark: '47', speed: '60 kmph', name: 'Devarakadra – Krishna (SL)', date: 'N/A', length: '65.825 km' },
  { mark: '48', speed: '60 kmph', name: 'Manoharabad – Siddipet (SL)', date: 'N/A', length: '76.135 km' },
  { mark: '49', speed: '60 kmph', name: 'New Piduguralla Jn.–Savalyapuram(SL)', date: 'N/A', length: '45.85 km' },
  { mark: '50', speed: '60 kmph', name: 'Secunderabad-Falaknuma-Mahaboobnagar(DN)', date: 'N/A', length: '112.98 km' },
  { mark: '51', speed: '30 kmph', name: 'Mahaboobnagar-Devarakadra (SL)', date: 'N/A', length: '24.4 km' },
  { mark: '52', speed: '20 kmph', name: 'Bye pass at Secunderabad (Sitaphalmandi-Lallaguda Gate)', date: 'N/A', length: '0.74 km' },
]

const cc6: Cc6[] = [
  { mark: '1', division: 'SC', name: 'Khanapur-Taj Sultanpur (SL)', length: '97.7 km' },
  { mark: '2', division: 'SC', name: 'Telapur-Ramachandrapuram (SL)', length: '5.337 km' },
  { mark: '3', division: 'BZA', name: 'Kakinada – Kothapalli (SL)', length: '45.2 km' },
  { mark: '4', division: 'GTL', name: 'Dharmavaram-Pakala', length: '227.42 km' },
  { mark: '5', division: 'GTL', name: 'Kadapa-Pendlimarri (SL)', length: '21.3 km' },
  { mark: '6', division: 'GNT', name: 'Nadikude-Macherla (SL)', length: '35.01 km' },
  { mark: '7', division: 'GNT', name: 'Tenali-Repalle (SL)', length: '33.85 km' },
  { mark: '8', division: 'GNT', name: 'Gundlakamma-Darsi (SL)', length: '22.889 km' },
  { mark: '9', division: 'GNT', name: 'Nandyal-Yerraguntla (SL)', length: '123 km' },
  { mark: '10', division: 'HYB', name: 'Secunderabad-Mahabubnagar (UP line)', length: '112.98 km' },
  { mark: '11', division: 'HYB', name: 'Devarakadra – Dhone (SL)', length: '159.71 km' },
  { mark: '12', division: 'HYB', name: 'Raichur-Gadwal (SL)', length: '57.16 km' },
  { mark: '13', division: 'NED', name: 'Akola-Akot (SL)', length: '45.54 km' },
  { mark: '14', division: 'NED', name: 'Khandwa (Excl.)-Amlakhurd (SL)', length: '53.447 km' },
]

const stats = [
  ['5567.914', 'Total CC+8+2t Route Km'],
  ['6532.475', 'Total Route Km of S.C.Railway'],
  ['85.23%', 'Percentage of CC+8+2t Route'],
]

export default function CarryingCapacityRoutes() {
  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10 text-slate-800 sm:px-6">
      <div className="mx-auto max-w-4xl">
        <Link href="/topics/working-time-table" className="text-sm font-semibold text-teal-700 hover:text-teal-800">
          Working Time Table
        </Link>

        <header className="mt-4 rounded-2xl bg-linear-to-r from-teal-600 via-cyan-600 to-emerald-600 px-6 py-7 shadow-md sm:px-8">
          <h1 className="text-2xl font-bold leading-snug text-white sm:text-3xl">Carrying Capacity Routes</h1>
          <p className="mt-2 text-sm font-medium leading-6 text-teal-50">
            As per CTE/SC’s Lr No. W.506/CRS/TR/CC+6+2t/Vol.IV, dated 23.05.2024
          </p>
        </header>

        <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <h2 className="text-[15px] font-semibold leading-7 text-slate-900">Route Statistics</h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-3">
            {stats.map(([value, label]) => (
              <div key={label} className="rounded-xl border border-teal-100 bg-teal-50 px-4 py-4">
                <p className="text-xl font-bold text-teal-800">{value}</p>
                <p className="mt-1 text-[15px] leading-7">{label}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <h2 className="text-[15px] font-semibold leading-7 text-slate-900">CC+8+2t Routes List</h2>
          <ol className="mt-4 space-y-3">
            {cc8.map((route) => (
              <li key={route.mark} className="flex items-start gap-3 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3">
                <Badge mark={route.mark} />
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className={`rounded-full px-2.5 py-1 text-xs font-bold text-white ${speedColor[route.speed]}`}>
                      {route.speed}
                    </span>
                    <p className="text-[15px] font-semibold leading-7 text-slate-900">{route.name}</p>
                  </div>
                  <p className="mt-1 text-[15px] leading-7">
                    <span className="font-semibold text-slate-600">Date:</span> {route.date}
                  </p>
                  <p className="text-[15px] leading-7">
                    <span className="font-semibold text-slate-600">Length:</span> {route.length}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <h2 className="text-[15px] font-semibold leading-7 text-slate-900">CC+6+2t Routes</h2>
          <p className="mt-2 text-[15px] leading-7">CC+6+2t Routes on South Central Railway as on 31-03-2024</p>
          <ol className="mt-4 space-y-3">
            {cc6.map((route) => (
              <li key={`${route.mark}-${route.name}`} className="flex items-start gap-3 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3">
                <Badge mark={route.mark} />
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-cyan-700 px-2.5 py-1 text-xs font-bold text-white">{route.division}</span>
                    <p className="text-[15px] font-semibold leading-7 text-slate-900">{route.name}</p>
                  </div>
                  <p className="mt-1 text-[15px] leading-7">
                    <span className="font-semibold text-slate-600">Length:</span> {route.length}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className="mt-6 rounded-2xl border border-amber-200 bg-amber-50 p-5 shadow-sm sm:p-6">
          <h2 className="text-[15px] font-semibold leading-7 text-amber-950">CC+6+2t Routes Summary</h2>
          <p className="mt-3 text-xl font-bold text-amber-900">1040.543 km</p>
          <p className="mt-1 text-[15px] leading-7">Total Route Length</p>
        </section>

        <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <h2 className="text-[15px] font-semibold leading-7 text-slate-900">Route Summary</h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <div className="rounded-xl border border-teal-100 bg-teal-50 px-4 py-4">
              <h3 className="text-[15px] font-semibold leading-7 text-teal-900">CC+8+2t Routes</h3>
              <p className="mt-2 text-[15px] leading-7">Total Routes: 52</p>
              <p className="text-[15px] leading-7">Total Length: 5567.914 km</p>
              <p className="text-[15px] leading-7">Coverage: 85.23%</p>
            </div>
            <div className="rounded-xl border border-cyan-100 bg-cyan-50 px-4 py-4">
              <h3 className="text-[15px] font-semibold leading-7 text-cyan-900">CC+6+2t Routes</h3>
              <p className="mt-2 text-[15px] leading-7">Total Routes: 14</p>
              <p className="text-[15px] leading-7">Total Length: 1040.543 km</p>
              <p className="text-[15px] leading-7">Divisions: 5</p>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}
