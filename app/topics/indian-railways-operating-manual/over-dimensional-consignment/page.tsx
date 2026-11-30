import Link from 'next/link'

export const metadata = {
  title: 'Over Dimensional Consignment | AOM Adda',
}

const heading = 'Over Dimensional Consignment'

const notes: [string, string][] = [
  ['i', 'Above mentioned dimensions includes lashing and packing.'],
  [
    'ii',
    'When a dummy truck is used, the maximum weight that may be loaded, in any wagon or truck is distinctly marked on each vehicle and must not be exceeded.',
  ],
]

const leanLetters: [string, string][] = [
  ['H', 'height in feet to the point being considered.'],
  ['C', 'Super elevation'],
  ['G', 'gauge.'],
]

const overhangLetters: [string, string][] = [
  ['B', 'distance between bogie centre'],
  ['R', 'Radius of curve.'],
]

const loadingChecks = [
  'Load is well secured;',
  'Load is within the C.C. of the wagon;',
  'Weight on any pair of wheels does not exceed;',
  'Axle load restriction, if any;',
  'Under gear of the wagon.',
]

const electrifiedPoints: [string, string][] = [
  [
    'a',
    'In addition to the precautions laid down above, the following special precautions must be observed for transport of over- dimensional loads on the electrified section:',
  ],
  [
    'b',
    "In all cases, where oversize consignment is moving, it should be remembered by all staff accompanying the ODC, that the overhead electrical equipment is always 'LIVE', except when a particular power block has been obtained from the Traction Power Controller. Even when a power block has been obtained, it should be remembered that all the lines, other than those for which the power block has been granted, are 'LIVE' at 25000 Volts.",
  ],
  [
    'c',
    "No person should climb on the roof of carriages of wagons, when those vehicles are located beneath the overhead equipment, except when the equipment is made 'DEAD' and earthed.",
  ],
  [
    'd',
    'The following are the prescribed clearance from contact wires for the passage of over-dimensional loads through electrified traction areas and the special restrictions required:',
  ],
  ['e', 'Special speed restriction is not required when the gross clearance is at least 390 mm.'],
  ['f', 'Speed must be restricted to 15 kmph, when the gross clearance is in between 390 mm to 340 mm.'],
  [
    'g',
    'Speed must be restricted to 15 kmph and over head power must be switched off when the gross clearance is less than 340 mm',
  ],
  [
    'h',
    'No consignment with less than 100 mm gross clearance from the over head contact wire will be permitted over electrified section.',
  ],
  [
    'i',
    'A representative of the Traction Department should also accompany all ODC having clearance as specified in item (b) and (c) of sub para (3) above, over electrified section.',
  ],
  [
    'j',
    'A representative of the Traction Department should accompany all ODC loads having width of more than 1981 mm for BG and 1910 mm for MG from the centre line of the track.',
  ],
  [
    'k',
    'Section Controllers and Traction Power Controller must co-ordinate, while an ODC moves on electrified area.',
  ],
  [
    'l',
    'A list of structures, where the clearances are restricted on the electric traction area and also the clearance available under overbridges should be with the Section Controllers and Traction Power Controllers.',
  ],
]

const despatchPoints: [string, string][] = [
  [
    '1',
    'At the originating station the ODC wagon will be moved when final approval has been obtained from the competent authority.',
  ],
  [
    '2',
    'At the originating point the number of wagon/wagons carrying ODC should be entered by the Train Clerk/SM in the vehicle guidance in red ink to be handed over to the Guard of the train.',
  ],
  [
    '3',
    "SS/SM should advise the Section Controller on duty, before starting the train and while asking line clear, describe the train number with letter 'X' suffixed on it.",
  ],
  [
    '4',
    'It will be the duty of the Dy. Chief Controller to keep adjoining Control Office informed about the movement of such ODC, till such time, it is handed over to the adjoining division by specified train. Also ensure that the consignment is moved strictly by the authorised route.',
  ],
  [
    '5',
    'Shunting of train with an ODC should be avoided. Loose and rough shunting of ODC wagon and against such wagon is prohibited.',
  ],
  [
    '6',
    'When any ODC wagon is detached from the train at any station, SM and Guard are responsible to ensure safe placement and securing of wagon/load.',
  ],
  ['7', 'Facility for accompanying staff for extra wagon/brake van should be provided if so required.'],
  [
    '8',
    'When a load is so long that it cannot be accommodated in two trucks (i.e. two 8 wheelers), it must be loaded in three trucks so that the entire weight is carried on the centre vehicle and the end trucks are idlers. The load must be placed on packing in the centre truck, so that it is clear of the floor of the end trucks by not less 152 mm and there must not be less than 304 mm up side clearance in the end trucks between each of load and side of truck. If the weight of the load is such that it cannot be carried on the centre truck, then the load must be carried as equally as possible on the trucks and the centre vehicle must be an idler.',
  ],
]

