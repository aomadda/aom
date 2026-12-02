import Link from 'next/link'

export const metadata = {
  title: 'Reportable Train Accidents | AOM Adda',
}

const colors = [
  'bg-rose-600',
  'bg-sky-600',
  'bg-emerald-600',
  'bg-amber-600',
  'bg-violet-600',
  'bg-cyan-700',
  'bg-indigo-600',
  'bg-teal-600',
]

type Item = { mark: string; text: string; points?: Item[]; lines?: string[] }

const reportable: Item[] = [
  { mark: 'a', text: 'Any accident attended with loss of any human life or with grievous hurt.' },
  { mark: 'b', text: 'Any collision between trains of which one is a train carrying passengers' },
  { mark: 'c', text: 'The derailment of any train carrying passengers' },
  {
    mark: 'd',
    text: 'Accidents which are attended with loss of human life in passenger carrying trains due to train wrecking or attempted train wrecking; cases of trains running over obstructions placed on the line; or passengers falling out of train; fire on train; grievous hurt as defined in the Indian Penal Code; serious damage to railway property of the value exceeding 2 crores. Cases of land slides, breaches by rain/ flood which cause interruption of through running on any important route for at least 24 hours, should also be reported.',
  },
]

const zonalCategories: Item[] = [
  { mark: 'a', text: 'All train accidents,' },
  {
    mark: 'b',
    text: 'Any yard accident having serious repercussions on movement of traffic on through line resulting in dislocation of traffic, for more than the threshold value as per para 108 of Accident manual.',
  },
  {
    mark: 'c',
    text: 'Landslides, breaches, OHE break down etc., which result in dislocation of traffic, for more than the threshold value as per para 108.',
  },
]

const headquartersOrder: Item[] = [
  { mark: '1', text: 'CSO' },
  { mark: '2', text: 'CMD (in case of passenger carrying train accidents)' },
  { mark: '3', text: 'Secretary to GM (for information to GM)' },
  { mark: '4', text: 'AGM' },
  { mark: '5', text: 'COM' },
  { mark: '6', text: 'CPTM' },
  { mark: '7', text: 'CTM/G & PP' },
  {
    mark: '8',
    text: 'Other department controls in Central Control. The respective departmental controls will in turn inform their PHODs, HODs and other officers/supervisors.',
  },
  { mark: '9', text: 'CPRO' },
  { mark: '10', text: 'Dy.COM/Chg' },
  { mark: '11', text: 'Dy.CSO/Traffic, Dy.CSO/Electrical, Dy.CSO/Mechanical and Dy.CSO/S&T' },
]

const divisionalOrder: Item[] = [
  { mark: '1', text: 'Sr. DSO' },
  { mark: '2', text: 'CMS/Sr.MS/MS (in case of passenger carrying trains)' },
  { mark: '3', text: 'DRM' },
  { mark: '4', text: 'ADRM' },
  { mark: '5', text: 'Sr.DOM' },
  {
    mark: '6',
    text: 'Other departmental controls in control office. The respective departmental controls will in turn inform their branch officers and other officials/ supervisors.',
  },
]

const boardCategories: Item[] = [
  { mark: 'a', text: 'All consequential train accidents,' },
  {
    mark: 'b',
    text: 'Any yard accident having serious repercussions on movement of traffic on through/main line resulting in dislocation of traffic for more than the threshold value as per para 108.',
  },
  {
    mark: 'c',
    text: 'Landslides, breaches, OHE break down etc., which result in dislocation of traffic for more than the threshold value as per para 108.',
  },
]

const boardOfficers: Item[] = [
  {
    mark: '1',
    text: 'Director/Safety–I',
    lines: ['Railway: 030 – 43667', 'BSNL : 011 – 23387009, 23303667'],
  },
  {
    mark: '2',
    text: 'Director/ Safety–II',
    lines: ['Railway: 030 – 43446/22388', 'BSNL 011 – 23389987, 23345606, 23303446,', 'Mobile : 09810017905'],
  },
  {
    mark: '3',
    text: 'Director/Safety-III',
    lines: ['Railway: 030 – 43239, 22447', 'BSNL : 011 – 23385836, 23363789'],
  },
  {
    mark: '4',
    text: 'Director/Safety –IV',
    lines: ['Railway: 030 – 43574 BSNL : 011 – 23070944'],
  },
  {
    mark: '5',
    text: 'Safety Cell',
    lines: [
      'Railway: 030 – 43599, 43776, 43426,',
      'BSNL : 011 – 23303426, 23389773, 23303766',
      'FAX : 011 – 23382638, 23383624',
      'Mobile : 09810017905',
    ],
  },
]

function Badge({ mark, color }: { mark: string; color: string }) {
  return (
    <span
      className={`mt-0.5 inline-flex h-7 min-w-7 shrink-0 items-center justify-center rounded-full px-2 text-xs font-bold whitespace-nowrap text-white ${color}`}
    >
      {mark}
    </span>
  )
}

