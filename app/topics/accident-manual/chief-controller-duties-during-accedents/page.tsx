import Link from 'next/link'

export const metadata = {
  title: 'Chief Controller Duties During Accedents | AOM Adda',
}

const heading = 'Chief Controller Duties During Accedents'

const colors = [
  'bg-sky-600',
  'bg-emerald-600',
  'bg-teal-600',
  'bg-amber-600',
  'bg-violet-600',
  'bg-rose-600',
  'bg-cyan-700',
  'bg-indigo-600',
]

type Item = { mark: string; text: string; points?: Item[] }

const steps: Item[] = [
  {
    mark: '314.1',
    text: 'Ordering of Medical Relief Vans and Relief Trains:',
    points: [
      {
        mark: 'a',
        text: 'In case of an accident involving a passenger carrying train or an accident involving a road vehicle at a manned/unmanned level crossing, invariably order the Medical Relief Train, irrespective of the information received or other wise about casualties. Subsequently, if found not required this may be cancelled with the permission of the Divisional Railway Manager. Order a second MRV also if needed to work from the other side site.',
      },
      { mark: 'b', text: 'Immediately order Accident Relief Train if required.' },
      {
        mark: 'c',
        text: 'Record the timings of ordering of the Accident Relief Train and MRV, the actual departure from the concerned stations and arrival at the spot.',
      },
      { mark: 'd', text: 'Ensure a clear path for rushing the Medical Van, Accident Relief Train etc.' },
      { mark: 'e', text: 'Arrange to despatch cranes with the Accident Relief Train , if required.' },
    ],
  },
  {
    mark: '314.2',
    text: 'Collection and Recording of Information:',
    points: [
      { mark: 'a', text: 'Open a register in which all items are to be logged indicating time against each.' },
      {
        mark: 'b',
        text: 'Collect and record the following information in the register :',
        points: [
          { mark: 'i', text: 'Time of accident and time information received about accident.' },
          {
            mark: 'ii',
            text: 'Kilometerage, adjacent line/lines affected or not in case of double/ multiple lines, number of coaches derailed, capsized, canting etc.,',
          },
          {
            mark: 'iii',
            text: 'Train / Trains involved whether Mail / Express / Passenger / Goods / Mixed / Pilot etc.',
          },
          { mark: 'iv', text: 'Type of stock involved, ie, whether tank wagons, BOX, Box N.' },
          { mark: 'v', text: 'Load of the train involved.' },
          {
            mark: 'vi',
            text: 'Nature of accident namely collision, derailment, averted collision or Level crossing (manned / Unmanned) fire etc.',
          },
          { mark: 'vii', text: 'Casualties / Injuries (grievous, simple, etc)' },
          {
            mark: 'viii',
            text: 'Progress in regard to the restoration work and other movements for operational requirements with timing.',
          },
        ],
      },
    ],
  },
  {
    mark: '314.3',
    text: 'Movement of Trains:',
    points: [
      {
        mark: 'a',
        text: 'Stop movement of trains in to the affected section on double line and in both the directions on single line.',
      },
      { mark: 'b', text: 'Check from site / station if adjacent line / lines fouled or otherwise.' },
    ],
  },
  {
    mark: '314.4',
    text: 'Communication:',
    points: [
      { mark: 'a', text: 'Inform DRM/ADRM/Sr.DOM/Sr.DSO/DOM/AOM' },
      { mark: 'b', text: 'Inform all the other controls in the control office.' },
      { mark: 'c', text: 'Inform TI/SE(P.Way)/Stations on either side.' },
      { mark: 'd', text: 'Inform Central control.' },
      {
        mark: 'e',
        text: 'Call off duty Dy.Chief controllers for manning phones and for gathering and discriminating information.',
      },
    ],
  },
  {
    mark: '314.5',
    text: 'Medical Relief:',
    points: [
      {
        mark: 'a',
        text: 'Advise immediately Civil, Military and Private Hospitals and Medical Officers in the area and arrange for doctors, medical equipments and ambulances from nearby stations.',
      },
      {
        mark: 'b',
        text: 'Make arrangements for the transport of Railway doctors to the site immediately, if necessary, by engaging road vehicles as required.',
      },
    ],
  },
  {
    mark: '314.6',
    text: 'Regulation and Diversion of Trains:',
    points: [
      {
        mark: 'a',
        text: 'Arrange to regulate all passenger carrying trains which are nearer to the accident site at convenient stations, preferably junction stations where catering facilities, drinking water etc, are available.',
      },
      {
        mark: 'b',
        text: 'Arrange to draw out the unaffected portion of the train involved in the accident without undue delay to a nearby convenient station where catering / drinking water facilities are available in consultation with DRM or Sr. DOM.',
      },
      {
        mark: 'c',
        text: 'Arrange diversion of long distance trains, if found necessary keeping in view the time required for restoration of the line / lines in consultation with Headquarters.',
      },
    ],
  },
  {
    mark: '314.7',
    text: 'Advise civil authorities, Superintendent of Police GRP with in whose jurisdiction the accident has occurred.',
  },
  {
    mark: '314.8',
    text: 'Advise RPF for arranging protection of Railway and public property.',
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
    <ol className="mt-2 space-y-2">
      {items.map((item) => (
        <li key={`${item.mark}-${item.text}`} className="flex items-start gap-2">
          <Badge mark={item.mark} color={color} />
          <div>
            <p className="text-[15px] leading-7">{item.text}</p>
            {item.points ? <Items items={item.points} color={color} /> : null}
          </div>
        </li>
      ))}
    </ol>
  )
}

export default function ChiefControllerDutiesDuringAccedentsPage() {
  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10 text-slate-800 sm:px-6">
      <div className="mx-auto max-w-4xl">
        <Link href="/topics/accident-manual" className="text-sm font-semibold text-sky-700 hover:text-sky-800">
          Accident Manual
        </Link>

        <header className="mt-4 rounded-2xl bg-linear-to-r from-sky-600 via-blue-600 to-indigo-600 px-6 py-7 shadow-md sm:px-8">
          <h1 className="text-2xl font-bold leading-snug text-white sm:text-3xl">{heading}</h1>
        </header>

        <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <ol className="space-y-5">
            {steps.map((step, index) => (
              <li key={step.mark} className="flex items-start gap-3">
                <Badge mark={step.mark} color={colors[index]} />
                <div>
                  <p className={step.points ? 'text-[15px] font-semibold leading-7 text-slate-900' : 'text-[15px] leading-7'}>
                    {step.text}
                  </p>
                  {step.points ? <Items items={step.points} color={colors[index]} /> : null}
                </div>
              </li>
            ))}
          </ol>
        </section>
      </div>
    </div>
  )
}