function MarkedList({
  items,
  badgeClassName,
  equals,
}: {
  items: [string, string][]
  badgeClassName: string
  equals?: boolean
}) {
  return (
    <ul className="mt-3 space-y-2">
      {items.map(([mark, text]) => (
        <li
          key={`${mark}-${text}`}
          className="flex gap-3 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5"
        >
          <span
            className={`flex h-7 min-w-7 shrink-0 items-center justify-center rounded-full px-2 text-xs font-bold text-white ${badgeClassName}`}
          >
            {mark}
          </span>
          <span className="text-[15px] leading-7">
            {equals ? <span className="font-semibold">= </span> : null}
            {text}
          </span>
        </li>
      ))}
    </ul>
  )
}

export default function OverDimensionalConsignmentPage() {
  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10 text-slate-800 sm:px-6">
      <div className="mx-auto max-w-5xl">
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
          <h2 className="text-lg font-bold text-teal-700">Definition</h2>
          <div className="mt-3 space-y-3 text-[15px] leading-7">
            <p>
              Consignments, which when loaded upon a wagon, would infringe the maximum standard moving
              dimension, at any point, on the entire route, from the booking station to the destination,
              including via break of gauge is called an Over Dimensional Consignment (ODC).
            </p>
            <p>
              Therefore, any consignment exceeding the dimension quoted below shall not be registered for
              booking unless prior sanction for its acceptance has been obtained from the Zonal headquarters.
            </p>
          </div>
        </section>

        <section className="mt-4 rounded-2xl border border-slate-200 bg-white px-5 py-5 shadow-sm sm:px-6">
          <h2 className="text-lg font-bold text-sky-700">
            Maximum Moving Dimensions from rail level (at any point)
          </h2>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full min-w-160 border-collapse text-left text-sm">
              <thead>
                <tr className="bg-sky-600 text-white">
                  <th className="border border-sky-700 px-3 py-2 font-semibold">Gauge</th>
                  <th className="border border-sky-700 px-3 py-2 font-semibold">Description</th>
                  <th className="border border-sky-700 px-3 py-2 font-semibold">BG (MM)</th>
                  <th className="border border-sky-700 px-3 py-2 font-semibold">MG (MM)</th>
                  <th className="border border-sky-700 px-3 py-2 font-semibold">NG (762 MM)</th>
                </tr>
              </thead>
              <tbody>
                <tr className="bg-white">
                  <td className="border border-slate-200 px-3 py-2">-</td>
                  <td className="border border-slate-200 px-3 py-2">Height at Centre</td>
                  <td className="border border-slate-200 px-3 py-2">4115</td>
                  <td className="border border-slate-200 px-3 py-2">3430</td>
                  <td className="border border-slate-200 px-3 py-2">3200</td>
                </tr>
                <tr className="bg-slate-50">
                  <td className="border border-slate-200 px-3 py-2" />
                  <td className="border border-slate-200 px-3 py-2">Height at sides</td>
                  <td className="border border-slate-200 px-3 py-2">3505</td>
                  <td className="border border-slate-200 px-3 py-2">3200</td>
                  <td className="border border-slate-200 px-3 py-2">2895</td>
                </tr>
                <tr className="bg-white">
                  <td className="border border-slate-200 px-3 py-2">-</td>
                  <td className="border border-slate-200 px-3 py-2">Maximum Width</td>
                  <td className="border border-slate-200 px-3 py-2 whitespace-pre-line">
                    {'3050 for Bogie Wagon\n3200 for 4 wheeled Wagon'}
                  </td>
                  <td className="border border-slate-200 px-3 py-2">2590</td>
                  <td className="border border-slate-200 px-3 py-2">2286</td>
                </tr>
              </tbody>
            </table>
          </div>
          <h3 className="mt-5 font-bold text-amber-700">Note:</h3>
          <MarkedList items={notes} badgeClassName="bg-amber-600" />
        </section>

        <section className="mt-4 rounded-2xl border border-slate-200 bg-white px-5 py-5 shadow-sm sm:px-6">
          <h2 className="text-lg font-bold text-indigo-700">Classification of ODC consignment</h2>
          <p className="mt-3 text-[15px] leading-7">
            ODCs are divided into 3 classes according to the minimum clearance available between the
            consignment and minimum fixed structure profile.
          </p>
          <div className="mt-4 space-y-2">
            {[
              [
                'A',
                "Class 'A': Those ODC loads, which has a gross clearance of 22.86 cm (9 inches) and above.",
                'bg-indigo-600',
              ],
              [
                'B',
                "Class 'B': Those ODC loads, which has a gross clearance of 15.24 cm (6 inches) and above, but less than 22.86 cm (9 inches),",
                'bg-violet-600',
              ],
              [
                'C',
                "Class 'C': Those ODC loads, which has a gross clearance of less than 15.24 cm (6 inches) but not less than 10.16 cm (4 inches).",
                'bg-fuchsia-600',
              ],
            ].map(([mark, text, badge]) => (
              <div key={mark} className="flex gap-3 rounded-xl border border-slate-200 bg-slate-50 px-3 py-3">
                <span
                  className={`flex h-8 min-w-8 shrink-0 items-center justify-center rounded-full text-sm font-bold text-white ${badge}`}
                >
                  {mark}
                </span>
                <p className="text-[15px] leading-7">{text}</p>
              </div>
            ))}
          </div>

          <div className="mt-5 overflow-x-auto">
            <table className="w-full min-w-208 border-collapse text-left text-sm">
              <thead>
                <tr className="bg-indigo-600 text-white">
                  <th className="border border-indigo-700 px-3 py-2 font-semibold">Class</th>
                  <th className="border border-indigo-700 px-3 py-2 font-semibold">Sanctioning Authority</th>
                  <th className="border border-indigo-700 px-3 py-2 font-semibold">
                    Maximum Permissible Sanctioned Speed
                  </th>
                  <th className="border border-indigo-700 px-3 py-2 font-semibold">
                    Movement During Day or Night
                  </th>
                  <th className="border border-indigo-700 px-3 py-2 font-semibold">
                    Required to be escorted by
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr className="bg-white align-top">
                  <td className="border border-slate-200 px-3 py-2 font-semibold text-indigo-700">A</td>
                  <td className="border border-slate-200 px-3 py-2 whitespace-pre-line">
                    {'Within Division : DRM\nInter Division of the same zone COM\nInter Rly.: COM of the Zone and COM of concerned Railway.'}
                  </td>
                  <td className="border border-slate-200 px-3 py-2">Sectional speed</td>
                  <td className="border border-slate-200 px-3 py-2">Day &amp; Night</td>
                  <td className="border border-slate-200 px-3 py-2">--</td>
                </tr>
                <tr className="bg-slate-50 align-top">
                  <td className="border border-slate-200 px-3 py-2 font-semibold text-violet-700">B</td>
                  <td className="border border-slate-200 px-3 py-2 whitespace-pre-line">
                    {'Local : DRM\nInter Div/fgn.Rly.: COM'}
                  </td>
                  <td className="border border-slate-200 px-3 py-2 whitespace-pre-line">
                    {'BG-40 KMPH\nMG-25 KMPH\nNG-15 KMPH'}
                  </td>
                  <td className="border border-slate-200 px-3 py-2">Day &amp; Night</td>
                  <td className="border border-slate-200 px-3 py-2">TXR</td>
                </tr>
                <tr className="bg-white align-top">
                  <td className="border border-slate-200 px-3 py-2 font-semibold text-fuchsia-700">C</td>
                  <td className="border border-slate-200 px-3 py-2">CRS</td>
                  <td className="border border-slate-200 px-3 py-2 whitespace-pre-line">
                    {'BG-25 KMPH\nMG-25 KMPH\nNG-15 KMPH'}
                  </td>
                  <td className="border border-slate-200 px-3 py-2">Day</td>
                  <td className="border border-slate-200 px-3 py-2 whitespace-pre-line">
                    {'SE (C&W)\nSE(P.Way)\nTI'}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section className="mt-4 rounded-2xl border border-slate-200 bg-white px-5 py-5 shadow-sm sm:px-6">
          <h2 className="text-lg font-bold text-violet-700">Net Clearance</h2>
          <div className="mt-3 space-y-3 text-[15px] leading-7">
            <p>
              The net clearance shall be worked out as under: The net clearance between the consignment as
              loaded in the train and any fixed structure should be calculated after making an allowance of 75
              mm (3 inches) for lurch (horizontal) and 7.62 cm (3 inches) bounce (vertical) on the straight
              together with following additional factors applicable only when the structure in question is
              situated on a curve.
            </p>
            <h3 className="flex items-center gap-3 font-bold text-violet-700">
              <span className="flex h-8 min-w-8 shrink-0 items-center justify-center rounded-full bg-violet-600 px-2 text-sm font-bold text-white">
                1
              </span>
              Horizontal Clearance:
            </h3>
            <h4 className="flex items-center gap-3 font-bold text-sky-700">
              <span className="flex h-7 min-w-7 shrink-0 items-center justify-center rounded-full bg-sky-600 text-xs font-bold text-white">
                a
              </span>
              Allowance for lean due to super-elevation and over hang due to curvature.
            </h4>
            <p>
              The lean should be calculated for that point on the profile of the load which is likely to have
              the smallest clearance from fixed structure the formula being :-
            </p>
            <p className="rounded-xl border border-violet-200 bg-violet-50 px-4 py-3 text-center font-semibold text-violet-900">
              HC/G
            </p>
            <p>where</p>
            <MarkedList items={leanLetters} badgeClassName="bg-violet-600" equals />
            <p>For the central overhang due to curvature, the formula will be:-</p>
            <p className="rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-center font-semibold text-sky-900">
              B²/8R
            </p>
            <p>where</p>
            <MarkedList items={overhangLetters} badgeClassName="bg-sky-600" equals />
            <p>
              In cases where the overhang at the end of a vehicle may have to be calculated by the formula will
              be: -
            </p>
            <p className="rounded-xl border border-indigo-200 bg-indigo-50 px-4 py-3 text-center font-semibold text-indigo-900">
              (L²-B²)/8R
            </p>
            <p>where</p>
            <div className="flex gap-3 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5">
              <span className="flex h-7 min-w-7 shrink-0 items-center justify-center rounded-full bg-indigo-600 text-xs font-bold text-white">
                L
              </span>
              <span>is the length of the vehicle.</span>
            </div>
            <h4 className="flex items-center gap-3 font-bold text-emerald-700">
              <span className="flex h-7 min-w-7 shrink-0 items-center justify-center rounded-full bg-emerald-600 text-xs font-bold text-white">
                b
              </span>
              Additional lurch on curves may be taken 38 mm.
            </h4>
            <h3 className="font-bold text-rose-700">Vertical clearance:</h3>
            <p>
              In case where the top width of the consignment exceeds the gauge of the track the vertical tilt
              should be added to the height of consignment to work out the vertical clearance from the fixed
              structure.
            </p>
          </div>
        </section>

        <section className="mt-4 rounded-2xl border border-slate-200 bg-white px-5 py-5 shadow-sm sm:px-6">
          <h2 className="text-lg font-bold text-amber-700">Procedure for sanctioning movement of ODC</h2>
          <div className="mt-3 space-y-3 text-[15px] leading-7">
            <p>
              When ODC consignment is offered at a station for booking SS/SM will verify if the consignment
              exceeds the maximum moving dimension from originating station to destination station including
              via. and break of gauge, if involved. He should apply to the Sr.DOM, who will obtain the
              necessary sanction of the competent authority.
            </p>
            <p>
              An application must show the length, width, height, and weight of the load accompanied by a
              sketch in duplicate of the consignment.
            </p>
            <p>
              In communicating sanction for the movement of ODC, specific route, through which the particular
              consignment will move, should be indicated, and it will be the responsibility of the SS/SM of the
              station from which the load originates.
            </p>
            <p>
              In addition to strictly adhering to the specific route, the restrictions (eg. speed restrictions,
              night running restrictions, platform restrictions etc.) notified for conveyance of the consignment
              over the route, must be adhered to, and no relaxation in this regard is permitted.
            </p>
          </div>
        </section>

        <section className="mt-4 rounded-2xl border border-slate-200 bg-white px-5 py-5 shadow-sm sm:px-6">
          <h2 className="text-lg font-bold text-rose-700">Loading</h2>
          <div className="mt-3 space-y-3 text-[15px] leading-7">
            <p>
              On receipt of the sanction, the consignment should be loaded carefully, lashed and packed
              properly, so as to avoid any change of shifting enroute.
            </p>
            <p>While examining the wagon loaded, the SE(C&amp;W) must pay attention on the following:</p>
            <ul className="space-y-2">
              {loadingChecks.map((item) => (
                <li
                  key={item}
                  className="flex gap-3 rounded-xl border border-rose-100 bg-rose-50 px-3 py-2.5"
                >
                  <span className="mt-2 h-2.5 w-2.5 shrink-0 rounded-full bg-rose-500" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p>
              After loading the consignment, Sr. SE(C&amp;W) will register the measurement and advise the SS/SM
              concerned of the various overall dimensions, including the packing and lashing etc., as loaded in
              truck.
            </p>
            <p>
              SE(C&amp;W) must issue &quot;fit to run&quot; certificate to the effect that the loaded wagon
              concerned is safe to run via the particular route specified.
            </p>
            <p>
              SS/SM will inform, then to Sr.DOM/DOM and office of the COM, followed by a confirmation copy, to
              be sent to COM.
            </p>
            <p>
              The Operating Branch will arrange to advise the COM of the other Rlys. concerned, with full
              dimensions of the consignment, as loaded in the truck for issue of necessary final sanction for
              movement.
            </p>
            <p>
              Under any circumstance, provisional sanction must not be treated as final sanction and final
              sanction must invariably be awaited before consignment is despatched.
            </p>
            <p>
              SS/SM/YS/YM concerned must furnish full particulars of the wagon to the Control, such as Wagon
              No., Owning Rly., Type of Wagon, Station from and to, route over which it is required to move
              etc. After this, Control/Divisional office will give necessary permission to the concerned staff
              to despatch the wagon by a particular train on date advise and obtain their acknowledgement.
            </p>
            <p>
              A Caution Order will be given to the Guard and Loco pilot of the train carrying ODC to restrict
              the speed and observe any other speed restriction at any other point or other precautions as laid
              down.
            </p>
          </div>
        </section>

        <section className="mt-4 rounded-2xl border border-slate-200 bg-white px-5 py-5 shadow-sm sm:px-6">
          <h2 className="text-lg font-bold text-amber-700">On Electrified Sections</h2>
          <ul className="mt-4 space-y-2">
            {electrifiedPoints.map(([mark, text]) => (
              <li
                key={mark}
                className="flex gap-3 rounded-xl border border-amber-100 bg-amber-50/70 px-3 py-2.5"
              >
                <span className="flex h-7 min-w-7 shrink-0 items-center justify-center rounded-full bg-amber-600 text-xs font-bold text-white">
                  {mark}
                </span>
                <span className="text-[15px] leading-7">{text}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-4 rounded-2xl border border-slate-200 bg-white px-5 py-5 shadow-sm sm:px-6">
          <h2 className="text-lg font-bold text-emerald-700">Despatch of ODCs</h2>
          <ul className="mt-4 space-y-2">
            {despatchPoints.map(([mark, text]) => (
              <li
                key={mark}
                className="flex gap-3 rounded-xl border border-emerald-100 bg-emerald-50/70 px-3 py-2.5"
              >
                <span className="flex h-7 min-w-7 shrink-0 items-center justify-center rounded-full bg-emerald-600 text-xs font-bold text-white">
                  {mark}
                </span>
                <span className="text-[15px] leading-7">{text}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  )
}
