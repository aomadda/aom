import Link from 'next/link'

export const metadata = {
  title: 'Block Competency Certificate | AOM Adda',
}

const colors = ['bg-sky-600', 'bg-emerald-600', 'bg-amber-600', 'bg-violet-600', 'bg-rose-600']

type Item = { mark: string; title: string; text: string; lines?: string[] }

function Badge({ mark, color }: { mark: string; color: string }) {
  return (
    <span
      className={`mt-0.5 inline-flex h-7 min-w-7 shrink-0 items-center justify-center rounded-full px-2 text-xs font-bold whitespace-nowrap text-white ${color}`}
    >
      {mark}
    </span>
  )
}

const points: Item[] = [
  {
    mark: 'a',
    title: 'Zonal Railway Training Institute / Moula-Ali',
    text: 'The Principal of the Zonal Railway Training Institute/ Moula- Ali is responsible for the proper Initial/Refresher training of the staff in the rules connected with Block working. After the staff are declared successful in the examination held for this purpose, he shall grant the necessary competency certificate in respect of all the block instruments. Such certificates shall be valid only for a period of three years from the date of their issue. The certificate should be issued by the Principal of the ZRTI/ MLY under his signature for those who attend the Initial / Refresher course.',
  },
  {
    mark: 'b',
    title: 'Signal Maintainers Certification',
    text: 'Principal , STTC / MLY is authorised to issue the BCC to the Signal Maintainers who are required to maintain and test the block instruments. The certificate should be issued after successful completion of Initial / Refresher course which is valid for a period of four years.',
    lines: [
      'As a temporary measure, DSTE / ADSTE of the divisions can extend the validity of BCC for one year. However, only one such extension is permissible.',
    ],
  },
  {
    mark: 'c',
    title: 'Transfer and Local Testing',
    text: 'If the staff, working for a year or more at stations where they are not required to operate the block instruments, are transferred to a station where they are required to operate the block instruments, they shall not be allowed to operate the block instruments even though they are in possession of valid Block Competency Certificate. They should be tested locally by the Traffic Inspector concerned and an endorsement be made by the Sr. Divisional Operations Manager / Divisional Operational Manager of the division on the Block Competency Certificate before they are put to operate block instruments.',
  },
  {
    mark: 'd',
    title: 'Certificate Custody',
    text: 'The BCC shall be kept in the personal custody of the staff while on duty and produced for inspection on demand by the Inspecting Officials',
  },
]

export default function BlockCompetencyCertificatePage() {
  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10 text-slate-800 sm:px-6">
      <div className="mx-auto max-w-4xl">
        <Link href="/topics/block-working-manual" className="text-sm font-semibold text-sky-700 hover:text-sky-800">
          Block Working Manual
        </Link>

        <header className="mt-4 rounded-2xl bg-linear-to-r from-sky-600 via-indigo-600 to-violet-600 px-6 py-7 shadow-md sm:px-8">
          <h1 className="text-2xl font-bold leading-snug text-white sm:text-3xl">Block Competency Certificate</h1>
          <p className="mt-2 text-sm font-medium leading-6 text-sky-50">
            Training, certification, and validity requirements for block working staff
          </p>
        </header>

        <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <div className="flex items-start gap-3">
            <Badge mark="2.2" color={colors[0]} />
            <h2 className="text-[15px] font-semibold leading-7 text-slate-900">
              Block Competency Certificate (G.R.14.04)
            </h2>
          </div>
          <ol className="mt-4 space-y-4">
            {points.map((item, index) => (
              <li key={item.mark} className="flex items-start gap-3">
                <Badge mark={item.mark} color={colors[index + 1]} />
                <div className="min-w-0">
                  <p className="text-[15px] font-semibold leading-7 text-slate-900">{item.title}</p>
                  <p className="mt-1 text-[15px] leading-7">{item.text}</p>
                  {item.lines?.map((line) => (
                    <p key={line} className="mt-2 text-[15px] leading-7">
                      {line}
                    </p>
                  ))}
                </div>
              </li>
            ))}
          </ol>
        </section>
      </div>
    </div>
  )
}
