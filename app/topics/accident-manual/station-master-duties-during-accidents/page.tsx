import Link from 'next/link'

export const metadata = {
  title: 'Station Master Duties During Accidents | AOM Adda',
}

const heading = 'Station Master Duties During Accidents'

const colors = [
  'bg-sky-600',
  'bg-emerald-600',
  'bg-teal-600',
  'bg-amber-600',
  'bg-violet-600',
  'bg-rose-600',
  'bg-cyan-700',
  'bg-fuchsia-600',
  'bg-indigo-600',
  'bg-orange-600',
  'bg-lime-700',
  'bg-blue-700',
]

type Item = { mark: string; text: string; points?: Item[] }

const steps: Item[] = [
  {
    mark: '1',
    text: 'On a double line, immediately stop the trains proceeding into the affected block section in the opposite direction. If any train has already entered such block section, inform the crew and guard to immediately stop their train and tell them to proceed cautiously so as to stop short of any obstruction.',
  },
  {
    mark: '2',
    text: 'Report the accident to the Section Controller and to the Station Master at the other end of the block section.',
  },
  {
    mark: '3',
    text: 'Control to be advised regarding \u2013',
    points: [
      { mark: 'a', text: 'Time, and nature of accident.' },
      { mark: 'b', text: 'Brief description of accident.' },
      { mark: 'c', text: 'Medical Relief van required or not' },
      { mark: 'd', text: 'The need for ART with or without crane' },
      { mark: 'e', text: 'Adjacent lines clear or not.' },
      { mark: 'f', text: 'Number of coaches/wagons derailed, canted, capsized, etc.,' },
      { mark: 'g', text: 'Availability of road approach to the accident site,' },
    ],
  },
  {
    mark: '4',
    text: 'Station Masters of Stations where sirens are provided shall sound the sirens and arrange to move the Medical Relief Van / ART special trains as per the control orders.',
  },
  {
    mark: '5',
    text: 'Advise the section Traffic Inspector and the officials of other departments by quickest possible means.',
  },
  {
    mark: '6',
    text: 'Call for off-duty Station Masters and pointsmen for assistance in operations.',
  },
  {
    mark: '7',
    text: 'In case the accident occurs within station limits, the position of point knobs, signal knobs, route knobs, various readings of counters shall be kept intact till these are jointly recorded by the supervisors of Traffic, S&T and Engineering departments.',
  },
  {
    mark: '8',
    text: 'Keep the lines free at the station for receiving the un-affected coaches/wagons, MRV, ART, etc.,',
  },
  {
    mark: '9',
    text: 'He will arrange for the following assistance:',
    points: [
      {
        mark: 'a',
        text: 'Medical Assistance:',
        points: [
          {
            mark: 'i',
            text: "Assistance must be called for Ambulance service from the local Hospitals, Railway Hospitals and Health Units, Civil and Army Hospitals, St. John's Ambulance brigade, qualified first-aiders, fire fighting personnel, and other qualified medical personnel available on trains and at stations.",
          },
          {
            mark: 'ii',
            text: 'Injured passengers to be transported to the nearest hospitals, by the most expeditious means.',
          },
          {
            mark: 'iii',
            text: 'Arrange for the quick transport of A.R.M.E. Scale II equipment to the site of the accident.',
          },
          { mark: 'iv', text: 'Arrange adequate number of First Aid boxes and stretchers.' },
        ],
      },
      {
        mark: 'b',
        text: 'Refreshments to Passengers:',
        points: [
          { mark: 'i', text: 'Advise DCM / ACM for making available food and refreshments to stranded passengers.' },
          {
            mark: 'ii',
            text: 'Arrange for drinking water & beverages from VRR / NVRR and / or locally, free of cost to the affected passengers.',
          },
        ],
      },
      {
        mark: 'c',
        text: 'Transport Assistance:',
        points: [
          {
            mark: 'i',
            text: 'Arrangements shall be made to transport the injured on top priority by road or by a special train to the hospitals.',
          },
          {
            mark: 'ii',
            text: 'Stranded passengers to be transported from the accident spot by arranging transhipment either by train or by hiring Road vehicles.',
          },
          { mark: 'iii', text: 'Arrange for refund of fares as per the extant rules.' },
        ],
      },
      {
        mark: 'd',
        text: 'Security Assistance: Station Master shall advise officials of Government Railway Police, State Police and the Railway Protection force to provide security to the private and railway property at the site of the accident. The Station master will also lodge an FIR with the jurisdiction GRP Inspector in case sabotage is suspected for the accident.',
      },
      {
        mark: 'e',
        text: 'Communication Assistance:',
        points: [
          { mark: 'i', text: 'Information counters to be opened at important stations and at the accident site.' },
          {
            mark: 'ii',
            text: 'Information regarding the injured and dead shall be ascertained and given to the relatives whenever asked for.',
          },
          {
            mark: 'iii',
            text: 'Free Phone with STD facilities shall be made available to the affected passengers to convey their condition to their relatives from the site and stations.',
          },
        ],
      },
    ],
  },
  {
    mark: '10',
    text: 'Controlling SM must proceed to the site by the quickest means taking with him sufficient porters and other staff who can assist in the relief operations.',
  },
  {
    mark: '11',
    text: 'SM/SMR shall ensure securing of records in cabin and Station, such as Private number book, train signal register, line admission book, engine log book and speed charts from the loco and other relevant records. He shall also ensure sealing of slides, levers, knobs and relay rooms.',
  },
  {
    mark: '12',
    text: 'Take all necessary action as prescribed by the rules and instructions in force.',
  },
]

