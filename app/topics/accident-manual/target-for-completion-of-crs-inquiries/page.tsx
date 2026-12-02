import Link from 'next/link'

export const metadata = {
  title: 'TARGET FOR COMPLETION OF CRS INQUIRIES | AOM Adda',
}

const colors = [
  'bg-rose-600',
  'bg-sky-600',
  'bg-emerald-600',
  'bg-amber-600',
  'bg-violet-600',
  'bg-cyan-700',
  'bg-indigo-600',
  'bg-orange-600',
  'bg-teal-700',
]

type Item = { mark: string; text: string; points?: Item[]; lines?: string[] }

function Badge({ mark, color }: { mark: string; color: string }) {
  return (
    <span
      className={`mt-0.5 inline-flex h-7 min-w-7 shrink-0 items-center justify-center rounded-full px-2 text-xs font-bold whitespace-nowrap text-white ${color}`}
    >
      {mark}
    </span>
  )
}

function ItemText({ text }: { text: string }) {
  if (text === 'Day of accident (D)' || /^D\+\d+$/.test(text)) {
    return (
      <p>
        <span className="inline-flex rounded-full bg-teal-100 px-3 py-1 text-sm font-semibold text-teal-900">
          {text}
        </span>
      </p>
    )
  }
  return <p className="text-[15px] leading-7">{text}</p>
}

function Items({ items, color }: { items: Item[]; color: string }) {
  return (
    <ol className="mt-3 space-y-4">
      {items.map((item) => (
        <li key={`${item.mark}-${item.text}`} className="flex items-start gap-2">
          <Badge mark={item.mark} color={color} />
          <div className="min-w-0">
            {item.text ? <ItemText text={item.text} /> : null}
            {item.lines?.map((line) => (
              <p key={line} className="mt-2 text-[15px] leading-7">
                {line}
              </p>
            ))}
            {item.points ? <Items items={item.points} color={color} /> : null}
          </div>
        </li>
      ))}
    </ol>
  )
}

const day30: Item[] = [
  {
    mark: 'a',
    text: 'GM of Railway concerned will furnish his Railways remarks along with the action taken report to CRS and Railway Board.',
  },
  {
    mark: 'b',
    text: 'Action taken by Directorates in Railway Board will be communicated to the Safety Directorate.',
  },
]

const day140: Item[] = [
  {
    mark: 'a',
    text: 'In case, recommendation has been accepted and instruction has been issued, 30 copies of the same should be forwarded to Safety Directorate.',
  },
  {
    mark: 'b',
    text: 'In case, any recommendation is not acceptable, approval of the Board (Member concerned) must be obtained and communicated to the Safety Directorate.',
  },
]

const steps: Item[] = [
  { mark: 'i', text: 'Day of accident (D)' },
  { mark: 'ii', text: 'D+3', lines: ['CRS will commence his inquiry.'] },
  {
    mark: 'iii',
    text: 'D+10',
    lines: [
      'CRS will forward a brief preliminary narrative report, provisional findings and immediate recommendations to CCRS, GM of Railway concerned, Railway Board and Secretary, Ministry of Civil Aviation.',
      'On receipt of the Preliminary Report in Railway Board, same will be forwarded to Directorates concerned for suitable action on immediate recommendations.',
    ],
  },
  { mark: 'iv', text: 'D+30', points: day30 },
  {
    mark: 'v',
    text: 'D+60',
    lines: [
      'CRS will submit his detailed report to CCRS and forward a copy of the report to each of Authorities mentioned in rule 4 of the Statutory Investigation into Railway Accident Rules, 1973.',
      "On receipt of final report, it will be put up to the DRM and PHODs concerned. CSO shall consolidate all these remarks and along with his remarks submit to GM for his final remarks. All these remarks along with GM's remarks shall be sent to CCRS, CRS and Railway Board / Directorate concerned for action on the Inquiry Report.",
      'The Directorate concerned shall take suitable action on recommendations and will guide Zonal Railways on important policy matters.',
    ],
  },
  {
    mark: 'vi',
    text: 'D+90',
    lines: [
      'On receipt of the final inquiry report, GM of Railway concerned shall forward his comments on the final inquiry report to CRS with copy to CCRS and Railway Board.',
      'On receipt of final inquiry report, Safety Directorate will forward views of Safety Directorate to CCRS.',
    ],
  },
  {
    mark: 'vii',
    text: 'D+110',
    lines: [
      'CCRS will submit his note on inquiry report to Secretary /Ministry of Civil Aviation forwarding simultaneously copies thereof to Railway Board.',
      'Comments of CCRS will be forwarded to different Directorates for suitable action.',
    ],
  },
  {
    mark: 'viii',
    text: 'D+140',
    lines: [
      'Directorates concerned will submit action taken report on recommendations of CRS and comments of CCRS, after getting the same approved by the Executive Director concerned.',
    ],
    points: day140,
  },
  {
    mark: 'ix',
    text: 'D+180',
    lines: [
      'Railway Board will communicate their views on the report to CCRS endorsing a copy to Zonal Railway.',
      'Railway shall finalise D & AR Inquiry and send details of staff held responsible along with the details of punishment imposed in each individual case.',
    ],
  },
]

export default function TargetForCompletionOfCrsInquiriesPage() {
  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10 text-slate-800 sm:px-6">
      <div className="mx-auto max-w-4xl">
        <Link href="/topics/accident-manual" className="text-sm font-semibold text-sky-700 hover:text-sky-800">
          Accident Manual
        </Link>

        <header className="mt-4 rounded-2xl bg-linear-to-r from-teal-600 via-cyan-600 to-sky-600 px-6 py-7 shadow-md sm:px-8">
          <h1 className="text-2xl font-bold leading-snug text-white sm:text-3xl">
            TARGET FOR COMPLETION OF CRS INQUIRIES
          </h1>
        </header>

        <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <p className="text-[15px] leading-7">
            The following guidelines are hereby issued to Zonal Railways and different Directorates in order to ensure
            finalization of CRS inquiry reports within six months:
          </p>
          <Items items={steps} color={colors[8]} />
        </section>
      </div>
    </div>
  )
}
