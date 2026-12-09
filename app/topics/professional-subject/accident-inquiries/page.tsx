import Link from 'next/link'
import React from 'react'

export const metadata = {
  title: 'Accident inquiries | AOM Adda',
}

const inquiryLevels = [
  {
    no: 'i',
    text: 'All serious accident shall be inquired into by the Commissioner of Railway Safety.',
  },
  {
    no: 'ii',
    text: 'In case Commissioner of Railway Safety or Chief Commissioner of Railway Safety is not in a position to inquire into serious accident cases the Inquiry shall be done by JA Grade Inquiry Committee with DRM as the accepting authority subject to the review by CSO.',
  },
  {
    no: 'iii',
    text: 'All cases of collisions falling under A1 to A4 categories shall be inquired into by a committee of SAG officers with General Manager as the accepting authority unless the same is being inquired into by CRS.',
  },
  {
    no: 'iv',
    text: 'All other consequential train accidents except Unmanned Level Crossing Accidents shall be inquired into by a committee of JA grade officers and in its absence by Branch Officers. DRM shall be the accepting authority for these inquiries subject to the review by CSO.',
  },
  {
    no: 'v',
    text: 'Consequential Unmanned Level Crossing accidents and all other train accidents shall be inquired into by a committee of Senior Scale or Junior Scale Officers as decided by respective DRMs with DRM as the accepting authority.',
  },
  {
    no: 'vi',
    text: 'All yard accidents shall be inquired into by a Committee of Senior Supervisors with Senior DSO/ DSO as accepting authority.',
  },
  {
    no: 'vii',
    text: 'All cases of indicative Accidents shall be inquired into by a Committee of Senior or Junior Scale Officers with DRM as the accepting authority.',
  },
  {
    no: 'viii',
    text: 'General Manager or DRM can have the inquiry conducted by a committee of higher levels of officers than the above mentioned levels depending upon the seriousness of accident.',
  },
  {
    no: 'ix',
    text: 'In accident cases wherein the Inquiry Committee determines responsibility on the Staff of Foreign Railway, the Inquiry Report should be put up to the Principal Head of the Department of the concerned department of the Railway on which the accident took place through CSO after which such inquiry report shall be accepted by the AGM (instead of DRM). Finalization of Inter-railway DAR cases arising out of such inquiry reports be followed up by the Principal Head of the Department of the concerned department of the Railway on which the accident took place. If suitable response is not received from the respondent railway at General Managers’ level, then the case should be referred to Railway Board.',
  },
  {
    no: 'x',
    text: 'All cases of equipment failure shall be inquired into by Senior Supervisors/Supervisors of respective departments.',
  },
  {
    no: 'xi',
    text: 'All inquiries will be ordered by the concerned DRM except for inquiries into collisions as per item (iii) as above wherein General Manager will order the inquiries.',
  },
]

const enquirySchedule = [
  { no: '1', time: 'D', remarks: 'Date of Accident' },
  {
    no: '2',
    time: 'D + 1',
    remarks:
      'DRM /GM* shall order the inquiry, if no particular department accepts the responsibility.',
  },
  {
    no: '3',
    time: 'D + 3',
    remarks: 'Committee shall convene the inquiry into the accident.',
  },
  {
    no: '4',
    time: 'D + 7',
    remarks: 'Committee shall submit the inquiry report to DRM/GM*.',
  },
  {
    no: '5',
    time: 'D + 10',
    remarks: 'Acceptance of inquiry report by the DRM/GM*.',
  },
  {
    no: '6',
    time: 'D + 15',
    remarks: 'Inquiry reports will be finalized by CSO/AGM.',
  },
  {
    no: '7',
    time: 'D + 20',
    remarks:
      'Submission of inquiry report to CRS for the section of the Railways on which the accident occurred with the remarks. A copy of findings of the Inquiry Report to be sent to Railway Board.',
  },
  {
    no: '8',
    time: 'D + 90',
    remarks: 'DAR action against responsible officials to be completed.',
  },
]

