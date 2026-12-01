import Link from 'next/link'

export const metadata = {
  title: 'Duties of Commercial Staff in case of Accident | AOM Adda',
}

const heading = 'Duties of Commercial Staff in case of Accident'

const nominatedIntro =
  'Nominated Commercial officials (para no. 3) on receipt of information of train accident would proceed to the site of accident by the quickest available means.'

const nominatedNote = '(Designations of HODs and Dy HODs may differ from zone to zone.)'

const nominatedOfficials: [string, string][] = [
  ['a', 'CCM'],
  ['b', 'CCM/G&R'],
  ['c', 'CCO'],
  ['d', 'CCM/Services & Marketing)'],
  ['e', 'Dy. CCM/General'],
  ['f', 'Dy. CCM/Catering'],
  ['g', 'SCM/General'],
]

const seriousAccident =
  'In case of serious accidents involving passenger trains, CCO (in absence of CCO, CCM (S&M) or CCM/IT will proceed to the site of accident. CCM/G will remain in Commercial Control.'

const centersTitle = 'Centers of Activity:'

const centers: [string, string][] = [
  ['a', 'Headquarter'],
  ['b', 'Divisional Commercial Control'],
  ['c', 'Site of Accident.'],
]

const phoneLines = ['Telephone Nos. P&T', 'Rly.', 'Fax']

function Points({
  items,
  badge,
  tone,
}: {
  items: [string, string][]
  badge: string
  tone: string
}) {
  return (
    <ul className="mt-3 space-y-2">
      {items.map(([mark, text]) => (
        <li key={`${mark}-${text}`} className={`flex gap-3 rounded-xl border px-3 py-2.5 ${tone}`}>
          <span
            className={`flex h-7 min-w-7 shrink-0 items-center justify-center rounded-full px-2 text-xs font-bold text-white ${badge}`}
          >
            {mark}
          </span>
          <span className="text-[15px] leading-7">{text}</span>
        </li>
      ))}
    </ul>
  )
}

function Dots({ lines, tone, dot }: { lines: string[]; tone: string; dot: string }) {
  return (
    <ul className="mt-3 space-y-2">
      {lines.map((line) => (
        <li key={line} className={`flex gap-3 rounded-xl border px-3 py-2.5 ${tone}`}>
          <span className={`mt-2.5 h-2.5 w-2.5 shrink-0 rounded-full ${dot}`} />
          <span className="text-[15px] leading-7">{line}</span>
        </li>
      ))}
    </ul>
  )
}

