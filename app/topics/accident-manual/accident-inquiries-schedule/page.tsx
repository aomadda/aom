import Link from 'next/link'

export const metadata = {
  title: 'Accident Inquiries Schedule | AOM Adda',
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
  'bg-fuchsia-700',
]

type Item = { mark: string; text: string }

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
          <p className="text-[15px] leading-7">{item.text}</p>
        </li>
      ))}
    </ol>
  )
}

const inquiryLevels: Item[] = [
  { mark: 'i', text: 'All serious accident shall be inquired into by the Commissioner of Railway Safety.' },
  {
    mark: 'ii',
    text: 'In case Commissioner of Railway Safety or Chief Commissioner of Railway Safety is not in a position to inquire into serious accident cases the Inquiry shall be done by JA Grade Inquiry Committee with DRM as the accepting authority subject to the review by CSO.',
  },
  {
    mark: 'iii',
    text: 'All cases of collisions falling under A1 to A4 categories shall be inquired into by a committee of SAG officers with General Manager as the accepting authority unless the same is being inquired into by CRS.',
  },
  {
    mark: 'iv',
    text: 'All other consequential train accidents except Unmanned Level Crossing Accidents shall be inquired into by a committee of JA grade officers and in its absence by Branch Officers. DRM shall be the accepting authority for these inquiries subject to the review by CSO.',
  },
  {
    mark: 'v',
    text: 'Consequential Unmanned Level Crossing accidents and all other train accidents shall be inquired into by a committee of Senior Scale or Junior Scale Officers as decided by respective DRMs with DRM as the accepting authority.',
  },
  {
    mark: 'vi',
    text: 'All yard accidents shall be inquired into by a Committee of Senior Supervisors with Senior DSO/ DSO as accepting authority.',
  },
  {
    mark: 'vii',
    text: 'All cases of indicative Accidents shall be inquired into by a Committee of Senior or Junior Scale Officers with DRM as the accepting authority.',
  },
  {
    mark: 'viii',
    text: 'General Manager or DRM can have the inquiry conducted by a committee of higher levels of officers than the above mentioned levels depending upon the seriousness of accident.',
  },
  {
    mark: 'ix',
    text: 'In accident cases wherein the Inquiry Committee determines responsibility on the Staff of Foreign Railway, the Inquiry Report should be put up to the Principal Head of the Department of the concerned department of the Railway on which the accident took place through CSO after which such inquiry report shall be accepted by the AGM (instead of DRM). Finalization of Inter-railway DAR cases arising out of such inquiry reports be followed up by the Principal Head of the Department of the concerned department of the Railway on which the accident took place. If suitable response is not received from the respondent railway at General Managers’ level, then the case should be referred to Railway Board.',
  },
  {
    mark: 'x',
    text: 'All cases of equipment failure shall be inquired into by Senior Supervisors/Supervisors of respective departments.',
  },
  {
    mark: 'xi',
    text: 'All inquiries will be ordered by the concerned DRM except for inquiries into collisions as per item (iii) as above wherein General Manager will order the inquiries.',
  },
]

const timeNotes: Item[] = [
  {
    mark: 'i',
    text: 'DRM/GM may decide to have the inquiry conducted even if a particular department accepts the responsibility for enabling through review of associated systems involved in the accident.',
  },
  {
    mark: 'ii',
    text: 'Time limits prescribed above are the maximum period of time. Railway should make efforts to finalize the Inquiry Report and D&AR action as early as possible but not beyond the prescribed time limits.',
  },
]

const scheduleRows = [
  ['1', 'D', 'Date of Accident'],
  ['2', 'D + 1', 'DRM /GM* shall order the inquiry, if no particular department accepts the responsibility.'],
  ['3', 'D + 3', 'Committee shall convene the inquiry into the accident.'],
  ['4', 'D + 7', 'Committee shall submit the inquiry report to DRM/GM*.'],
  ['5', 'D + 10', 'Acceptance of inquiry report by the DRM/GM*.'],
  ['6', 'D + 15', 'Inquiry reports will be finalized by CSO/AGM.'],
  [
    '7',
    'D + 20',
    'Submission of inquiry report to CRS for the section of the Railways on which the accident occurred with the remarks. A copy of findings of the Inquiry Report to be sent to Railway Board.',
  ],
  ['8', 'D + 90', 'DAR action against responsible officials to be completed.'],
]