function Badge({ mark, color }: { mark: string; color: string }) {
  return (
    <span
      className={`mt-0.5 inline-flex h-7 min-w-7 shrink-0 items-center justify-center rounded-full px-2 text-xs font-bold text-white ${color}`}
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

export default function StationMasterDutiesDuringAccidentsPage() {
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
          <p className="rounded-xl bg-slate-50 px-4 py-3 text-[15px] leading-7">
            [The Station Masters on either side of the block section if the accident occurred in the mid-section or the
            station master of the station where the accident has occurred.]
          </p>
          <ol className="mt-5 space-y-4">
            {steps.map((step, index) => (
              <li key={step.mark} className="flex items-start gap-3">
                <Badge mark={step.mark} color={colors[index]} />
                <div>
                  <p className="text-[15px] leading-7">{step.text}</p>
                  {step.points ? <Items items={step.points} color={colors[index]} /> : null}
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <h2 className="text-xl font-bold text-sky-800">Controlling Station Master Duties</h2>

          <div className="mt-4 rounded-xl bg-slate-50 px-4 py-3">
            <h3 className="text-[15px] font-bold leading-7 text-emerald-800">Primary Responsibility</h3>
            <p className="mt-1 text-[15px] leading-7">
              The controlling Station Master must proceed to the site of the accident by the quickest means. He must take
              with him coolies, lamps, and any other equipment that he considers necessary.
            </p>
          </div>

          <h3 className="mt-5 text-[15px] font-bold leading-7 text-violet-800">Key Responsibilities</h3>
          <ol className="mt-3 space-y-3">
            {[
              { mark: '🚦', text: 'Regulating the traffic' },
              { mark: '🏥', text: 'Attending to the injured' },
              {
                mark: '📝',
                text: 'Making a note of all evidence which may prove useful in ascertaining the cause of the accident',
              },
              { mark: '🎯', text: 'Taking general charge of the situation' },
            ].map((item) => (
              <li key={item.text} className="flex items-start gap-3">
                <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-slate-100 text-base">
                  {item.mark}
                </span>
                <span className="text-[15px] leading-7">{item.text}</span>
              </li>
            ))}
          </ol>

          <div className="mt-5 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3">
            <h3 className="text-[15px] font-bold leading-7 text-amber-900">Duration of Responsibility</h3>
            <p className="mt-1 text-[15px] leading-7">
              Till relieved by a Traffic Inspector or Officer, he will be responsible for all the above duties.
            </p>
          </div>
        </section>
      </div>
    </div>
  )
}
