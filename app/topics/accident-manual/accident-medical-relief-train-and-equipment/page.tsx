import type { ReactNode } from 'react'
import Link from 'next/link'

export const metadata = {
  title: 'Accident Medical Relief Train and Equipment | AOM Adda',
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

type Item = { mark: string; text: string; points?: Item[]; lines?: string[] }
type Station = { mark: string; name: string; points: Item[] }
type Division = { title: string; stations: Station[] }
type PlaceGroup = { mark: string; title: string; places: Item[] }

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

function Rule({
  mark,
  title,
  color,
  children,
  lead,
}: {
  mark: string
  title: string
  color: string
  children?: ReactNode
  lead?: string
}) {
  return (
    <section className="mt-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
      <div className="flex items-start gap-3">
        {lead ? <Badge mark={lead} color={color} /> : null}
        <Badge mark={mark} color={color} />
        <div className="min-w-0">
          <p className="text-[15px] font-semibold leading-7 text-slate-900">{title}</p>
          {children}
        </div>
      </div>
    </section>
  )
}

function Note({ children }: { children: string }) {
  return (
    <p className="mt-4 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-[15px] leading-7 text-amber-950">
      {children}
    </p>
  )
}

const scaleOnePolicy: Item[] = [
  {
    mark: '⦿',
    text: 'Scale I Accident Relief Medical Equipment is a unit of the Accident Relief Train, stationed at divisional headquarters and other important stations, preferably where hospitals or health units are managed by Railway Medical Officers. Its main function is to transport medical personnel and equipment to accident sites, ensuring prompt medical aid and quick evacuation of injured persons to the nearest hospitals.',
  },
  {
    mark: '⦿',
    text: 'Auxiliary Van is also provided and kept in the same siding, which should have access from both ends. This van carries emergency tools for rescuing passengers from debris and also provides an adequate supply of drinking water, tea, coffee, and light refreshments for affected passengers.',
  },
  {
    mark: '⦿',
    text: 'As far as possible, medical equipment or items likely to be required immediately for setting up a temporary field dressing station should be kept in numbered portable containers. Each container should have a printed card attached, displaying details of its contents.',
  },
  {
    mark: '⦿',
    text: 'The medical vehicle should be stabled in a siding open at both ends. While the Operating and Mechanical departments are responsible for positioning the medical vehicle for quick exit, the Medical department must also monitor its position. If the van is stabled in a way that could delay emergency movement, it should be immediately reported to the official in charge.',
  },
  {
    mark: '⦿',
    text: 'The medical portion of the Accident Relief Train (i.e., the medical van and auxiliary van) should be stabled separately or marshaled in such a way that, if necessary, it can be dispatched ahead of the rest of the rake without delay.',
  },
]

const scaleTwo: Item[] = [
  {
    mark: '★',
    text: 'Location: Accident Relief Medical Equipment Scale II is placed at selected stations where there is no Accident Relief Train. These should be located every 80 to 100 KMs apart, preferably at stations with a Railway hospital or health unit. Ideally, at least one Scale II equipment should be stationed on either side of a Scale I equipment station, ensuring quick access to accident sites in case of major incidents.',
  },
  {
    mark: '★',
    text: 'Storage & Management: The equipment, which includes 3 sets of POMKA and additional items, must be under the charge of the Station Manager or Dy.SS. It should be stored in portable boxes of suitable size and standard specifications as approved by the Chief Medical Director, placed on a raised concrete platform (to prevent contact with the floor), in a separate room adjacent to the station building. If required, a dedicated room should be constructed for this purpose, with separate entry and exit on either side to facilitate easy loading onto trains. For quick transport, loading, and unloading, a wheelbarrow should also be provided.',
  },
  {
    mark: '★',
    text: 'Usage: This equipment is intended strictly for use in major accidents and should be handled by any Doctor or qualified First Aiders under the supervision of Doctors. It should not be used for minor accidents.',
  },
]

const pomka: Item[] = [
  {
    mark: '🧳',
    text: 'Storage: The contents of the POMKA should be kept in a convenient suitcase (21 inches in size) to ensure easy transportation by road or rail.',
  },
  {
    mark: '🏥',
    text: 'Distribution: One set of POMKA must be available in each Health Unit and Polyclinic, while Sub-divisional Hospitals should maintain two sets.',
  },
  {
    mark: '🏨',
    text: 'Additional Provision: Divisional and Zonal Hospitals are required to keep three sets of POMKA, along with some additional items as specified.',
  },
]

const specialBoxes: Item[] = [
  {
    mark: '🚄',
    text: 'Provision: Special First Aid boxes with additional contents must be provided in all long-distance, superfast, Shatabdi, and Rajdhani trains. Tablets and injections in these boxes can be used by any qualified allopathic doctor traveling on the train. Other first aid materials, including Paracetamol tablets (for headache/fever), may be used by persons trained in first aid.',
  },
  {
    mark: '👨‍✈️',
    text: 'Responsibility: These boxes are under the charge of Train Superintendents, who are responsible for ensuring timely replenishment from hospitals or health units.',
  },
  {
    mark: '🍽️',
    text: 'Alternative In-Charge: In trains without Train Superintendents, departmental Pantry Car Managers will be in charge of these boxes and must also arrange replenishment from railway hospitals.',
  },
  {
    mark: '🛡️',
    text: 'Additional Provision: Boxes with Pantry Car Managers are in addition to those provided to Guards in the mentioned trains.',
  },
  {
    mark: '📦',
    text: 'Supply & Specifications: Additional boxes and items may be supplied from Railway hospitals without any extra budgetary sanction. Each special box should be made of metal and measure 46 cm (length) × 30 cm (width) × 13 cm (height). The required number of boxes for each Railway should be assessed based on the number of rakes, with extra provision for replacements and future needs. CMDs will arrange procurement through the Controller of Stores.',
  },
]

const firstAid: Item[] = [
  {
    mark: '🧰',
    text: 'Static First Aid Boxes: Should be prominently hung on wall brackets in breakdown vans of Accident Relief Trains, stations, workshops, yards, loco sheds, carriage and wagon depots, etc. These boxes must be made of metal (preferably aluminum), dust-proof, and equipped with a handle or canvas strap for easy carrying. The size and pattern should conform to the standard issued by the Chief Medical Director.',
  },
  {
    mark: '🛤️',
    text: 'Guards of Passenger Trains: First Aid boxes for Guards should be of the standard size as specified by the St. John Ambulance Association of India, with contents as detailed in Para 619.1. These are personal equipment for Guards and must be carried in their guard-boxes.',
  },
  {
    mark: '🚉',
    text: 'Suburban Train Guards: The First Aid box should be compact and smaller, with a canvas strap for shoulder carrying.',
  },
  {
    mark: '🏭',
    text: 'Workshops: Equipment in First Aid boxes may differ to comply with state government rules under the Factories Act, if these differ from Ministry of Railways standards.',
  },
  {
    mark: '👷‍♂️',
    text: 'Gangmen: First Aid boxes should be made of aluminum or other rust-resistant metal. Sturdy wooden boxes may be retained until unfit for use, but replacements must be aluminum.',
  },
  {
    mark: '💉',
    text: 'Usage & Training: Equipment in First Aid boxes is strictly for first aid and should be used only by those qualified in first aid. Although no First Aid box is provided for Guards of goods trains, both Guards and Loco Pilots are expected to be trained in first aid to perform life-saving measures such as stopping hemorrhage and transporting cases with fractured limbs at accident sites.',
  },
]

const scaleOneKeys: Item[] = [
  {
    mark: '📦',
    text: 'Duplicate keys for all external doors of the medical van are provided: one set with the Station Master, and the other with the Medical Officer in-charge at the station where the van is located.',
  },
  {
    mark: '🪟',
    text: 'Both sets must be clearly marked for identification and kept in glass-fronted cases, sealed by both the Station Master and Medical Officer, and placed prominently in their offices.',
  },
  {
    mark: '🚑',
    text: 'Keys for all internal locks of the Medical Van: one set is secured in a glass-fronted case inside the van (sealed by the DMO), and the other set is kept by the DMO in a glass-fronted box at a prominent place in the hospital.',
  },
]

const scaleTwoKeys: Item[] = [
  {
    mark: '📦',
    text: 'Scale-II equipment boxes are not provided with locks and keys, but are sealed by the Medical Officer in charge.',
  },
  {
    mark: '🚪',
    text: 'The room containing scale-II medical equipment is locked and has duplicate keys: one with the Station Master on duty, and the other with the Medical Officer in charge.',
  },
  {
    mark: '🪟',
    text: 'Both keys are clearly marked and kept in glass-fronted cases, sealed by the respective officials, and placed prominently in their offices.',
  },
]

const auxiliaryKeys: Item[] = [
  {
    mark: '🔑',
    text: 'Duplicate keys for the Auxiliary Van: one set with the Station Master, and the other with the TXR at the station.',
  },
  { mark: '🪟', text: "These keys are kept in sealed glass-fronted boxes in the respective officials' offices." },
  {
    mark: '🚪',
    text: 'Internal locks of the Auxiliary Van also have duplicate keys: one set is secured in a glass-fronted box inside the van (sealed by TXR), and the other set is retained by TXR at the station.',
  },
]

const firstAidKeys: Item[] = [
  {
    mark: '🏢',
    text: 'First Aid boxes at static locations (stations, marshalling yards, workshops, loco sheds, carriage and wagon depots, etc.) are under the charge of the local supervisor on duty.',
  },
  { mark: '🚆', text: 'First Aid boxes with Guards of passenger trains do not have keys.' },
  {
    mark: '🔒',
    text: 'Special First Aid boxes should be sealed. If locked, the keys must be available with either the Train Superintendent or the Pantry Car Manager, as applicable.',
  },
]

function mrt(name: string, mark: string): Station {
  return {
    mark,
    name,
    points: [
      { mark: '🌟', text: 'Scale: I' },
      { mark: '🚑', text: 'Medical Relief Train (MRT), Medical Van, Auxiliary Van' },
    ],
  }
}

const scaleOneDivisions: Division[] = [
  {
    title: 'SECUNDERABAD DIVISION',
    stations: [
      {
        mark: '1',
        name: 'Secunderabad',
        points: [
          { mark: '◆', text: 'Scale: I' },
          { mark: '◆', text: 'Self Propelled Accident Relief Medical Train (SPARMT)' },
          { mark: '◆', text: 'Medical Van, Aux. Van' },
        ],
      },
      {
        mark: '2',
        name: 'Kazipet',
        points: [
          { mark: '◆', text: 'Scale: I' },
          { mark: '◆', text: 'Medical Train' },
          { mark: '◆', text: 'Medical Van, Aux. Van' },
        ],
      },
    ],
  },
  {
    title: 'VIJAYAWADA DIVISION',
    stations: [mrt('Vijayawada', '1'), mrt('Rajahmundry', '2'), mrt('Bitragunta', '3')],
  },
  {
    title: 'GUNTAKAL DIVISION',
    stations: [mrt('Dharmavaram', '1'), mrt('Renigunta', '2'), mrt('Guntakal', '3')],
  },
  { title: 'HYDERABAD DIVISION', stations: [mrt('Nizamabad', '1')] },
  { title: 'NANDED DIVISION (BG)', stations: [mrt('Purna', '1')] },
  { title: 'NANDED DIVISION (MG)', stations: [mrt('Akola', '1')] },
]

function places(names: string[]): Item[] {
  const marks = ['1️⃣', '2️⃣', '3️⃣', '4️⃣', '5️⃣']
  return names.map((name, index) => ({ mark: marks[index], text: name }))
}

const scaleTwoPlaces: PlaceGroup[] = [
  { mark: '🚉', title: 'Secunderabad Division', places: places(['Mahabubnagar', 'Nizamabad', 'Parli-vaijnath', 'Vikarabad']) },
  { mark: '🚉', title: 'Hyderabad Division', places: places(['Bellampalli', 'Dornakal']) },
  { mark: '🚉', title: 'Nanded Division', places: places(['Jalna', 'Kinwat']) },
  { mark: '🚉', title: 'Vijayawada Division', places: places(['Gudur', 'Ongole', 'Eluru', 'Tuni', 'Bhimavaram']) },
  {
    mark: '🚉',
    title: 'Guntakal Division',
    places: places(['Cuddapah', 'Raichur', 'Nandalur', 'Madanapalle Road', 'Kadiri']),
  },
  { mark: '🚉', title: 'Guntur Division', places: places(['Nadikudi', 'Nandyal']) },
]

const markings: Item[] = [
  {
    mark: '🩺',
    text: 'The Medical Van containing Scale I equipment is marked as "Accident Relief Medical Equipment" and displays a Red Cross on each side against a white background. Each arm of the cross measures 60 cm long and 15 cm wide.',
  },
  {
    mark: '🚪',
    text: 'The special room containing Scale II equipment is marked on at least two sides with a Red Cross on a white background, as described above.',
  },
  {
    mark: '📋',
    text: 'A copy of the list enumerating the equipment in Scale I and II must be displayed on the wall inside the Medical Van and in the special room, respectively, for easy reference.',
  },
]

const stabling: Item[] = [
  {
    mark: '🚦',
    text: 'The Medical Relief Train, comprising a Medical Van and an Auxiliary Van coupled together, must be stabled in a traffic yard siding with entry and exit preferably at both ends. This ensures quick dispatch in either direction. As both vans must depart within 15 minutes of being ordered, no delay or detention is permitted.',
  },
  {
    mark: '🛠️',
    text: 'At stations where staff familiar with Oxy-acetylene equipment and other tools cannot accompany the Auxiliary Van within the 15-minute target, trained TXR and Train Lighting staff available at the station should depart with the Medical Relief Train.',
  },
  { mark: '⛔', text: 'No other vehicles are allowed to be stabled on the line or siding reserved for Medical Relief Trains.' },
  { mark: '🧑‍🔧', text: 'All concerned departmental officials must ensure that Medical Relief Trains are always maintained in fit and ready condition.' },
  {
    mark: '📝',
    text: 'The points of the line where the Medical Relief Train is stabled must be tested weekly. Results should be recorded in the station diary, and any malfunction must be rectified by the maintenance staff. The Station Superintendent is responsible for ensuring regular testing.',
  },
]

const jointOfficials: Item[] = [
  { mark: '👨‍⚕️', text: 'Divisional Medical Officer' },
  { mark: '👨‍💼', text: 'Station Manager' },
  { mark: '🔧', text: 'SSE (S&T)' },
  { mark: '🚆', text: 'SSE (C&W)' },
  { mark: '💡', text: 'SSE (Electrical)' },
]

const headingColors = ['text-rose-700', 'text-sky-700', 'text-emerald-700', 'text-amber-700', 'text-violet-700', 'text-cyan-800', 'text-indigo-700']

export default function AccidentMedicalReliefTrainAndEquipmentPage() {
  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10 text-slate-800 sm:px-6">
      <div className="mx-auto max-w-4xl">
        <Link href="/topics/accident-manual" className="text-sm font-semibold text-sky-700 hover:text-sky-800">
          Accident Manual
        </Link>

        <header className="mt-4 rounded-2xl bg-linear-to-r from-rose-600 via-pink-600 to-red-500 px-6 py-7 shadow-md sm:px-8">
          <h1 className="text-2xl font-bold leading-snug text-white sm:text-3xl">
            Accident Medical Relief Train and Equipment
          </h1>
        </header>

        <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <p className="text-[15px] leading-7">
            There are two types of Medical Equipment namely, Scale I and Scale II. Scale I equipment is stored in
            Medical vans and Scale II equipment is stored in boxes in Special room at the station platform. This
            equipment is called Accident Relief Medical Equipment.
          </p>
        </section>

        <Rule mark="604.1" title="Policy on Provision of Accident Relief Medical Equipment (IRPWM Rule 703)" color={colors[0]}>
          <Items items={scaleOnePolicy} color={colors[0]} />
          <Note>
            Note: All medical vehicles should be constructed so that there is no speed restriction when dispatched to
            the accident site. The Train Examiner must ensure that all bearings and related components of these
            vehicles are in good working condition.
          </Note>
        </Rule>

        <Rule mark="604.2" title="Scale II – Equipment" color={colors[1]}>
          <Items items={scaleTwo} color={colors[1]} />
        </Rule>

        <Rule mark="604.3" title="Portable Medical Kit for Accident (POMKA)" color={colors[2]}>
          <Items items={pomka} color={colors[2]} />
        </Rule>

        <Rule mark="604.4" title="Special First Aid Boxes" color={colors[3]}>
          <Items items={specialBoxes} color={colors[3]} />
        </Rule>

        <Rule mark="604.5" title="First Aid Boxes" color={colors[4]}>
          <Items items={firstAid} color={colors[4]} />
        </Rule>

        <Rule mark="604.6" title="Maintenance of Keys for MRT & Medical Equipment" color={colors[5]}>
          <p className="mt-2 text-[15px] leading-7">(as per Rule 704 RMM)</p>
          <div className="mt-4 flex items-start gap-3">
            <Badge mark="🔑" color={colors[5]} />
            <div>
              <div className="flex items-start gap-3">
                <Badge mark="604.6.1" color={colors[5]} />
                <p className="text-[15px] font-semibold leading-7">Scale-I Equipment</p>
              </div>
              <Items items={scaleOneKeys} color={colors[6]} />
            </div>
          </div>
          <div className="mt-4 flex items-start gap-3">
            <Badge mark="🔑" color={colors[6]} />
            <div>
              <div className="flex items-start gap-3">
                <Badge mark="604.6.2" color={colors[6]} />
                <p className="text-[15px] font-semibold leading-7">Scale-II Equipment</p>
              </div>
              <Items items={scaleTwoKeys} color={colors[7]} />
            </div>
          </div>
          <div className="mt-4 flex items-start gap-3">
            <Badge mark="🚃" color={colors[7]} />
            <div>
              <div className="flex items-start gap-3">
                <Badge mark="604.6.3" color={colors[7]} />
                <p className="text-[15px] font-semibold leading-7">Auxiliary Van</p>
              </div>
              <Items items={auxiliaryKeys} color={colors[8]} />
            </div>
          </div>
          <div className="mt-4 flex items-start gap-3">
            <Badge mark="🩹" color={colors[8]} />
            <div>
              <div className="flex items-start gap-3">
                <Badge mark="604.6.4" color={colors[8]} />
                <p className="text-[15px] font-semibold leading-7">First Aid Boxes</p>
              </div>
              <Items items={firstAidKeys} color={colors[9]} />
            </div>
          </div>
        </Rule>

        <h2 className="mt-8 text-xl font-bold text-rose-700">
          Stations where Medical Relief Equipment (Scale-I & Scale-II) are Located
        </h2>

        <Rule mark="605.1" title="Location and composition of Medical Relief Trains (Scale-I)" color={colors[0]}>
          <p className="mt-2 text-[15px] font-semibold leading-7">(BROAD GAUGE)</p>
          {scaleOneDivisions.map((division, divisionIndex) => (
            <div key={division.title} className="mt-5">
              <h3 className={`text-lg font-bold ${headingColors[divisionIndex]}`}>{division.title}</h3>
              <div className="mt-3 space-y-4">
                {division.stations.map((station) => (
                  <article key={`${division.title}-${station.name}`} className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                    <div className="flex items-center gap-3">
                      <Badge mark={station.mark} color={colors[divisionIndex]} />
                      <p className="text-lg font-bold text-slate-900">{station.name}</p>
                    </div>
                    <Items items={station.points} color={colors[divisionIndex]} />
                  </article>
                ))}
              </div>
            </div>
          ))}
        </Rule>

        <Rule mark="605.2" lead="📍" title="Location of Accident Relief Medical Equipment (Scale-II)" color={colors[1]}>
          {scaleTwoPlaces.map((group) => (
            <div key={group.title} className="mt-4">
              <div className="flex items-center gap-2">
                <Badge mark={group.mark} color={colors[2]} />
                <p className="text-[15px] font-semibold leading-7">{group.title}</p>
              </div>
              <Items items={group.places} color={colors[3]} />
            </div>
          ))}
        </Rule>

        <section className="mt-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <Items items={markings} color={colors[4]} />
        </section>

        <Rule mark="605.3" lead="🚄" title="Stabling and Maintenance of Medical Relief Trains" color={colors[5]}>
          <Items items={stabling} color={colors[5]} />
          <div className="mt-4 flex items-start gap-3">
            <Badge mark="🗂️" color={colors[6]} />
            <div>
              <div className="flex items-start gap-3">
                <Badge mark="605.3.1" color={colors[6]} />
                <p className="text-[15px] font-semibold leading-7">Entry in Tools and Plants Register</p>
              </div>
              <Items
                color={colors[6]}
                items={[
                  {
                    mark: '📒',
                    text: 'All articles in the Accident Relief Medical Van and the Scale II equipment room must be entered in the Tools and Plants Register maintained by the respective DMO. Similarly, articles in the Auxiliary Van should be recorded in the Tools and Plants Register of the TXR, as applicable.',
                  },
                ]}
              />
            </div>
          </div>
          <div className="mt-4 flex items-start gap-3">
            <Badge mark="📖" color={colors[7]} />
            <div>
              <div className="flex items-start gap-3">
                <Badge mark="605.3.2" color={colors[7]} />
                <p className="text-[15px] font-semibold leading-7">Inspection Book</p>
              </div>
              <Items
                color={colors[7]}
                items={[
                  {
                    mark: '📝',
                    text: 'An Inspection Book is provided in both the Medical Van and the Scale II Equipment room. All inspecting officials must record their inspection notes and sign in the book. Copies of the inspection reports by officers should be sent to the concerned medical officers and Sr.DSO/DSO. It is the responsibility of these officers to ensure that any irregularities noted in the inspection reports are promptly addressed and complied with.',
                  },
                ]}
              />
            </div>
          </div>
        </Rule>

        <Rule mark="605.4" lead="⏱️" title="Target Time for Dispatching Medical Relief Train" color={colors[8]}>
          <p className="mt-3 text-[15px] font-semibold leading-7">Stations other than Secunderabad & Vijayawada:</p>
          <Items
            color={colors[8]}
            items={[
              { mark: '🚄', text: 'Direct dispatch: 15 minutes (Day & Night)' },
              { mark: '🚦', text: 'Indirect dispatch (shunting to running line): 20 minutes' },
            ]}
          />
          <p className="mt-4 text-[15px] font-semibold leading-7">Secunderabad Junction:</p>
          <Items
            color={colors[0]}
            items={[
              { mark: '🚄', text: 'Direct dispatch:15 minutes (06:00–18:00 hrs),20 minutes (18:00–06:00 hrs)' },
              {
                mark: '🚦',
                text: 'Indirect dispatch (shunting to running line):20 minutes (06:00–18:00 hrs & 18:00–06:00 hrs)',
              },
            ]}
          />
          <p className="mt-4 text-[15px] font-semibold leading-7">Vijayawada Junction:</p>
          <Items
            color={colors[1]}
            items={[
              { mark: '🚄', text: 'Direct dispatch: 20 minutes (Day & Night)' },
              { mark: '🚦', text: 'Indirect dispatch (shunting to running line): 25 minutes' },
            ]}
          />
          <div className="mt-4 flex items-start gap-3">
            <Badge mark="🕰️" color={colors[3]} />
            <p className="text-[15px] leading-7">
              Note: The time is calculated from the moment the Dy. Chief Controller gives the train ordering message to
              the actual dispatch of the Medical Relief Train (MRT). All concerned must ensure there is no delay in
              dispatching ART/MRT.
            </p>
          </div>
        </Rule>

        <Rule mark="605.5" lead="🩺" title="Joint Inspection of Medical Relief Vans & Scale II Equipment" color={colors[2]}>
          <p className="mt-3 text-[15px] font-semibold leading-7">Monthly Joint Inspection:</p>
          <p className="mt-2 text-[15px] leading-7">
            The Medical Relief Van and Auxiliary Van must be jointly inspected every month by the following officials:
          </p>
          <Items items={jointOfficials} color={colors[2]} />
          <p className="mt-4 text-[15px] leading-7">
            The seal of the key box may be broken for inspection. After inspection, the keys must be placed back and
            the box resealed by the concerned official.
          </p>
          <p className="mt-4 text-[15px] font-semibold leading-7">Mechanical & Electrical Fitness:</p>
          <Items
            color={colors[4]}
            items={[
              { mark: '🚆', text: 'SSE (C&W): Must personally examine and certify the mechanical fitness of the Medical and Auxiliary Vans.' },
              { mark: '💡', text: 'SSE (Electrical): Must ensure the electrical systems of both vans are in good working order.' },
            ]}
          />
          <p className="mt-4 text-[15px] font-semibold leading-7">Fire Extinguisher Maintenance:</p>
          <p className="mt-2 text-[15px] leading-7">SSE (C&W), with Fire Extinguisher Fitters, must:</p>
          <Items
            color={colors[5]}
            items={[
              { mark: '📅', text: 'Open DCP Type Fire Extinguishers for inspection every quarter.' },
              { mark: '🧪', text: 'Test extinguishers annually by discharge.' },
              { mark: '💪', text: 'Conduct pressure testing (350 lbs/sq inch) every two years.' },
              { mark: '🔄', text: 'Ensure extinguishers are always operational and spare refills are available.' },
            ]}
          />
          <p className="mt-4 text-[15px] font-semibold leading-7">Medical Equipment & Consumables:</p>
          <Items
            color={colors[6]}
            items={[
              {
                mark: '👨‍⚕️',
                text: 'Divisional Medical Officer: Must check all medical equipment and immediately replace any unserviceable or damaged items.',
              },
              {
                mark: '⏳',
                text: 'Ensure all items with expiry dates (including milk tins, tea, coffee) are replaced before expiry. Old items should be sent to the Divisional Headquarters Hospital or condemned as appropriate.',
              },
              { mark: '📦', text: 'Scale II equipment must be checked monthly.' },
            ]}
          />
          <p className="mt-4 text-[15px] font-semibold leading-7">Portable Telephone Equipment:</p>
          <Items
            color={colors[7]}
            items={[
              {
                mark: '🔬',
                text: "SSE (S&T):Must thoroughly test the portable telephone equipment monthly, ensure it is ready for emergencies, and record the test in the van's register.",
              },
              { mark: '👥', text: 'Ensure all relevant staff are competent to use the equipment.' },
            ]}
          />
          <p className="mt-4 text-[15px] font-semibold leading-7">Inspection Reporting:</p>
          <p className="mt-2 text-[15px] leading-7">
            After each monthly inspection, officials must submit a report to their respective Divisional Officers /
            Sr.DSO / DSO, detailing:
          </p>
          <Items
            color={colors[8]}
            items={[
              { mark: '✅', text: 'Confirmation of inspection of Medical and Auxiliary Vans' },
              { mark: '⚠️', text: 'Defects and deficiencies found, and remedial actions taken' },
            ]}
          />
          <p className="mt-4 text-[15px] leading-7">
            Medical Officers and Sr.DSO / DSO are responsible for ensuring compliance with the irregularities notified
            in these inspection reports.
          </p>
        </Rule>

        <Rule mark="605.6" lead="🩺" title="Inspection of Scale I & II Medical Equipment" color={colors[9]}>
          <Items
            color={colors[9]}
            items={[
              {
                mark: '👨‍⚕️',
                text: 'Divisional Chief Medical Superintendent:',
                lines: [
                  'The Divisional Medical Officer must inspect the Scale I equipment in the Medical Van at least once every 3 months.',
                ],
              },
              { mark: '🏥', text: 'The Scale II equipment at stations must be inspected at least once every 6 months.' },
              { mark: '🔧', text: 'All necessary actions should be taken to ensure equipment is up to standard and in good working order.' },
            ]}
          />
        </Rule>

        <Rule mark="605.7" lead="🚂" title="Trial Run of Medical Relief Train" color={colors[1]}>
          <Items
            color={colors[1]}
            items={[
              {
                mark: '🛠️',
                text: 'Mechanical & Electrical Departments: Responsible for proper maintenance of all mechanical and electrical fittings in the Medical and Auxiliary Vans.',
              },
              {
                mark: '🧰',
                text: 'SSE (C&W): Must arrange a trial run of the Medical and Auxiliary Vans at least once every quarter on a passenger train to the nearest junction station, in consultation with the DMO. The van should be detached and brought back after the run.',
              },
              {
                mark: '🤝',
                text: 'This arrangement should be coordinated by the SSE (C&W) and Station Manager, in consultation with the control and the Divisional Chief Medical Superintendent.',
              },
            ]}
          />
          <div className="mt-4 flex items-start gap-3">
            <Badge mark="📝" color={colors[3]} />
            <p className="text-[15px] leading-7">
              Note: The Station Manager must immediately inform the concerned DMO about any movement of the Medical Van.
            </p>
          </div>
        </Rule>

        <Rule mark="605.8" lead="💧" title="Water Drums in Medical Relief Vans" color={colors[4]}>
          <Items
            color={colors[4]}
            items={[
              { mark: '🫗', text: 'Water drums in the Medical Van must always be filled to the brim by the SSE (C&W).' },
              { mark: '🧪', text: 'If the water is not already chlorinated, the Divisional Medical Officer should carry out chlorination.' },
              { mark: '🛡️', text: 'To prevent rusting, drums should always be kept filled to the brim.' },
            ]}
          />
        </Rule>
      </div>
    </div>
  )
}