export default function DutiesOfCommercialStaffInCaseOfAccidentPage() {
  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10 text-slate-800 sm:px-6">
      <div className="mx-auto max-w-3xl">
        <Link
          href="/topics/indian-railways-operating-manual"
          className="text-sm font-semibold text-sky-700 hover:text-sky-800"
        >
          Indian Railways Operating Manual
        </Link>

        <header className="mt-4 rounded-2xl bg-linear-to-r from-sky-600 via-blue-600 to-indigo-600 px-6 py-7 shadow-md sm:px-8">
          <h1 className="text-2xl font-bold leading-snug text-white sm:text-3xl">{heading}</h1>
        </header>

        <section className="mt-6 rounded-2xl border border-slate-200 bg-white px-5 py-5 shadow-sm sm:px-6">
          <p className="text-[15px] leading-7">{nominatedIntro}</p>
          <p className="mt-3 text-[15px] leading-7 text-slate-700">{nominatedNote}</p>
          <Points items={nominatedOfficials} badge="bg-sky-600" tone="border-sky-100 bg-sky-50/70" />
        </section>

        <section className="mt-6 rounded-2xl border border-slate-200 bg-white px-5 py-5 shadow-sm sm:px-6">
          <p className="text-[15px] leading-7">{nominatedIntro}</p>
          <p className="mt-3 text-[15px] leading-7">{seriousAccident}</p>
        </section>

        <section className="mt-6 rounded-2xl border border-slate-200 bg-white px-5 py-5 shadow-sm sm:px-6">
          <h2 className="text-lg font-bold text-indigo-700">{centersTitle}</h2>
          <Points items={centers} badge="bg-indigo-600" tone="border-indigo-100 bg-indigo-50/70" />
        </section>

        <section className="mt-6 rounded-2xl border border-slate-200 bg-white px-5 py-5 shadow-sm sm:px-6">
          <h2 className="text-lg font-bold text-violet-700">Headquarter</h2>
          <ul className="mt-4 space-y-2">
            <li className="rounded-xl border border-violet-100 bg-violet-50/70 px-3 py-2.5">
              <div className="flex gap-3">
                <span className="flex h-7 min-w-7 shrink-0 items-center justify-center rounded-full bg-violet-600 px-2 text-xs font-bold text-white">
                  i
                </span>
                <span className="text-[15px] leading-7">
                  Commercial Control will have DOT and railway Telephones, FAX, photocopier machine and a PC with
                  an Internet. The details are as under:-
                </span>
              </div>
              <div className="mt-2 pl-6">
                <Dots lines={phoneLines} tone="border-violet-100 bg-white" dot="bg-violet-500" />
              </div>
            </li>
            <li className="flex gap-3 rounded-xl border border-violet-100 bg-violet-50/70 px-3 py-2.5">
              <span className="flex h-7 min-w-7 shrink-0 items-center justify-center rounded-full bg-violet-600 px-2 text-xs font-bold text-white">
                ii
              </span>
              <span className="text-[15px] leading-7">
                Commercial Control office in Headquarter would be manned by officers round the clock basis. In case
                of serious accident of passenger carrying trains, CCM/G will immediately come to Control office. In
                his absence, CCM(IT)/CCM(S&M) and Dy.CCM/G will come to the Control office. If Dy.CCM/G is not
                available, SCM/G will attend. Thereafter, Control duties will be assigned as per roster for manning
                the Control office round the clock. Besides regular staff manning commercial control at least one
                officer and one inspector will remain in the control round the clock. Officer deputed will be
                responsible for proper functioning of the control.
              </span>
            </li>
            <li className="rounded-xl border border-violet-100 bg-violet-50/70 px-3 py-2.5">
              <div className="flex gap-3">
                <span className="flex h-7 min-w-7 shrink-0 items-center justify-center rounded-full bg-violet-600 px-2 text-xs font-bold text-white">
                  iii
                </span>
                <span className="text-[15px] leading-7">
                  Headquarter Commercial Control would collect following information:
                </span>
              </div>
              <div className="mt-2 pl-6">
                <Points
                  items={[
                    ['a', 'Time and place of accident from Operating Emergency Control.'],
                    [
                      'b',
                      'Details of dead/injured Passengers, rescue operations, helps/assistance being rendered at the site of accident, enroute etc. from the divisional Commercial control/control at the site of accident.',
                    ],
                    [
                      'c',
                      'Details of specials being run to the accident site and officials accompanying from Operating Emergency Control.',
                    ],
                    [
                      'd',
                      'CCM/IT will get the reservation charts printed and supplied to control. In addition the addresses as per requisition slips shall also be get collected by CCM/IT & supplied to Commercial control, and Divisional Control.',
                    ],
                  ]}
                  badge="bg-fuchsia-600"
                  tone="border-fuchsia-100 bg-white"
                />
              </div>
            </li>
            <li className="rounded-xl border border-violet-100 bg-violet-50/70 px-3 py-2.5">
              <div className="flex gap-3">
                <span className="flex h-7 min-w-7 shrink-0 items-center justify-center rounded-full bg-violet-600 px-2 text-xs font-bold text-white">
                  iv
                </span>
                <span className="text-[15px] leading-7">Commercial control at HQ will maintain: -</span>
              </div>
              <div className="mt-2 pl-6">
                <Points
                  items={[
                    [
                      'a',
                      'Telephone and FAX numbers of the control at accident site manned by Commercial officer.',
                    ],
                    [
                      'b',
                      'Names and phone numbers of hospitals where injured are admitted/(i) with names of passengers and (ii) location of dead bodies identified (iii) digital photographs of all injured and dead transmitted through computer network to be displayed and at sites or telecast & all enquiry offices.',
                    ],
                    [
                      'c',
                      'Telephone and FAX numbers of enquiry offices that would have been set up at various stations including at other Zonal Railway.',
                    ],
                  ]}
                  badge="bg-fuchsia-600"
                  tone="border-fuchsia-100 bg-white"
                />
              </div>
            </li>
            {(
              [
                [
                  'v',
                  'Commercial control in the Headquarters office would constantly monitor the information relayed from the divisions and other railways regarding the dead and injured persons and enquiry offices opened at important stations.',
                ],
                [
                  'vi',
                  'Commercial control in the HQ office will monitor/coordinate regarding assistance required by the division from other divisions/other railways in terms of deployment of material, staff and officers.',
                ],
                [
                  'vii',
                  'In case of confirmation of death/injury, the Commercial control will inform the concerned division/railway (Commercial control) to convey the information to the family of affected passengers.',
                ],
                ['viii', 'Maintain a log of events.'],
              ] as [string, string][]
            ).map(([mark, text]) => (
              <li
                key={mark}
                className="flex gap-3 rounded-xl border border-violet-100 bg-violet-50/70 px-3 py-2.5"
              >
                <span className="flex h-7 min-w-7 shrink-0 items-center justify-center rounded-full bg-violet-600 px-2 text-xs font-bold text-white">
                  {mark}
                </span>
                <span className="text-[15px] leading-7">{text}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-6 rounded-2xl border border-slate-200 bg-white px-5 py-5 shadow-sm sm:px-6">
          <h2 className="text-lg font-bold text-teal-700">Divisional Control</h2>
          <ul className="mt-4 space-y-2">
            <li className="flex gap-3 rounded-xl border border-teal-100 bg-teal-50/70 px-3 py-2.5">
              <span className="flex h-7 min-w-7 shrink-0 items-center justify-center rounded-full bg-teal-600 px-2 text-xs font-bold text-white">
                i
              </span>
              <span className="text-[15px] leading-7">
                Control Offices will have DOT/Rly. Telephones, FAX, photocopier machine and a PC with an Internet
                connection. The details of telephones and faxes of all the divisions should also be kept: -
              </span>
            </li>
            <li className="flex gap-3 rounded-xl border border-teal-100 bg-teal-50/70 px-3 py-2.5">
              <span className="flex h-7 min-w-7 shrink-0 items-center justify-center rounded-full bg-teal-600 px-2 text-xs font-bold text-white">
                ii
              </span>
              <span className="text-[15px] leading-7">
                Commercial Control in Division would be manned by officers on round the clock basis. In case of
                serious accident of passenger carrying trains, DCM in his absence, DCM/Catering, where available or
                one of the ACMs will immediately come to the Control. Thereafter, Control duties will be assigned as
                per roster for manning the Control office. Second senior most commercial officer of the division will
                work as incharge of the Commercial control.
              </span>
            </li>
            <li className="rounded-xl border border-teal-100 bg-teal-50/70 px-3 py-2.5">
              <div className="flex gap-3">
                <span className="flex h-7 min-w-7 shrink-0 items-center justify-center rounded-full bg-teal-600 px-2 text-xs font-bold text-white">
                  iii
                </span>
                <span className="text-[15px] leading-7">
                  Divisional Commercial Control would collect the following information from Divisional Emergency
                  Control/accident site:-
                </span>
              </div>
              <div className="mt-2 pl-6">
                <Points
                  items={[
                    ['a', 'Time and place of accident from Operating Emergency Control office.'],
                    [
                      'b',
                      'Details of causalities – dead/injured and safe passengers from operating emergency control office.',
                    ],
                    [
                      'c',
                      'Details of specials being run to accident site and officials accompanying from Operating Emergency Control office and monitor their arrangements.',
                    ],
                    [
                      'd',
                      'Details of rescue operations and assistance being rendered to the affected passengers.',
                    ],
                  ]}
                  badge="bg-emerald-600"
                  tone="border-emerald-100 bg-white"
                />
              </div>
            </li>
            <li className="flex gap-3 rounded-xl border border-teal-100 bg-teal-50/70 px-3 py-2.5">
              <span className="flex h-7 min-w-7 shrink-0 items-center justify-center rounded-full bg-teal-600 px-2 text-xs font-bold text-white">
                iv
              </span>
              <span className="text-[15px] leading-7">
                Information collected should be relayed to all concerned including HQ Commercial Control, Enquiry
                Offices opened at stations through phone, fax, etc. without delay.
              </span>
            </li>
            <li className="rounded-xl border border-teal-100 bg-teal-50/70 px-3 py-2.5">
              <div className="flex gap-3">
                <span className="flex h-7 min-w-7 shrink-0 items-center justify-center rounded-full bg-teal-600 px-2 text-xs font-bold text-white">
                  v
                </span>
                <span className="text-[15px] leading-7">Commercial Control in Division will maintain:</span>
              </div>
              <div className="mt-2 pl-6">
                <Points
                  items={[
                    ['a', 'Telephone and FAX numbers of the accident site.'],
                    [
                      'b',
                      'Names and phone numbers of hospitals where injured are admitted and dead bodies shifted, and',
                    ],
                    [
                      'c',
                      'Telephone and FAX numbers of enquiry offices that would be set up at various stations including at other Zonal Railways.',
                    ],
                    ['d', 'Name of Commercial Officer(s) deployed in each hospital.'],
                  ]}
                  badge="bg-emerald-600"
                  tone="border-emerald-100 bg-white"
                />
              </div>
            </li>
            {(
              [
                [
                  'vi',
                  'Divisional control will advise headquarters commercial control, details of assistance required from Headquarter or the adjoining divisions.',
                ],
                ['vii', 'Maintain a log of events.'],
              ] as [string, string][]
            ).map(([mark, text]) => (
              <li
                key={mark}
                className="flex gap-3 rounded-xl border border-teal-100 bg-teal-50/70 px-3 py-2.5"
              >
                <span className="flex h-7 min-w-7 shrink-0 items-center justify-center rounded-full bg-teal-600 px-2 text-xs font-bold text-white">
                  {mark}
                </span>
                <span className="text-[15px] leading-7">{text}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-6 rounded-2xl border border-slate-200 bg-white px-5 py-5 shadow-sm sm:px-6">
          <h2 className="text-lg font-bold text-rose-700">Site of Accident</h2>
          <p className="mt-3 text-[15px] leading-7">
            Sr. DCM in his absence, DCM will attend site of accident and work as site in charge of the Commercial
            department.
          </p>
          <h3 className="mt-5 text-base font-bold text-rose-800">Objectives of incident Management Plan</h3>
          <ul className="mt-3 space-y-2">
            {(
              [
                [
                  'i',
                  'Division would set up a control office at the site with telephone, FAX and Public Announcement System (PAS) to be manned by Commercial, Security and Medical departments.',
                ],
                [
                  'ii',
                  'Announcement would be made for registering the names of injured passengers, and the list would be verified by Doctor to be relayed to the Control offices at the division and headquarters. Separately indicating the extent of injury viz. Trivial, simple & grievous.',
                ],
                [
                  'iii',
                  'Control office at the site will be manned by Assistant Commercial Officers on round the clock basis.',
                ],
                [
                  'iv',
                  'The site control office would maintain a log book. Flow of information both incoming and outgoing would be recorded along with the time and names of the officers / staff who were given information to keep track of chronology of events.',
                ],
                ['v', 'Commercial Officers/personnel at site will NOT interact with the press.'],
                ['vi', 'All necessary arrangements for refund as per rules should be made.'],
                [
                  'vii',
                  'A manual/guide be made available with train crew like; TTEs, AC Coach Attendants, AC Pantry Car Staff, which will inter-alia to include DOs and DONTs for them in case of accidents.',
                ],
              ] as [string, string][]
            ).map(([mark, text]) => (
              <li
                key={mark}
                className="flex gap-3 rounded-xl border border-rose-100 bg-rose-50/70 px-3 py-2.5"
              >
                <span className="flex h-7 min-w-7 shrink-0 items-center justify-center rounded-full bg-rose-600 px-2 text-xs font-bold text-white">
                  {mark}
                </span>
                <span className="text-[15px] leading-7">{text}</span>
              </li>
            ))}
            <li className="rounded-xl border border-rose-100 bg-rose-50/70 px-3 py-2.5">
              <div className="flex gap-3">
                <span className="flex h-7 min-w-7 shrink-0 items-center justify-center rounded-full bg-rose-600 px-2 text-xs font-bold text-white">
                  viii
                </span>
                <span className="text-[15px] leading-7">
                  Commercial Control will ensure that at stations where trains are
                </span>
              </div>
              <div className="mt-2 pl-6">
                <Dots
                  lines={['Delayed,', 'Diverted, or', 'Terminated.']}
                  tone="border-rose-100 bg-white"
                  dot="bg-rose-500"
                />
              </div>
              <p className="mt-3 pl-10 text-[15px] leading-7">
                Additional alphabetical list of passengers on board with their current status must be available and
                displayed at enquiry counters for quicker dissemination of information. It will be ensured by CCM/IT
                and Divisional Control and divisional Commercial Officers.
              </p>
            </li>
          </ul>
        </section>

        <section className="mt-6 rounded-2xl border border-slate-200 bg-white px-5 py-5 shadow-sm sm:px-6">
          <h2 className="text-lg font-bold text-amber-700">Rescue</h2>
          <p className="mt-3 text-[15px] leading-7">Sr. DCM will ensure the following functions.</p>
          <ul className="mt-4 space-y-2">
            {(
              [
                [
                  'i',
                  'Sufficient number of TTEs/TCs and licensed porters in uniform would be rushed to the site. The required personnel would be mobilized from the affected division and the neighboring divisions by the quickest available means. For this purpose TTEs from the divisional squad should be utilized. Requirement of staff could be continuously reviewed and augmented depending on the assessment of the officer in charge of site.',
                ],
                [
                  'j',
                  'Arrangements will be made for speedy dispersal of stranded passengers of the train(s) involved in the accident, as well as of trains regulated or terminated as a result of the accident in association with operating Department. In case of non availability of rail services, adequate arrangements should be made to disperse them by arranging road vehicles etc. This would be done by site in charge.',
                ],
                [
                  'k',
                  'Depending upon the need, accommodation in hotels/Dharamshalas would be hired for accommodating passengers and providing resting facilities to officials working at the site.',
                ],
                [
                  'l',
                  'Make arrangements to inform the next of kith & kin of the deceased/injured persons involved in accident. It will be done free of cost.',
                ],
                [
                  'm',
                  'TTEs of the affected train will not leave site of accident till ordered by the site in charge.',
                ],
                [
                  'n',
                  'Train Superintendent or Conductor or senior most Ticket Checking staff till a commercial officer from division reaches to the site of accident, will allot duties to each available ticket Checking/other Commercial staff/volunteers in a manner to ensure maximum help to passengers under the prevalent circumstances. This function will be taken over by a Commercial officer as soon as he reaches to the site of accident.',
                ],
              ] as [string, string][]
            ).map(([mark, text]) => (
              <li
                key={mark}
                className="flex gap-3 rounded-xl border border-amber-100 bg-amber-50/70 px-3 py-2.5"
              >
                <span className="flex h-7 min-w-7 shrink-0 items-center justify-center rounded-full bg-amber-600 px-2 text-xs font-bold text-white">
                  {mark}
                </span>
                <span className="text-[15px] leading-7">{text}</span>
              </li>
            ))}
            <li className="rounded-xl border border-amber-100 bg-amber-50/70 px-3 py-2.5">
              <div className="flex gap-3">
                <span className="flex h-7 min-w-7 shrink-0 items-center justify-center rounded-full bg-amber-600 px-2 text-xs font-bold text-white">
                  vii
                </span>
                <span className="text-[15px] leading-7">Duties of ticket checking staff on board will be:</span>
              </div>
              <div className="mt-2 pl-6">
                <Points
                  items={[
                    [
                      'a',
                      'Collect Railway staff, Doctors and volunteers on the train or near the accident site for obtaining assistance.',
                    ],
                    ['b', 'Provide assistance to Guard in making quick assessment of assistance required.'],
                    [
                      'c',
                      'To carry out the duties assigned to them by Guard/Senior official present at the site of the accident.',
                    ],
                    [
                      'd',
                      'Take action to save lives and render First Aid and organise relief operations with the available assistance.',
                    ],
                  ]}
                  badge="bg-orange-600"
                  tone="border-orange-100 bg-white"
                />
              </div>
            </li>
            <li className="rounded-xl border border-amber-100 bg-amber-50/70 px-3 py-2.5">
              <div className="flex gap-3">
                <span className="flex h-7 min-w-7 shrink-0 items-center justify-center rounded-full bg-amber-600 px-2 text-xs font-bold text-white">
                  viii
                </span>
                <span className="text-[15px] leading-7">
                  In case of involvement of Goods Train, following actions will be taken promptly:
                </span>
              </div>
              <div className="mt-2 pl-6">
                <Points
                  items={[
                    [
                      'a',
                      'Arrangements of adequate labour by mobilising resources available at other stations as well as from the market locally, for unloading of material from the wagons involved in accident.',
                    ],
                    [
                      'b',
                      'Adequate tarpaulins to cover the contents so that these are saved from rains etc.',
                    ],
                    [
                      'c',
                      'Arrangements of gunny bags etc. for retrieval of loose materials lying at the site of accident.',
                    ],
                    [
                      'd',
                      'Consignor/consignee would be informed regarding involvement of their consignments in accident besides intimating forwarding/destination station. The information will be conveyed through the Commercial Control of the division/HQ as the case may be. Also to make arrangements for delivery of the consignments at the site of accident if they desire.',
                    ],
                    [
                      'e',
                      'Arrangements of road transport for evacuation of the contents from the site of accident.',
                    ],
                    [
                      'f',
                      'To coordinate with the Operating branch for supply of adequate empty stock for transshipment /disposal of the contents.',
                    ],
                    [
                      'g',
                      'Till such time, the consignment involved in the accident is not removed/transported; the same shall be made over to RPF Incharge for security purposes.',
                    ],
                  ]}
                  badge="bg-orange-600"
                  tone="border-orange-100 bg-white"
                />
              </div>
            </li>
            <li className="flex gap-3 rounded-xl border border-amber-100 bg-amber-50/70 px-3 py-2.5">
              <span className="flex h-7 min-w-7 shrink-0 items-center justify-center rounded-full bg-amber-600 px-2 text-xs font-bold text-white">
                ix
              </span>
              <span className="text-[15px] leading-7">
                Staff using their personal mobile phones in connection with the accident will be eligible for a lump
                sum grant of Rs.200/- without any clerical work to be performed in accidents
              </span>
            </li>
            <li className="flex gap-3 rounded-xl border border-amber-100 bg-amber-50/70 px-3 py-2.5">
              <span className="flex h-7 min-w-7 shrink-0 items-center justify-center rounded-full bg-amber-600 px-2 text-xs font-bold text-white">
                x
              </span>
              <span className="text-[15px] leading-7">
                In case of bodies, which remain unclaimed/unidentified, the division shall get such bodies
                photographed by hiring a photographer. Each body will be given a number, which can be displayed, on
                the body of the dead for subsequent identification.
              </span>
            </li>
          </ul>
        </section>

        <section className="mt-6 rounded-2xl border border-slate-200 bg-white px-5 py-5 shadow-sm sm:px-6">
          <h2 className="text-lg font-bold text-emerald-700">Safety of Passengers/Passengers luggage</h2>
          <Dots
            lines={[
              'Separate tent for packages/bags and belongings of the injured and dead should be arranged and guarded with the help of RPF at site.',
              'A list of each item with distinguishing marks should be made.',
              'Luggage claimed should be handed over on the satisfactory proof of ownership.',
              'Unclaimed items will be safely transferred to one of the stations and for this purpose, if need be, road vehicles will be utilized/hired. Their personal belongings are useful in establishing identify of deceased/missing.',
            ]}
            tone="border-emerald-100 bg-emerald-50/70"
            dot="bg-emerald-600"
          />
        </section>

        <section className="mt-6 rounded-2xl border border-slate-200 bg-white px-5 py-5 shadow-sm sm:px-6">
          <h2 className="text-lg font-bold text-orange-700">Catering arrangements</h2>
          <Dots
            lines={[
              'It will be ensured by the site incharge.',
              'Sr. DCM will ensure that adequate eatables, water etc. is available at the site of accident in case of involvement of a passenger carrying train in an accident. This arrangement will be made for the passengers free of charge at the site of accident and at roadside station where train involved in the accident is stabled temporarily.',
              'Gas stoves, Gas cylinders, drinking water, provisions for preparation of meals, etc., should be rushed to site for left over stranded passengers and officials involved in rescue operations. This will be augmented later, if necessary. Sufficient cooks and catering staff from departmental catering or catering contractor would be ensured at the site for arranging tea, biscuits, packed meals like poories and vegetables to the stranded passengers, and staff engaged in rescue and restoration.',
              'Sr. DCMs would prepare advance section-wise nomination of catering agencies both departmental and private for rushing to site.',
              'To supplement railways catering arrangements, nearby Dhabas and hotels should be contacted and arrangements made for opening up stalls at the site.',
            ]}
            tone="border-orange-100 bg-orange-50/70"
            dot="bg-orange-600"
          />
        </section>

        <section className="mt-6 rounded-2xl border border-slate-200 bg-white px-5 py-5 shadow-sm sm:px-6">
          <h2 className="text-lg font-bold text-sky-700">Hospitals</h2>
          <Dots
            lines={[
              'One assistant officer each in the hospitals will be deputed to look after where injured passengers are admitted or dead passengers are kept. In case of non-availability of assistant officer, one CMI/ inspector/Sr. supervisor will be deputed by Sr. DCM. All dead bodies must be photographed after wiping their faces to establish identify.',
              'The nominated officer will work in close coordination with doctors and render required help.',
              'Officer incharge of the hospital will assist kith and kin of the passengers involved, in disposal of dead bodies, release injured passengers.',
              'Deputed official will obtain details like name, address, etc. of hospitalized/dead passengers. He will also obtain the details of injured, nature of injuries with the help of doctors and convey it to the divisional Commercial control.',
            ]}
            tone="border-sky-100 bg-sky-50/70"
            dot="bg-sky-600"
          />
        </section>

        <section className="mt-6 rounded-2xl border border-slate-200 bg-white px-5 py-5 shadow-sm sm:px-6">
          <h2 className="text-lg font-bold text-fuchsia-700">Payment of ex-gratia</h2>
          <Dots
            lines={[
              'Payment of ex-gratia at the site as well as in the hospitals will be arranged on the basis of the identification of injuries by the doctors.',
              'Sr.DCM/DCM will ensure availability of sufficient cash for payment of ex.gratia.',
              'CCO will also depute claims officials at the site/hospitals to assist the relatives of the injured/dead passengers regarding filing of claims for compensation.',
              'If some injured passengers/kith & kin of deceased involved in accident have not been paid ex-gratia at the site of accident or in the hospital, arrangements should be made to pay at their residence by deputing officials of the division or seeking help of the other divisions/railway. Such payment will be witnessed by the Pardhan or Sarpanch or any other responsible official of the area.',
            ]}
            tone="border-fuchsia-100 bg-fuchsia-50/70"
            dot="bg-fuchsia-600"
          />
        </section>

        <section className="mt-6 rounded-2xl border border-slate-200 bg-white px-5 py-5 shadow-sm sm:px-6">
          <h2 className="text-lg font-bold text-cyan-800">Enquiry offices at the important stations enroute</h2>
          <Dots
            lines={[
              'This function will be ensured by the incharge available in divisional control.',
              'Emergency offices would be opened at important stations as per the route of the train. On the basis of need, enquiry offices would be opened at other important stations also.',
              'All these enquiry offices should have DOT and Railway telephones with STD facility, Fax machine, photocopier and a PC with Internet connection. Identical telephone numbers will be preferred.',
              'These enquiry offices would be manned on round the clock basis by deputing additional staff. It will be supervised by a Commercial officer, where feasible/commercial inspector/CIT.',
              'These control offices should constantly keep in touch with the divisional Commercial Control.',
              'Emergency offices would display the list of dead and injured passengers at the notice board at stations.',
              'Officers attending these emergency offices would not interact with the press.',
              'Sr.DCMs will prepare their own contingency plan on similar lines.',
            ]}
            tone="border-cyan-100 bg-cyan-50/70"
            dot="bg-cyan-600"
          />
          <h3 className="mt-5 text-base font-bold text-cyan-900">Withdrawal of Money from station earnings:</h3>
          <p className="mt-2 text-[15px] leading-7">
            Money withdrawn from station earnings will also be used for relief operations like purchase of items
            immediately required, hiring of vehicles and other equipments directly.
          </p>
        </section>
      </div>
    </div>
  )
}