const markerTone = {
  rose: 'bg-rose-600 text-white',
  sky: 'bg-sky-600 text-white',
  violet: 'bg-violet-600 text-white',
} as const

function ListMark({
  label,
  tone,
  lineClassName,
  connect = false,
}: {
  label: string
  tone: keyof typeof markerTone
  lineClassName: string
  connect?: boolean
}) {
  return (
    <div className="relative flex w-16 shrink-0 justify-center">
      {connect ? (
        <span className={`absolute top-10 bottom-0 w-px ${lineClassName}`} aria-hidden />
      ) : null}
      <span
        className={`relative z-10 inline-flex h-9 min-w-12 items-center justify-center rounded-full px-2.5 text-[11px] font-extrabold tracking-tight shadow-md ring-1 ${markerTone[tone]}`}
      >
        {label}
      </span>
    </div>
  )
}

const AccidentInquiriesPage = () => {
  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10 text-slate-800 sm:px-6">

      <div className="relative mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:py-12">
        <Link href="/topics/professional-subject" className="text-sm font-semibold text-sky-700 hover:text-sky-800">Professional subject</Link>
        <article className="mt-4 space-y-5">
          <header className="rounded-2xl bg-linear-to-r from-sky-600 via-indigo-600 to-violet-600 px-6 py-7 text-left shadow-md sm:px-8">
            <h1 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Accident inquiries
            </h1>
          </header>

          <div className="space-y-6 px-4 py-6 sm:px-8 sm:py-8 lg:px-10">
            <section className="rounded-2xl border border-slate-200 bg-white shadow-sm">
              <div className="px-5 pt-5 sm:px-6">
                <h2 className="text-[15px] font-semibold leading-relaxed text-rose-800 sm:text-base">
                  Sub: Definition and Re-classification of Accidents on Indian Railways.
                </h2>
              </div>
              <div className="space-y-4 px-4 py-5 sm:px-5">
                <p className="text-[15px] leading-[1.8] text-slate-800 sm:text-base">
                  Attention is invited to Item No. 9 – Level of Enquiry of Board’s letter No. 2000/Safety(A&R)/19/20 dated 13.12.2000. Board has made some additions/modifications in Item No. 9. A copy of revised Item No. 9 is enclosed which may please be incorporated in above letter and circulated to concerned officers of all your divisions for information and compliance.
                </p>
                <p className="text-[15px] leading-[1.8] text-slate-800 sm:text-base">
                  Please acknowledge the receipt of this letter.
                </p>
                <p className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-[15px] leading-[1.8] text-slate-800 sm:text-base">
                  Revised Item No. 9 to replace the existing item 9 at pages 6-7 of letter No. 2000/Safety(A&R)/19/20 dated 13.12.2000 regarding levels of accident inquiries to be conducted in various accidents:
                </p>
                <h3 className="text-sm font-bold tracking-[0.12em] text-rose-800 sm:text-base">
                  Accident Inquiry by the Railways:
                </h3>
                <ol>
                  {inquiryLevels.map((item, index) => (
                    <li key={item.no} className="flex gap-3 pb-3 last:pb-0 sm:gap-4">
                      <ListMark
                        label={item.no}
                        tone="rose"
                        lineClassName="bg-rose-400/35"
                        connect={index < inquiryLevels.length - 1}
                      />
                      <p className="flex-1 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-[15px] leading-[1.75] text-slate-800 ">
                        {item.text}
                      </p>
                    </li>
                  ))}
                </ol>
              </div>
            </section>

            <section className="rounded-2xl border border-slate-200 bg-white shadow-sm">
              <div className="px-5 pt-5 sm:px-6">
                <h2 className="text-[15px] font-semibold leading-relaxed text-amber-800 sm:text-base">
                  Sub: Definition and Re-classification of Accidents on Indian Railways.
                </h2>
              </div>
              <div className="space-y-4 px-4 py-5 sm:px-5">
                <p className="text-[15px] leading-[1.8] text-slate-800 sm:text-base">
                  Ref: CSO/S.E. Railway’s letter No. 50/319/AM/Pt.3/2 dated 13.02.2006.
                </p>
                <p className="text-[15px] leading-[1.8] text-slate-800 sm:text-base">
                  Vide above letter South Eastern Railway has sought clarification on Item No. (vii) of revised item No. 9 circulated vide Board’s letter of even number dated 03.01.2006 regarding accepting authority in all cases of indicative accidents. The matter has been examined in this office and it has been decided to modify Item No. (vii) as under:-
                </p>
                <blockquote className="border-l-2 border-amber-400/50 pl-4 text-[15px] leading-[1.8] text-amber-800 italic sm:text-base">
                  “All cases of indicative Accidents shall be inquired into by a Committee of Senior or Junior Scale Officers with DRM as the accepting authority except all cases of signal passing at danger shall be enquired into by a JA grade Committee of officers at Divisional level with Sr. DSO/DSO as one of the members”.
                </blockquote>
                <p className="text-[15px] leading-[1.8] text-slate-800 sm:text-base">
                  Above revised contents may be circulated to concerned officers of all your division for information and necessary action.
                </p>
              </div>
            </section>

            <section className="rounded-2xl border border-slate-200 bg-white shadow-sm">
              <div className="px-5 pt-5 sm:px-6">
                <h2 className="text-[15px] font-semibold leading-relaxed text-sky-800 sm:text-base">
                  Sub: Procedure for completion of Departmental accident inquiries.
                </h2>
              </div>
              <div className="space-y-4 px-4 py-5 sm:px-5">
                <p className="text-[15px] leading-[1.8] text-slate-800 sm:text-base">
                  It is observed from the Accident Manuals of the Zonal Railways that there is no uniformity in time schedule of completion of Inquiry Report/D&AR at various levels. In order to ensure timely completion of accident inquiry report/DAR following model time schedule should be adopted.
                </p>
                <h3 className="text-sm font-bold tracking-[0.08em] text-sky-800 sm:text-[15px]">
                  SCHEDULE OF PROCEDURE FOR COMPLETION OF ACCIDENT ENQUIRY AT ZONAL RAILWAY LEVEL
                </h3>
                <div className="overflow-x-auto rounded-xl border border-slate-200">
                  <table className="w-full min-w-160 border-collapse text-left text-sm lg:min-w-full">
                    <thead>
                      <tr className="bg-linear-to-r from-amber-600 to-orange-600 text-white">
                        <th className="w-20  px-4 py-3 font-semibold">
                          Sl. No.
                        </th>
                        <th className="w-32 border-b  px-4 py-3 font-semibold">
                          Model Time
                        </th>
                        <th className="border-b  px-4 py-3 font-semibold">
                          Remarks
                        </th>
                      </tr>
                    </thead>
                    <tbody className="text-[15px] leading-[1.7] text-slate-800">
                      {enquirySchedule.map((row, index) => (
                        <tr
                          key={row.no}
                          className={`align-top ${index % 2 === 1 ? 'bg-slate-50' : ''} ${index < enquirySchedule.length - 1 ? 'border-b border-slate-200' : ''}`}
                        >
                          <td className="px-4 py-3">
                            <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-sky-600 text-xs font-bold text-white">
                              {row.no}
                            </span>
                          </td>
                          <td className="border-l border-slate-200 px-4 py-3">
                            <span className="inline-flex text-sm font-semibold">
                              {row.time}
                            </span>
                          </td>
                          <td className="border-l border-slate-200 px-4 py-3">{row.remarks}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <p className="text-sm font-semibold text-sky-800">* For SAG Level Inquiries.</p>
                <ol>
                  <li className="flex gap-3 pb-3 sm:gap-4">
                    <ListMark label="(i)" tone="sky" lineClassName="bg-sky-400/35" connect />
                    <p className="flex-1 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-[15px] leading-[1.75] text-slate-800 ">
                      DRM/GM may decide to have the inquiry conducted even if a particular department accepts the responsibility for enabling through review of associated systems involved in the accident.
                    </p>
                  </li>
                  <li className="flex gap-3 sm:gap-4">
                    <ListMark label="(ii)" tone="sky" lineClassName="bg-sky-400/35" />
                    <p className="flex-1 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-[15px] leading-[1.75] text-slate-800 ">
                      Time limits prescribed above are the maximum period of time. Railway should make efforts to finalize the Inquiry Report and D&AR action as early as possible but not beyond the prescribed time limits.
                    </p>
                  </li>
                </ol>
              </div>
            </section>

            <section className="rounded-2xl border border-slate-200 bg-white shadow-sm">
              <div className="px-5 pt-5 sm:px-6">
                <h2 className="text-[15px] font-semibold leading-relaxed text-violet-800 sm:text-base">
                  Sub: Procedure for completion of Departmental accident inquiries.
                </h2>
              </div>
              <div className="space-y-4 px-4 py-5 sm:px-5">
                <p className="text-[15px] leading-[1.8] text-slate-800 sm:text-base">
                  In continuation of Board’s letter of even number dated 2.2.2006, the S.No.5 of the Model Time Schedule for completion of accident enquiry at Zonal Railway level has been slightly modified as under :-
                </p>
                <div className="overflow-x-auto rounded-xl border border-slate-200">
                  <table className="w-full min-w-160 border-collapse text-left text-sm lg:min-w-full">
                    <thead>
                      <tr className="bg-linear-to-r from-amber-600 to-orange-600 text-white">
                        <th className="w-20  px-4 py-3 font-semibold">S.No.</th>
                        <th className="w-32 border-b  px-4 py-3 font-semibold">
                          Model Time
                        </th>
                        <th className="border-b  px-4 py-3 font-semibold">
                          Remarks
                        </th>
                      </tr>
                    </thead>
                    <tbody className="text-[15px] leading-[1.7] text-slate-800">
                      <tr className="align-top">
                        <td className="px-4 py-3">
                          <span className="inline-flex h-8 min-w-8 items-center justify-center rounded-full bg-violet-600 px-2 text-xs font-bold text-white">
                            5.
                          </span>
                        </td>
                        <td className="border-l border-slate-200 px-4 py-3">
                          <span className="inline-flex text-sm font-semibold">
                            D+10
                          </span>
                        </td>
                        <td className="border-l border-slate-200 px-4 py-3">
                          Acceptance of inquiry report by the GM*/DRM/Sr. DSO (only for yard accident) .
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p className="text-sm font-semibold text-violet-800">* For SAG Level Inquiries</p>
                <p className="text-[15px] leading-[1.8] text-slate-800 sm:text-base">
                  Above revised contents may be circulated to concerned officers of all your division for information and necessary action.
                </p>
                <p className="text-[15px] leading-[1.8] text-slate-800 sm:text-base">
                  Board desires that the above schedule model for completion of accident inquiries / DAR may please be circulated to all concerned officers of all divisions of your Railway for strict compliance.
                </p>
              </div>
            </section>

            <section className="rounded-2xl border border-slate-200 bg-white shadow-sm">
              <div className="px-5 pt-5 sm:px-6">
                <h2 className="text-[15px] font-semibold leading-relaxed text-emerald-800 sm:text-base">
                  Sub: Definition and Re-classification of Accidents on Indian Railways.
                </h2>
              </div>
              <div className="space-y-4 px-4 py-5 sm:px-5">
                <p className="text-[15px] leading-[1.8] text-slate-800 sm:text-base">
                  In continuation of Board’s letter of even number dated 3-1-2006, Sub item (ii) of item no.9 have been slightly amended as under:
                </p>
                <blockquote className="border-l-2 border-emerald-400/50 pl-4 text-[15px] leading-[1.8] text-emerald-800 italic sm:text-base">
                  “In case CRS or CCRS is not in a position to inquire into serious accident cases, the inquiry should be done at least by a committee of JA grade officer, formed in consultation with CRS/CCRS .”
                </blockquote>
                <p className="text-[15px] leading-[1.8] text-slate-800 sm:text-base">
                  Above revised contents may be circulated to concerned officers of all your division for information and necessary action.
                </p>
              </div>
            </section>
          </div>
        </article>
      </div>
    </div>
  )
}

export default AccidentInquiriesPage
