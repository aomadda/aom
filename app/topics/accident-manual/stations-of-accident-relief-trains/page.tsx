import Link from 'next/link'

export const metadata = {
  title: 'Stations of Accident Relief Trains | AOM Adda',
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
type Group = { classLines?: string[]; items: string[] }
type Station = { mark: string; name: string; groups: Group[] }
type Division = { title: string; note?: string; stations: Station[] }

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
            {item.text ? <p className="text-[15px] leading-7">{item.text}</p> : null}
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

function diamonds(items: string[]): Item[] {
  return items.map((text) => ({ mark: '◆', text }))
}

const divisions: Division[] = [
  {
    title: 'SECUNDERABAD DIVISION',
    stations: [
      {
        mark: '1',
        name: 'Secunderabad',
        groups: [
          {
            items: [
              "Class: 'A' and 'B'",
              '140T Crane Special Match Truck',
              'Slings Wagon LUKAS Van',
              'Staff, Kitchen & Elec. Van. Officers & Staff Rest Van.',
              'Self Propelled Accident Relief Train (SPART) MFD Van',
              'Rest Van.',
            ],
          },
        ],
      },
      {
        mark: '2',
        name: 'Kazipet',
        groups: [
          {
            items: [
              "Class: 'A' and 'A'",
              '140 T Crane Match Truck Ballast Wagon',
              'Kitchen, Elect. Van Tool & Packing Van. Officers & Staff Rest Van',
              'Accident Relief Train (ART) MFD Van',
              'Engg. C&W tool Van Staff Rest Van Kitchen & Staff Van Engg. Wagon',
              'OHE Wagon.',
            ],
          },
        ],
      },
      {
        mark: '3',
        name: 'Bellampally',
        groups: [
          {
            items: [
              "Class: 'B'",
              'Accident Relief Train (ART) MFD Van',
              'Staff Rest Van',
              'Kitchen & Engg. Tool Van Engg. Wagon',
              'OHE Wagon',
            ],
          },
        ],
      },
    ],
  },
  {
    title: 'Vijayawada Division',
    stations: [
      {
        mark: '1',
        name: 'Vijayawada',
        groups: [
          {
            classLines: ['Class:', "'A'"],
            items: [
              '140 T Crane',
              'Match Truck',
              'Ballast Wagon',
              'Officers Rest Van',
              'Kitchen & Staff Van',
              'Tool & Packing Van',
              'Self Propelled Accident Relief Train (SPART)',
            ],
          },
          {
            classLines: ['Class:', "'B'"],
            items: ['LUKAS Van', 'Staff Van'],
          },
        ],
      },
      {
        mark: '2',
        name: 'Bitragunta',
        groups: [
          {
            classLines: ['Class:', "'B'"],
            items: [
              'Accident Relief Train (ART)',
              'LUKAS Van',
              'Kitchen & Staff Van',
              'Electrical, S&T, Engineering & OHE Tool Van',
              'Officers Rest Van',
              'Engineering Wagon',
              'OHE Wagon',
            ],
          },
        ],
      },
      {
        mark: '3',
        name: 'Rajamundry',
        groups: [
          {
            classLines: ['Class:', "'B'"],
            items: [
              'Accident Relief Train (ART)',
              'LUKAS Van',
              'Kitchen & Staff Van',
              'Electrical, S&T, Engineering & OHE Tool Van',
              'Engineering Wagon',
              'OHE Wagon',
            ],
          },
        ],
      },
    ],
  },
  {
    title: 'Guntakal Division',
    stations: [
      {
        mark: '1',
        name: 'Guntakal',
        groups: [
          {
            classLines: ['Class:', "'B'"],
            items: [
              'Accident Relief Train (ART) MFD Van',
              'Officers & Staff Van',
              'Kitchen, Electrical Engineering Tool Van',
            ],
          },
        ],
      },
      {
        mark: '2',
        name: 'Renigunta',
        groups: [
          {
            classLines: ['Class:', "'B'"],
            items: [
              'Accident Relief Train (ART) LUKAS Van',
              'Officers & Staff Van',
              'Kitchen, Electrical Engineering Tool Van',
              'Engineering Wagon',
            ],
          },
        ],
      },
      {
        mark: '3',
        name: 'Gooty',
        groups: [
          {
            classLines: ['Class:', "'A'"],
            items: [
              'Accident Relief Train (ART) 140 T Crane',
              'Match Truck',
              'Ballast Wagon',
              'Officers Rest Van',
              'Kitchen Cum Staff Van',
              'Electrical Van',
              'Packing Van',
              'Crew Rest & Emergency Store Van',
            ],
          },
        ],
      },
      {
        mark: '4',
        name: 'Dharmavaram',
        groups: [
          {
            classLines: ['Class:', "'B'"],
            items: [
              'Accident Relief Train (ART) LUKAS Van',
              'Officers & Staff Van',
              'Kitchen, Electrical Engineering Tool Van',
              'Engineering Wagon',
            ],
          },
        ],
      },
    ],
  },
  {
    title: 'Guntur Division',
    stations: [
      {
        mark: '1',
        name: 'Guntur',
        groups: [
          {
            classLines: ['Class:', "'B'"],
            items: ['Accident Relief Train (ART) LUKAS Van', 'Staff Van'],
          },
        ],
      },
    ],
  },
  {
    title: 'Hyderabad Division',
    stations: [
      {
        mark: '1',
        name: 'Nizamabad',
        groups: [
          {
            classLines: ['Class:', "'B'"],
            items: [
              'Accident Relief Train (ART) LUKAS Van & Electrical Van',
              'Staff Van',
              'Engineering Tool Van',
            ],
          },
        ],
      },
    ],
  },
  {
    title: 'Nanded Division (BG)',
    stations: [
      {
        mark: '1',
        name: 'Purna',
        groups: [
          {
            classLines: ['Class:', "'A'"],
            items: [
              'Accident Relief Train (ART) 140 T Crane',
              'Match Truck',
              'Water Tank for Crane',
              'MFD Van',
              'Staff Rest Van',
              'Kitchen & Staff Van',
              'Electrical & Engineering Tool Van',
              'Crane Crew Van',
            ],
          },
        ],
      },
    ],
  },
  {
    title: 'Nanded Division (MG)',
    note: 'Metre Gauge',
    stations: [
      {
        mark: '1',
        name: 'Akola',
        groups: [
          {
            classLines: ['Class:', "'A'"],
            items: [
              'Accident Relief Train (ART) 35 T Steam Crane',
              'Match Truck',
              'Water Tank for Crane',
              'Equipment Van',
              'Staff Rest Van',
              'Engineering Tool Van',
              'Coal & Packing Van',
              'Rails Wagon',
            ],
          },
        ],
      },
    ],
  },
]

const headingColors = [
  'text-rose-700',
  'text-sky-700',
  'text-emerald-700',
  'text-amber-700',
  'text-violet-700',
  'text-cyan-800',
  'text-indigo-700',
]

const keyPoints: Item[] = [
  {
    mark: '✦',
    text: 'The key of the mechanical equipment van, power and tool van, and staff car shall be kept in the TXR Office or loco shed.',
  },
  {
    mark: '✦',
    text: 'The key of the Engineering Equipment van should be kept in the SE/P.Way’s office for use when Accident Relief Trains are ordered.',
  },
  {
    mark: '✦',
    text: 'Duplicate keys of all Accident Relief Train vehicles shall be kept in a separate, sealed, glass-fronted box at a prominent place in the Station Master’s office for emergency use.',
  },
  {
    mark: '✦',
    text: 'If the original keys from C&W/S&T/Engineering/Electrical offices cannot be obtained promptly, the seal or glass of the box in the Station Master’s office may be broken to access the duplicate keys.',
  },
  {
    mark: '✦',
    text: 'After use, the duplicate keys must be returned to the box immediately. The Station Master must ensure the glass is replaced and the box is resealed without delay.',
  },
  {
    mark: '②',
    text: 'Record Keeping:Whenever the duplicate keys of the Accident Relief Train are taken out or put back in the Station Master’s office, the Station Master must record the date, time, and reason in the station diary.',
  },
]

const startSteps: Item[] = [
  {
    mark: '①',
    text: 'Availability:The Accident Relief Train (ART) and Crane Special must always be kept ready on a dedicated stabling siding, preferably with double exit, exclusively for this purpose.',
  },
  {
    mark: '②',
    text: 'Authority to Order:The DRM, DME, DOM, DSO, Assistant Officers of Transportation (Traffic), Mechanical and Engineering Departments, and the Control Office may order the Accident Relief Train whenever required.',
  },
  {
    mark: '③',
    text: 'Reporting for Duty:When the Accident Relief Train is ordered, the Chief Crew Controller, Station Master, SSE (C&W), SSE/Telecom, SSE/P.Way, and Medical officials (as per siren code) must report for duty immediately upon hearing the hooter/siren and take prompt action to dispatch the ART.',
  },
  { mark: '④', text: 'Target Time for Starting ART:' },
]

const targetTimes: Item[] = [
  { mark: '⏰', text: 'Daylight hours (06:00 to 20:00): 30 minutes' },
  { mark: '🌙', text: 'Night hours (20:00 to 06:00): 45 minutes' },
]

const afterTarget: Item[] = [
  {
    mark: '⑤',
    text: 'No Delay in Dispatch:There must be no delay in dispatching the Accident Relief Train. The Chief Crew Controller must ensure the first available engine and crew are provided for the ART.',
  },
  {
    mark: '⑥',
    text: 'Weekly Testing:The points of the line where the ART/140T crane is stabled must be tested weekly, and results recorded in the station diary. Any malfunction must be rectified by the maintenance staff. The Station Superintendent is responsible for ensuring regular testing.',
  },
]

const inspectionPoints: Item[] = [
  { mark: '◆', text: 'Officials Involved: SSE/P.Way, SSE/C&W, Station Manager, SSE/S&T, and SSE/Electrical.' },
  {
    mark: '◆',
    text: 'Mechanical Inspection: SSE/C&W will examine the Mechanical Equipment Van, Power and Tool Van, Staff Car, and the overall mechanical condition of the rolling stock and crane. They must ensure regular oiling, re-packing, and that no vehicles are overdue for POH.',
  },
  { mark: '◆', text: 'Engineering Equipment: SSE/P.Way will inspect the engineering equipment van.' },
  {
    mark: '◆',
    text: 'Communication Equipment: SSE/S&T will thoroughly test all communication equipment (portable field telephone, public address system, megaphone, etc.) to ensure they are in good working order and ready for emergencies.',
  },
  { mark: '◆', text: 'Electrical Equipment: SSE/Electrical will examine and test electric generators and other electrical equipment.' },
  {
    mark: '◆',
    text: 'Inspection Records: All inspections by supervisory officials must be recorded in a dedicated register. Detailed reports should be submitted to their Departmental Officers and Sr.DSO/DSO. Officers’ inspection registers will remain separate. Copies of inspection reports must be sent to the concerned Departmental Officers and Sr.DSO/DSO, who are responsible for ensuring compliance with any noted irregularities.',
  },
  {
    mark: '◆',
    text: 'Housekeeping & Organization: Proper housekeeping, systematic stacking of equipment and tools, and clear name badges for their locations must be ensured by the respective departments in all ART vans.',
  },
]

const plantSteps: Item[] = [
  {
    mark: '🛠️',
    text: 'Maintenance & Inspection:The vehicles containing generator sets (Power & Tool Van and Auxiliary Van) must be maintained like other coaching stock in regular use. They should be inspected monthly by the Electrical Official in charge and the Train Examiner. The Electrical Official must inspect the generator sets and all other electrical equipment to ensure everything is in good working order for emergencies. Details of inspections and maintenance must be recorded in the inspection book kept in the van.',
  },
  {
    mark: '📒',
    text: 'Quarterly Supervision:The Divisional or Assistant Electrical Engineer must inspect the equipment once every quarter, accompanied by the electrical supervisor. Inspection notes should be recorded in the inspection book of the Power & Tool Vans and Auxiliary Vans at all depots. The engineer must ensure the equipment is in satisfactory condition and that staff designated for emergency operation are fully competent and familiar with their duties.',
  },
  {
    mark: '👷‍♂️',
    text: 'Staffing for Generator Operation:',
    points: [
      {
        mark: '✦',
        text: 'Power & Tool Van: Two sets of staff, each consisting of one Fitter-cum-Driver and two Khalasis, for handling portable generator sets. Additionally, one Fitter-cum-Driver is required to operate the stationary generating sets.',
      },
      {
        mark: '✦',
        text: 'Auxiliary Van: Two sets of staff, each consisting of one Fitter-cum-Driver and two Khalasis, for handling portable generator sets.',
      },
      {
        mark: '✦',
        text: 'Staff should be selected from the existing train lighting staff and provided with suitable training. A second set of trained staff should also be available for emergencies when the primary staff are absent or on leave. Earmarked staff should be allotted railway quarters near the station premises on top priority. On learning of an accident, these staff must report to the Station Master and proceed with the Accident Relief Train or Medical Relief Train.',
      },
    ],
  },
]

const specialTimes = [
  ['Vijayawada', '01:00', '01:00'],
  ['Bitragunta', '01:00', '01:00'],
  ['Guntakal (towards Hubli)', '01:00', '01:15'],
]

export default function StationsOfAccidentReliefTrainsPage() {
  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10 text-slate-800 sm:px-6">
      <div className="mx-auto max-w-4xl">
        <Link href="/topics/accident-manual" className="text-sm font-semibold text-sky-700 hover:text-sky-800">
          Accident Manual
        </Link>

        <header className="mt-4 rounded-2xl bg-linear-to-r from-indigo-600 via-sky-600 to-cyan-500 px-6 py-7 shadow-md sm:px-8">
          <h1 className="text-2xl font-bold leading-snug text-white sm:text-3xl">Stations of Accident Relief Trains</h1>
          <p className="mt-2 text-[15px] leading-7 text-white/95">
            Location, Classification and composition of Accident Relief Trains
          </p>
        </header>

        {divisions.map((division, divisionIndex) => (
          <section key={division.title} className="mt-6">
            <h2 className={`text-xl font-bold ${headingColors[divisionIndex]}`}>{division.title}</h2>
            {division.note ? <p className="mt-1 text-[15px] font-semibold leading-7 text-slate-700">{division.note}</p> : null}
            <div className="mt-3 space-y-4">
              {division.stations.map((station) => (
                <article key={`${division.title}-${station.name}`} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                  <div className="flex items-center gap-3">
                    <Badge mark={station.mark} color={colors[divisionIndex]} />
                    <h3 className="text-lg font-bold text-slate-900">{station.name}</h3>
                  </div>
                  {station.groups.map((group) => (
                    <div key={`${station.name}-${group.classLines?.[1] ?? group.items[0]}`} className="mt-3">
                      {group.classLines ? (
                        <div className="flex flex-wrap items-center gap-2">
                          {group.classLines.map((line) =>
                            line.startsWith("'") ? (
                              <span
                                key={line}
                                className={`inline-flex rounded-full px-3 py-1 text-sm font-bold text-white ${colors[divisionIndex]}`}
                              >
                                {line}
                              </span>
                            ) : (
                              <span key={line} className="text-sm font-semibold text-slate-600">
                                {line}
                              </span>
                            ),
                          )}
                        </div>
                      ) : null}
                      <Items items={diamonds(group.items)} color={colors[divisionIndex]} />
                    </div>
                  ))}
                </article>
              ))}
            </div>
          </section>
        ))}

        <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <div className="flex items-start gap-3">
            <Badge mark="603.1" color={colors[0]} />
            <div className="min-w-0">
              <p className="text-[15px] font-semibold leading-7 text-slate-900">Keys of Accident Relief Train</p>
              <p className="mt-3 text-[15px] font-semibold leading-7 text-sky-800">Storage of Keys:</p>
              <Items items={keyPoints} color={colors[1]} />
            </div>
          </div>
        </section>

        <section className="mt-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <div className="flex items-start gap-3">
            <Badge mark="603.2" color={colors[2]} />
            <div className="min-w-0">
              <p className="text-[15px] font-semibold leading-7 text-slate-900">Starting of Accident Relief Train</p>
              <Items items={startSteps} color={colors[3]} />
              <Items items={targetTimes} color={colors[4]} />
              <p className="mt-4 text-[15px] font-semibold leading-7 text-slate-900">
                Special Target Times for Certain Stations:
              </p>
              <div className="mt-3 overflow-x-auto rounded-xl border border-slate-200">
                <table className="w-full min-w-105 border-collapse text-left">
                  <thead>
                    <tr className="bg-linear-to-r from-indigo-600 to-sky-600 text-white">
                      <th className="px-4 py-3 text-sm font-semibold">Station</th>
                      <th className="px-4 py-3 text-sm font-semibold">Day</th>
                      <th className="px-4 py-3 text-sm font-semibold">Night</th>
                    </tr>
                  </thead>
                  <tbody>
                    {specialTimes.map((row, index) => (
                      <tr key={row[0]} className={index % 2 === 0 ? 'bg-white' : 'bg-sky-50'}>
                        {row.map((cell, cellIndex) => (
                          <td key={`${row[0]}-${cellIndex}`} className="px-4 py-3 text-[15px] leading-7">
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="mt-4 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-[15px] leading-7 text-amber-950">
                Note: For Guntakal station (except towards Hubli), the standard target times of 30 minutes (day) and 45
                minutes (night) apply.
              </p>
              <Items items={afterTarget} color={colors[5]} />
              <p className="mt-4 text-[15px] leading-7">
                The Chief Controller and Section Controller must also ensure that engine, crew, and guard are provided
                for dispatching the Accident Relief Train within the target time.
              </p>
            </div>
          </div>
        </section>

        <section className="mt-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <div className="flex items-start gap-3">
            <Badge mark="🔍" color={colors[6]} />
            <div className="min-w-0">
              <div className="flex items-start gap-3">
                <Badge mark="603.3" color={colors[6]} />
                <p className="text-[15px] font-semibold leading-7 text-slate-900">Inspection of Accident Relief Train</p>
              </div>
              <p className="mt-3 text-[15px] leading-7">
                The Accident Relief Train (ART) must be jointly inspected every month by the following officials:
              </p>
              <Items items={inspectionPoints} color={colors[6]} />
            </div>
          </div>
        </section>

        <section className="mt-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <div className="flex items-start gap-3">
            <Badge mark="603.4" color={colors[7]} />
            <div className="min-w-0">
              <p className="text-[15px] font-semibold leading-7 text-slate-900">Generating Plant</p>
              <p className="mt-2 text-[15px] leading-7">
                Both portable and stationary oil engine-driven generator sets are provided in the Power & Tool Van and
                Auxiliary Van. The Power & Tool Van is attached to the Accident Relief Train, while the Auxiliary Van
                is attached to the Medical Relief Van.
              </p>
              <Items items={plantSteps} color={colors[8]} />
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}