function Items({ items, color }: { items: Item[]; color: string }) {
  return (
    <ol className="mt-3 space-y-3">
      {items.map((item) => (
        <li key={`${item.mark}-${item.text}`} className="flex items-start gap-2">
          <Badge mark={item.mark} color={color} />
          <div className="min-w-0">
            <p className="text-[15px] leading-7">{item.text}</p>
            {item.lines ? (
              <ul className="mt-2 space-y-1.5">
                {item.lines.map((line) => (
                  <li key={line} className="flex items-start gap-2">
                    <span className={`mt-2.5 h-2 w-2 shrink-0 rounded-full ${color}`} />
                    <p className="text-[15px] leading-7">{line}</p>
                  </li>
                ))}
              </ul>
            ) : null}
            {item.points ? <Items items={item.points} color={color} /> : null}
          </div>
        </li>
      ))}
    </ol>
  )
}

function Note({ children }: { children: string }) {
  return (
    <p className="mt-4 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-[15px] leading-7 text-amber-950">
      {children}
    </p>
  )
}

export default function ReportableTrainAccidentsPage() {
  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10 text-slate-800 sm:px-6">
      <div className="mx-auto max-w-4xl">
        <Link href="/topics/accident-manual" className="text-sm font-semibold text-sky-700 hover:text-sky-800">
          Accident Manual
        </Link>

        <header className="mt-4 rounded-2xl bg-linear-to-r from-rose-600 via-orange-600 to-amber-500 px-6 py-7 shadow-md sm:px-8">
          <h1 className="text-2xl font-bold leading-snug text-white sm:text-3xl">Reportable Train Accidents</h1>
        </header>

        <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <Items items={reportable} color={colors[0]} />
        </section>

        <h2 className="mt-8 text-xl font-bold text-rose-700">Reporting of Accidents</h2>

        <section className="mt-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <div className="flex items-start gap-3">
            <Badge mark="402.1" color={colors[1]} />
            <div className="min-w-0">
              <p className="text-[15px] font-semibold leading-7 text-slate-900">To Zonal Railway</p>
              <p className="mt-2 text-[15px] leading-7">
                A telephonic advice should be relayed by Divisional Control to Central Control of Zonal Railway
                Headquarters immediately after the accident in case of following categories of accidents:
              </p>
              <Items items={zonalCategories} color={colors[1]} />
              <Note>
                Note: In addition to this, periodic (monthly) statement of accidents in all categories shall be
                submitted to zonal headquarters in prescribed pro-forma.
              </Note>
              <p className="mt-4 text-[15px] leading-7">
                The CHC/ Central Control shall in turn inform all concerned at Headquarters office including GM, PHODs
                etc in the following order:-
              </p>
              <Items items={headquartersOrder} color={colors[2]} />
              <p className="mt-4 text-[15px] leading-7">
                On getting information from the Central Control, the Officers Concerned should be present in the
                Disaster Management Control Room, II Floor, Railnilayam, Secunderabad for getting further information
                about the accident. As per the need, the DMCR shall be manned with Officers for coordinating relief
                works under the overall Supervision of COM.
              </p>
              <p className="mt-4 text-[15px] leading-7">
                In the same manner, in the Divisional Control Office Dy.CHC (punctuality) shall arrange to inform the
                Divisional Officers in the following order:-
              </p>
              <Items items={divisionalOrder} color={colors[3]} />
            </div>
          </div>
        </section>

        <section className="mt-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <div className="flex items-start gap-3">
            <Badge mark="402.2" color={colors[4]} />
            <div className="min-w-0">
              <p className="text-[15px] font-semibold leading-7 text-slate-900">To Railway Board</p>
              <p className="mt-2 text-[15px] leading-7">
                In respect of the following accidents, a telephonic advice should be relayed to one of the nominated
                officers of the Railway Board in the following order of priority by the Chief Safety officer or in his
                absence by Dy. CSO / Traffic or Dy.CSO / Electrical or Dy.CSO / Mechanical or Dy.CSO / S&T. If all
                these officers happen to be out of Headquarters, the Dy.COM(Coaching) or STM (Coaching) should report
                the accident.
              </p>
              <Items items={boardCategories} color={colors[4]} />
              <Note>
                Note: In addition to this, periodic(monthly) statement of accidents in all categories shall be submitted
                to Railway Board in prescribed pro-forma.
              </Note>
              <p className="mt-4 text-[15px] leading-7">
                Order of priority for reporting of Accidents to one of the following officers of Railway Board :-
              </p>
              <Items items={boardOfficers} color={colors[5]} />
              <Note>
                Note: These telephone numbers are subjected to change from time to time. They need to be updated by the
                concerned authorities.
              </Note>
            </div>
          </div>
        </section>

        <section className="mt-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <div className="flex items-start gap-3">
            <Badge mark="402.3" color={colors[6]} />
            <p className="text-[15px] leading-7">
              To enable the Headquarters Office to advise Railway Board, it is necessary that full details of the
              accident shall be furnished by the Division immediately after the occurrence of the accident, followed by
              further details which were not readily available at the time of sending the first advice.
            </p>
          </div>
        </section>
      </div>
    </div>
  )
}
