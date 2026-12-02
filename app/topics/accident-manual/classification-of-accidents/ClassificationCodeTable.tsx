const romans = ['i', 'ii', 'iii']

type ClassRow = { code: string; text: string; points?: string[] }

type ClassGroup = {
  letter: string
  title: string
  color: string
  rows: ClassRow[]
  note?: string
  noteMark?: string
  notes?: { label: string; text: string }[]
}

const groups: ClassGroup[] = [
  {
    letter: 'A',
    title: "Class 'A' -- Collisions",
    color: 'bg-rose-600',
    rows: [
      {
        code: 'A1',
        text: 'Collision involving a train carrying passengers, resulting in',
        points: [
          'loss of human life and/or grievous hurt, and/or',
          'damage to Railway property with value exceeding 2 crore, and/or',
          'interruption of running on any important through line for at least 24 hours.',
        ],
      },
      {
        code: 'A2',
        text: 'Collision involving a train not carrying passengers, resulting in',
        points: [
          'loss of human life and/or grievous hurt, and/or',
          'damage to Railway property with value exceeding 2 crore, and/or',
          'interruption of running on any important through line for at least 24 hours.',
        ],
      },
      { code: 'A3', text: 'Collision involving a train carrying passengers, but not falling under A.1 above.' },
      { code: 'A4', text: 'Collision involving a train not carrying passengers, but not falling under A.2 above.' },
      {
        code: 'A5',
        text: 'Other collisions i.e., collisions occurring in shunting, marshalling yards, loco yards and sidings etc., but not involving a train.',
      },
    ],
  },
  {
    letter: 'B',
    title: "Class 'B' -- Fire in trains",
    color: 'bg-orange-600',
    rows: [
      {
        code: 'B1',
        text: 'Fire in a train carrying passengers, resulting in',
        points: [
          'loss of human life and/or grievous hurt, and/or',
          'loss to Railway property with value exceeding 2 crore, and/or',
          'interruption of running on any important through line for at least 24 hours.',
        ],
      },
      {
        code: 'B2',
        text: 'Fire in a train not carrying passengers, resulting in',
        points: [
          'loss of human life and/or grievous hurt, and/or',
          'damage to Railway property with value exceeding 2 crore, and/or',
          'interruption of running on any important through line for at least 24 hours.',
        ],
      },
      {
        code: 'B3',
        text: 'Fire in a train carrying passengers not falling under B1 above but resulting in',
        points: [
          'damage to Railway property is 50,000 or above and upto 2 crore, and/or',
          'interruption to traffic is more than the "threshold Value," and/or',
          'detaching of coaching stock from the train.',
        ],
      },
      {
        code: 'B4',
        text: 'Fire in a train not carrying passengers and not falling under B.2 above, but resulting in',
        points: [
          'damaged to Railway property is 50,000 or above and upto 2 crore, and/or',
          'interruption to traffic is more than the threshold value, and/or',
          'detaching of goods stock from the train.',
        ],
      },
      { code: 'B5', text: 'Fire in a train carrying passengers but not falling under B.1 or B.3 above.' },
      { code: 'B6', text: 'Fire in a train not carrying passengers but not falling under B.2 or B.4 above.' },
      {
        code: 'B7',
        text: 'Fire occurring in shunting, marshalling yards, loco yards and sidings etc., involving rolling stock but not involving a train.',
      },
    ],
    noteMark: 'I',
    note: 'in case of an inquiry by a committee into a fire accident in Railway premises or in a train leading to damage to railway property and/or booked consignments, a representative of the Railway Protection Force should also be included as a member of the committee.',
  },
  {
    letter: 'C',
    title: "Class 'C' \u2013 Train running into road traffic, and/or road traffic running into trains at level crossings.",
    color: 'bg-emerald-600',
    rows: [
      {
        code: 'C1',
        text: 'Trains carrying passengers running into road traffic and/or road traffic running into such trains at manned level crossings resulting in',
        points: [
          'loss of human life and/or grievous hurt, and/or',
          'damage to railway property, which is more than the threshold value, and/or',
          'interruption to traffic which is more than the threshold value.',
        ],
      },
      {
        code: 'C2',
        text: 'Trains not carrying passengers running into road traffic and/or road traffic running into such trains at manned level crossings resulting in',
        points: [
          'loss of human life and/or grievous hurt, and/or',
          'damage to railway property which is more than the threshold value and/or',
          'interruption to traffic which is more than the threshold value.',
        ],
      },
      {
        code: 'C3',
        text: 'Trains carrying passengers running into road traffic and/or road traffic running into such trains at unmanned level crossings resulting in',
        points: [
          'loss of human life and/or grievous hurt, and/or',
          'damage to railway property which is more than the threshold value and/or',
          'interruption to traffic is more than the threshold value.',
        ],
      },
      {
        code: 'C4',
        text: 'Trains not carrying passengers running into road traffic and/or road traffic running into such trains at unmanned level crossings resulting in',
        points: [
          'loss of human life and/or grievous hurt and/or',
          'damage to railway property and/or',
          'interruption to traffic is more than the threshold value.',
        ],
      },
      {
        code: 'C5',
        text: 'Trains carrying passengers running into road traffic and/or road traffic running into such trains at manned level crossings but not falling under C.1.',
      },
      {
        code: 'C6',
        text: 'Trains not carrying passengers running into road traffic and/or road traffic running into such trains at manned level crossings but not falling under C.2.',
      },
      {
        code: 'C7',
        text: 'Trains carrying passengers running into road traffic and/or road traffic running into such trains at unmanned level crossings but not falling under C.3',
      },
      {
        code: 'C8',
        text: 'Trains not carrying passengers running into road traffic and/or road traffic running into such trains at unmanned level crossings but not falling under C.4.',
      },
      {
        code: 'C9',
        text: 'Shunting engine, with or without vehicles, or loose vehicles running into road traffic and/or road traffic running into shunting engine with or without vehicles or loose vehicles, at level crossings.',
      },
    ],
    note: 'If a road vehicle is not capable of being physically cleared off the track promptly by a single person operating it, it should be termed as road traffic for the purposes of classifying such an accident as a train accident irrespective of its mode of traction.',
  },
  {
    letter: 'D',
    title: "Class 'D' \u2013 Derailments",
    color: 'bg-violet-600',
    rows: [
      {
        code: 'D1',
        text: 'Derailment of a train carrying passengers and resulting in',
        points: [
          'loss of human life and/or grievous hurt and/or',
          'damage to railway property with value exceeding 2 crore, and/or',
          'interruption of running on any important through line for at least 24 hours.',
        ],
      },
      {
        code: 'D2',
        text: 'Derailment of a train not carrying passengers and resulting in',
        points: [
          'loss of human life and/or grievous hurt, and/or',
          'damage to railway property with value exceeding 2 crore, and/or',
          'interruption of running on any important through line for at least 24 hours.',
        ],
      },
      { code: 'D3', text: 'Derailment of a train carrying passengers, but not falling under D.1 above.' },
      {
        code: 'D4',
        text: 'Derailment of a train not carrying passengers and not falling under D.2 above, but loss to railway property and/or interruption to traffic which is more than the threshold value.',
      },
      { code: 'D5', text: 'Derailment of a train not carrying passengers and not falling either under D.2 or D.4 above.' },
      {
        code: 'D6',
        text: 'Other derailments, i.e., derailments occurring in shunting, marshalling yards, loco yards and sidings etc., but not involving a train.',
      },
    ],
  },
  {
    letter: 'E',
    title: "Class 'E' - Other train accidents",
    color: 'bg-indigo-600',
    rows: [
      {
        code: 'E1',
        text: "Train running over or against any obstruction including fixed structure, but other than those included under class 'C', resulting in",
        points: [
          'loss of human life and/or grievous hurt, and/or',
          'damage to railway property which is more than threshold value and/or',
          'interruption to traffic which is more than the threshold value.',
        ],
      },
      {
        code: 'E2',
        text: "Trains running over or against any obstruction including fixed structure but not covered under class 'C' or 'E.1'",
      },
    ],
  },
  {
    letter: 'F',
    title: "Class 'F'- Averted collisions",
    color: 'bg-teal-600',
    rows: [
      { code: 'F1', text: 'Averted collision between trains, at least one of which is carrying passengers.' },
      { code: 'F2', text: 'Averted collision between a train carrying passengers and an obstruction.' },
      { code: 'F3', text: 'Averted collision between trains not carrying passengers.' },
      { code: 'F4', text: 'Averted collision between a train not carrying passengers and an obstruction.' },
    ],
  },
  {
    letter: 'G',
    title: "Class 'G' \u2013 Breach of block rules",
    color: 'bg-amber-600',
    rows: [
      {
        code: 'G1',
        text: "Trains carrying passengers entering a block section without any authority to proceed or without a proper 'Authority to proceed'",
      },
      {
        code: 'G2',
        text: "Trains not carrying passengers entering a block section without any authority to proceed or without a proper 'Authority to proceed'",
      },
      { code: 'G3', text: 'Train received on a blocked line, but not constituting an averted collision.' },
      { code: 'G4', text: 'Train received on/or entering a wrong line at a station or catch siding or slip siding or sand hump etc.' },
    ],
  },
  {
    letter: 'H',
    title: "Class 'H' \u2013 Train passing signal at danger",
    color: 'bg-rose-700',
    rows: [
      { code: 'H1', text: 'Train carrying passengers running past a stop signal at danger without proper authority.' },
      { code: 'H2', text: 'Train not carrying passengers running past a stop signal at danger without proper authority.' },
    ],
  },
  {
    letter: 'J',
    title: "Class 'J' \u2013 Failure of engine and rolling stock",
    color: 'bg-sky-600',
    rows: [
      { code: 'J1', text: 'Failure of engine hauling a train carrying passengers.' },
      { code: 'J2', text: 'Failure of engine hauling a train not carrying passengers, or failure of light engine.' },
      { code: 'J3', text: 'Parting of train carrying passengers.' },
      { code: 'J4', text: 'Parting of a train not carrying passengers.' },
      {
        code: 'J5',
        text: 'Failure of rolling stock, such as failure of tyres, wheels, axles, or braking apparatus etc., on a train carrying passengers and leading to detachment of rolling stock from the train.',
      },
      {
        code: 'J6',
        text: 'Failure of rolling stock, such as failure of tyres, wheels, axles, or braking apparatus etc., on a train not carrying passenger leading to detachment of rolling stock/stocks from the train.',
      },
      {
        code: 'J7',
        text: 'Failure of rolling stock, such as failure of tyres, wheels, axles, or braking apparatus etc., on a train carrying passengers and not leading to detachment of rolling stock from the train.',
      },
      {
        code: 'J8',
        text: 'Failure of rolling stock, such as failure of tyres, wheels, axles, or braking apparatus etc., on a train not carrying passengers, and not leading to detachment of rolling stock from the train.',
      },
      { code: 'J9', text: 'A train or a portion of a train running away or out of control.' },
      { code: 'J10', text: 'Poor brake power in a train but not covered in class J.9.' },
    ],
  },
  {
    letter: 'K',
    title: "Class 'K' \u2013 Failure of Permanent Way",
    color: 'bg-lime-700',
    rows: [
      { code: 'K1', text: 'Buckling of track.' },
      { code: 'K2', text: 'Weld failure.' },
      { code: 'K3', text: 'Rail fracture.' },
      {
        code: 'K4',
        text: 'An unusually slack or rough running or heavy lurch experienced by Loco Pilots of running trains while passing over any length of permanent way leading to interruption in train running.',
      },
      { code: 'K5', text: 'Failure of railway tunnel, bridge, viaduct/formation/cutting, culvert, etc.' },
      {
        code: 'K6',
        text: 'Damage to track of such a nature other than those covered under class K.1 to K.5 so as to render it temporarily unsafe for passage of trains or likely to cause delay to traffic for a period above threshold value.',
      },
      {
        code: 'K7',
        text: 'Damage to track of such a nature as to render it temporarily unsafe for the passage of trains or likely to cause delays to traffic not covered under class K.1 to K.6.',
      },
    ],
    note: 'In the above classification, those cases detected during regular maintenance and not affecting train movement will not be counted.',
  },
  {
    letter: 'L',
    title: "Class 'L' \u2013 Failure of Electrical equipment",
    color: 'bg-fuchsia-600',
    rows: [
      { code: 'L1', text: 'Snapping of or any damage to OHE, requiring switching off of OHE for more than three minutes.' },
      { code: 'L2', text: 'No OHE for more than three minutes.' },
      { code: 'L3', text: 'Pantograph entanglement not covered under J.1 and J.2' },
      { code: 'L4', text: 'Defect in AC or other electrical equipment leading to detachment of rolling stock from a train.' },
    ],
  },
  {
    letter: 'M',
    title: "Class 'M' - Failure of Signalling and Telecommunication Equipment.",
    color: 'bg-cyan-700',
    rows: [
      { code: 'M1', text: 'Failure of part or complete panel/RRI.' },
      { code: 'M2', text: 'Failure of interlocking, track circuit or axle counter.' },
      { code: 'M3', text: 'Failure of block instruments.' },
      { code: 'M4', text: 'Failure of point machine and related equipment.' },
      { code: 'M5', text: 'Failure of signal, point.' },
      { code: 'M6', text: 'Failure of control/station communication for more than fifteen minutes.' },
      {
        code: 'M7',
        text: 'Failure of station to station communication or station to level crossing gate communication for more than 15 minutes.',
      },
    ],
    note: 'Signaling and telecommunication failures which were not informed to S&T department will not be taken into account for failure.',
  },
  {
    letter: 'N',
    title: "Class 'N' - Train Wrecking or attempted train wrecking or Sabotage to a train",
    color: 'bg-red-700',
    rows: [
      {
        code: 'N1',
        text: 'Train wrecking or attempted wrecking or Bomb Blast or Explosion or Hijacking or sabotage to a train carrying passengers with or without loss of human life and / or grievous hurt and / or damage to Railway property.',
      },
      {
        code: 'N2',
        text: 'Train wrecking or attempted wrecking or Bomb Blast or Explosion or Hijacking or sabotage to a train not carrying passengers with or without loss of human life and / or grievous hurt and / or damage to Railway property.',
      },
      {
        code: 'N3',
        text: 'Train wrecking or attempted wrecking or Bomb Blast or Explosion or sabotage to signaling and track or forceful confinement of train running staff on duty and / or passengers but not involving a train.',
      },
    ],
  },
  {
    letter: 'P',
    title: "Class 'P' \u2013 Casualties",
    color: 'bg-orange-700',
    rows: [
      { code: 'P1', text: 'Person or persons falling out of a running train resulting in loss of human life or grievous hurt.' },
      { code: 'P2', text: 'Person or persons run over or knocked down by a train resulting in loss of human life or grievous hurt.' },
      {
        code: 'P3',
        text: 'Person or persons falling out of a running train or knocked down by a train or engine or railway vehicle but not resulting in loss of human life or grievous hurt.',
      },
    ],
  },
  {
    letter: 'Q',
    title: "Class 'Q' \u2013 Other incidents",
    color: 'bg-amber-700',
    rows: [
      {
        code: 'Q1',
        text: 'Accidental or natural death or grievous hurt to any person, whether passenger/ railway employee/ trespasser (or any other person), within railway premises (excluding railway quarters).',
      },
      { code: 'Q2', text: 'Murder or suicide in a train or within railway premises.' },
      { code: 'Q3', text: 'Robbery, attempted robbery, theft or attempted theft in railway premises, including trains.' },
      { code: 'Q4', text: 'Fire or explosion within railway premises but not involving trains.' },
      { code: 'Q5', text: 'Fire or explosion resulting in damage to railway bridge and viaduct etc.' },
      { code: 'Q6', text: 'Blockade to train services due to agitation.' },
    ],
  },
  {
    letter: 'R',
    title: "Class 'R' \u2013 Miscellaneous",
    color: 'bg-slate-700',
    rows: [
      { code: 'R1', text: 'Vehicle or vehicles running away.' },
      { code: 'R2', text: 'Train running over cattle.' },
      {
        code: 'R3',
        text: 'Floods, breaches and landslides etc., resulting in interruption of traffic in an important through line for more than the threshold value.',
      },
      { code: 'R4', text: 'Other cases of floods, breaches, landslides etc., resulting in interruption to traffic.' },
      { code: 'R5', text: 'Any accident not included in foregoing classifications.' },
    ],
    notes: [
      { label: 'Note: 1.', text: "The term 'cattle' does not include sheep, goats, pigs, dogs, donkeys, rams, ewe and lambs." },
      {
        label: 'Note: 2.',
        text: 'A train includes a trolley, lorry, motor trolley, when worked under the rules for working of trains.',
      },
    ],
  },
]