export default function AccidentInquiriesSchedulePage() {
  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10 text-slate-800 sm:px-6">
      <div className="mx-auto max-w-4xl">
        <Link href="/topics/accident-manual" className="text-sm font-semibold text-sky-700 hover:text-sky-800">
          Accident Manual
        </Link>

        <header className="mt-4 rounded-2xl bg-linear-to-r from-sky-600 via-indigo-600 to-violet-600 px-6 py-7 shadow-md sm:px-8">
          <h1 className="text-2xl font-bold leading-snug text-white sm:text-3xl">Accident Inquiries Schedule</h1>
        </header>

        <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <h2 className="text-[15px] font-semibold leading-7 text-sky-800">
            Sub: Definition and Re-classification of Accidents on Indian Railways.
          </h2>
          <p className="mt-3 text-[15px] leading-7">
            Attention is invited to Item No. 9 – Level of Enquiry of Board’s letter No. 2000/Safety(A&amp;R)/19/20 dated
            13.12.2000. Board has made some additions/modifications in Item No. 9. A copy of revised Item No. 9 is
            enclosed which may please be incorporated in above letter and circulated to concerned officers of all your
            divisions for information and compliance.
          </p>
          <p className="mt-3 text-[15px] leading-7">Please acknowledge the receipt of this letter.</p>
        </section>

        <section className="mt-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <p className="text-[15px] leading-7">
            Revised Item No. 9 to replace the existing item 9 at pages 6-7 of letter No. 2000/Safety(A&amp;R)/19/20 dated
            13.12.2000 regarding levels of accident inquiries to be conducted in various accidents:
          </p>
          <h2 className="mt-4 text-[15px] font-semibold leading-7 text-indigo-800">Accident Inquiry by the Railways:</h2>
          <Items items={inquiryLevels} color={colors[6]} />
        </section>

        <section className="mt-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <h2 className="text-[15px] font-semibold leading-7 text-emerald-800">
            Sub: Definition and Re-classification of Accidents on Indian Railways.
          </h2>
          <p className="mt-3 text-[15px] leading-7">
            Ref: CSO/S.E. Railway’s letter No. 50/319/AM/Pt.3/2 dated 13.02.2006.
          </p>
          <p className="mt-3 text-[15px] leading-7">
            Vide above letter South Eastern Railway has sought clarification on Item No. (vii) of revised item No. 9
            circulated vide Board’s letter of even number dated 03.01.2006 regarding accepting authority in all cases of
            indicative accidents. The matter has been examined in this office and it has been decided to modify Item
            No. (vii) as under:-
          </p>
          <p className="mt-3 rounded-xl border-l-4 border-emerald-500 bg-emerald-50 px-4 py-3 text-[15px] leading-7">
            “All cases of indicative Accidents shall be inquired into by a Committee of Senior or Junior Scale Officers
            with DRM as the accepting authority except all cases of signal passing at danger shall be enquired into by
            a JA grade Committee of officers at Divisional level with Sr. DSO/DSO as one of the members”.
          </p>
          <p className="mt-3 text-[15px] leading-7">
            Above revised contents may be circulated to concerned officers of all your division for information and
            necessary action.
          </p>
        </section>

        <section className="mt-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <h2 className="text-[15px] font-semibold leading-7 text-amber-800">
            Sub: Procedure for completion of Departmental accident inquiries.
          </h2>
          <p className="mt-3 text-[15px] leading-7">
            It is observed from the Accident Manuals of the Zonal Railways that there is no uniformity in time schedule
            of completion of Inquiry Report/D&amp;AR at various levels. In order to ensure timely completion of accident
            inquiry report/DAR following model time schedule should be adopted.
          </p>
          <h3 className="mt-4 text-[15px] font-semibold leading-7 text-orange-800">
            SCHEDULE OF PROCEDURE FOR COMPLETION OF ACCIDENT ENQUIRY AT ZONAL RAILWAY LEVEL
          </h3>
          <div className="mt-3 overflow-x-auto rounded-xl border border-slate-200">
            <table className="w-full min-w-160 border-collapse text-left">
              <thead>
                <tr className="bg-linear-to-r from-amber-600 to-orange-600 text-white">
                  <th className="px-4 py-3 text-sm font-semibold">Sl. No.</th>
                  <th className="px-4 py-3 text-sm font-semibold">Model Time</th>
                  <th className="px-4 py-3 text-sm font-semibold">Remarks</th>
                </tr>
              </thead>
              <tbody>
                {scheduleRows.map((row) => (
                  <tr key={row[0]} className="border-t border-slate-200">
                    <td className="px-4 py-3 align-top">
                      <Badge mark={row[0]} color={colors[7]} />
                    </td>
                    <td className="px-4 py-3 align-top">
                      <span className="inline-flex rounded-full bg-sky-100 px-3 py-1 text-sm font-semibold text-sky-900">
                        {row[1]}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-[15px] leading-7">{row[2]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-[15px] leading-7 text-amber-900">* For SAG Level Inquiries.</p>
          <Items items={timeNotes} color={colors[3]} />
        </section>

        <section className="mt-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <h2 className="text-[15px] font-semibold leading-7 text-violet-800">
            Sub: Procedure for completion of Departmental accident inquiries.
          </h2>
          <p className="mt-3 text-[15px] leading-7">
            In continuation of Board’s letter of even number dated 2.2.2006, the S.No.5 of the Model Time Schedule for
            completion of accident enquiry at Zonal Railway level has been slightly modified as under :-
          </p>
          <div className="mt-3 overflow-x-auto rounded-xl border border-slate-200">
            <table className="w-full min-w-160 border-collapse text-left">
              <thead>
                <tr className="bg-linear-to-r from-violet-600 to-fuchsia-600 text-white">
                  <th className="px-4 py-3 text-sm font-semibold">S.No.</th>
                  <th className="px-4 py-3 text-sm font-semibold">Model Time</th>
                  <th className="px-4 py-3 text-sm font-semibold">Remarks</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="px-4 py-3 align-top">
                    <Badge mark="5" color={colors[4]} />
                  </td>
                  <td className="px-4 py-3 align-top">
                    <span className="inline-flex rounded-full bg-violet-100 px-3 py-1 text-sm font-semibold text-violet-900">
                      D+10
                    </span>
                  </td>
                  <td className="px-4 py-3 text-[15px] leading-7">
                    Acceptance of inquiry report by the GM*/DRM/Sr. DSO (only for yard accident) .
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-[15px] leading-7 text-violet-900">* For SAG Level Inquiries</p>
          <p className="mt-3 text-[15px] leading-7">
            Above revised contents may be circulated to concerned officers of all your division for information and
            necessary action.
          </p>
        </section>

        <section className="mt-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <p className="text-[15px] leading-7">
            Board desires that the above schedule model for completion of accident inquiries / DAR may please be
            circulated to all concerned officers of all divisions of your Railway for strict compliance.
          </p>
        </section>

        <section className="mt-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <h2 className="text-[15px] font-semibold leading-7 text-rose-800">
            Sub: Definition and Re-classification of Accidents on Indian Railways.
          </h2>
          <p className="mt-3 text-[15px] leading-7">
            In continuation of Board’s letter of even number dated 3-1-2006, Sub item (ii) of item no.9 have been
            slightly amended as under:
          </p>
          <p className="mt-3 rounded-xl border-l-4 border-rose-500 bg-rose-50 px-4 py-3 text-[15px] leading-7">
            “In case CRS or CCRS is not in a position to inquire into serious accident cases, the inquiry should be done
            at least by a committee of JA grade officer, formed in consultation with CRS/CCRS .”
          </p>
          <p className="mt-3 text-[15px] leading-7">
            Above revised contents may be circulated to concerned officers of all your division for information and
            necessary action.
          </p>
        </section>
      </div>
    </div>
  )
}