function Badge({ mark, color }: { mark: string; color: string }) {
  return (
    <span
      className={`inline-flex h-7 min-w-7 shrink-0 items-center justify-center rounded-full px-2 text-xs font-bold text-white ${color}`}
    >
      {mark}
    </span>
  )
}

export default function ClassificationCodeTable() {
  return (
    <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
      <p className="text-[15px] leading-7">
        For Statistical purpose, accidents have been classified under categories &apos;A&apos; to &apos;R&apos;, excluding
        &apos;I&apos; and &apos;O&apos; with sub divisions in each category.
      </p>
      <p className="mt-3 text-[15px] font-semibold leading-7 text-sky-800">Class and description of accidents:</p>

      <div className="mt-5 space-y-6">
        {groups.map((group) => (
          <div key={group.letter} className="overflow-x-auto rounded-xl border border-slate-200">
            <table className="w-full min-w-[640px] border-collapse text-left text-[15px] leading-7">
              <thead>
                <tr className="bg-slate-800 text-white">
                  <th colSpan={2} className="border border-slate-700 px-3 py-3">
                    <span className="flex items-center gap-3">
                      <Badge mark={group.letter} color={group.color} />
                      <span className="font-semibold">{group.title}</span>
                    </span>
                  </th>
                </tr>
              </thead>
              <tbody>
                {group.rows.map((row, index) => (
                  <tr key={row.code} className={`align-top ${index % 2 === 0 ? 'bg-white' : 'bg-slate-50'}`}>
                    <td className="w-20 border border-slate-200 px-3 py-3">
                      <Badge mark={row.code} color={group.color} />
                    </td>
                    <td className="border border-slate-200 px-3 py-3">
                      <p>{row.text}</p>
                      {row.points ? (
                        <ol className="mt-2 space-y-2">
                          {row.points.map((point, pointIndex) => (
                            <li key={point} className="flex items-start gap-2">
                              <Badge mark={romans[pointIndex]} color={group.color} />
                              <span>{point}</span>
                            </li>
                          ))}
                        </ol>
                      ) : null}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {group.note ? (
              <div className="border-t border-amber-200 bg-amber-50 px-4 py-3">
                <p className="flex items-start gap-2 text-[15px] leading-7">
                  <span className="font-semibold text-amber-900">Note:</span>
                  {group.noteMark ? <Badge mark={group.noteMark} color="bg-amber-600" /> : null}
                  <span>{group.note}</span>
                </p>
              </div>
            ) : null}
            {group.notes ? (
              <div className="space-y-2 border-t border-amber-200 bg-amber-50 px-4 py-3">
                {group.notes.map((item) => (
                  <p key={item.label} className="text-[15px] leading-7">
                    <span className="font-semibold text-amber-900">{item.label}</span> {item.text}
                  </p>
                ))}
              </div>
            ) : null}
          </div>
        ))}
      </div>
    </section>
  )
}
