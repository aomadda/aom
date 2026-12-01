import Link from 'next/link'

export const metadata = {
  title: 'Types of Inspections | AOM Adda',
}

const heading = 'Types of Inspections'

const intro = 'The following inspections have to be carried out by operating and safety officials:-'

const inspections: { title: string; paragraphs: string[]; tone: string }[] = [
  {
    title: 'Regular Inspection (six monthly) -',
    tone: 'text-sky-800',
    paragraphs: [
      'Each station on the division must be inspected in detail at least once every six months (i.e., January to June and July to December), covering all aspects of safety, operations, allied matters, and staff matters.',
      'Inspections shall be carried out by officials such as Sr.DOM, DOM, Sr.DSO, DSO, AOM, ARM, SS, SM, DTI, and TI, among others.',
      'Minor stations are to be inspected by the concerned TI, whereas the DRM nominates important stations (especially those with SS/SM in a grade equal to or higher than that of the section TI) to be inspected by nominated officers.',
      'Each officer will be allotted at least two such important stations for inspection.',
      'The concerned officials shall also spend the night at the station during their inspection.',
      'Regular inspections must always be comprehensive in nature.',
    ],
  },
  {
    title: 'Safety Inspections (monthly) –',
    tone: 'text-emerald-800',
    paragraphs: [
      'Safety inspections are designed to be preventive, aiming to detect short-cut methods and unsafe practices among train passing, running, and maintenance staff.',
      'Any irregularities noticed during the inspection must be personally brought to the notice of the Station Master, and remedial measures should be initiated promptly.',
      'In the case of any serious irregularity, inspecting officials must immediately inform the Sr.DSO/DSO or Sr.DOM/DOM concerned, either personally or telephonically, in addition to making a written report.',
    ],
  },
  {
    title: 'Surprise Inspection (Monthly)',
    tone: 'text-amber-800',
    paragraphs: [
      'Such inspections must have an element of surprise.',
      'Officers and Inspectors may inspect a station either while passing through it, during short time at their disposal, or when they want to check some aspect at the station without prior notice.',
      'Apart from any special aspect, they intend to check; they must also observe and take note of irregularities, deficiencies, or good work being done which may come to their notice.',
      'They may check as many items as time permits.',
      'Minimum 6 such inspections in a month shall be conducted by the sectional TI.',
      "In the automatic signalling territory, besides surprise inspections, ambush checks should also be conducted to check whether the Loco pilots / Motormen are observing the rules regarding passing of automatic signal at 'ON' position etc.",
      "Similarly, loco pilots' whistling at whistle boards on approach of LC gates also needs to be checked.",
    ],
  },
  {
    title: 'Night Inspection (fortnightly) –',
    tone: 'text-indigo-800',
    paragraphs: [
      'Night inspection must be carried out by the Officers and Supervisors frequently to appreciate the working conditions as well as to detect the irregularities.',
      'Surprise night inspection may be carried out between 00 hrs. to 4 hrs. because during this period, the staff is likely to be lethargic and negligent in duties.',
      'Similarly, instances of staff sleeping on duty, dim signal lamps and indicators, unauthorised absence from duty and many other irregularities, unsafe and undesirable practices may come to notice between 00 hrs. to 4 hrs.',
      'Frequent night inspections are a must and SS/SM must conduct surprise night inspections fortnightly of their station between 00 to 4 hrs. and take remedial measures to rectify the irregularities and deficiencies noticed.',
    ],
  },
  {
    title: 'Level Crossing Inspections –',
    tone: 'text-rose-800',
    paragraphs: [
      "Level crossing gates should be inspected in detail with a view to ensure safety of rail and road traffic, availability of safety equipments, knowledge of Gatemen regarding rules pertaining to his duties and loco pilot's whistling while passing the LC gates.",
    ],
  },
  {
    title: 'Surprise Inspection by Road –',
    tone: 'text-violet-800',
    paragraphs: [
      'These inspections have an element of surprise in them. To create a sense of alertness amongst the staff the road inspection should be carried out without informing anybody.',
    ],
  },
  {
    title: 'Footplate Inspections –',
    tone: 'text-teal-800',
    paragraphs: [
      'Footplate Inspections are carried out by travelling on the engine of running trains. These afford an opportunity to the inspecting official to observe and check certain aspect of working on the engine, along the track and at the stations which can not be checked otherwise. To achieve the purpose for which footplate inspections are carried out, it is essential that these are done by day and by night, in clear weather and when the visibility is poor due to thick, foggy or tempestuous weather.',
    ],
  },
  {
    title: 'Joint Footplate Inspections –',
    tone: 'text-cyan-800',
    paragraphs: [
      "These are carried out jointly with officials of Mechanical, Electrical (Running), Permanent Way and Signalling branches e.g checking the visibility of the signals, their locations, operations, lighting up, speed restrictions and caution boards rail wheel interaction and loco pilots' and assistant loco pilots' operating behaviour.",
    ],
  },
  {
    title: 'Surprise Speed checks –',
    tone: 'text-orange-800',
    paragraphs: [
      'In order to ensure the maximum permissible speed are not exceeded, permanent and temporary speed restrictions are correctly observed and limits of speed over turnouts and facing points are observed, surprise speed checks should be conducted as per schedule.',
    ],
  },
  {
    title: 'Running Rooms Inspections –',
    tone: 'text-fuchsia-800',
    paragraphs: [
      'During regular, safety, surprise and night inspections opportunity should also be taken to inspect running rooms to ensure that running staff are able to get proper food and resting facilities. Running rooms should also be jointly inspected by the team of officers as nominated and prescribed.',
    ],
  },
  {
    title: 'Ambush checks –',
    tone: 'text-lime-800',
    paragraphs: [
      "It is essential to ensure rigid observation of rules when automatic stop signals are passed in 'ON' position. The inspecting officials should carry out ambush checks with the help of signalling officials who will arrange to put an automatic stop signal to 'ON' position. Such checks should be arranged in consultation with Sr.DOM/DOM.",
    ],
  },
  {
    title: 'Running Trains Inspections –',
    tone: 'text-blue-800',
    paragraphs: [
      'Whenever an operating officer or an inspector is travelling by a train on duty, he must pay special attention in observing the performance of duties by Guards, Loco pilots, Station staff, Gatemen and others.',
    ],
  },
  {
    title: 'Loco shed inspections –',
    tone: 'text-sky-800',
    paragraphs: ['One loco shed shall be inspected once in 3 months individually as well as jointly.'],
  },
  {
    title: 'C & W Depots inspections –',
    tone: 'text-emerald-800',
    paragraphs: ['Each C & W depot shall be inspected once in 3 months individually as well as jointly.'],
  },
  {
    title: 'Accident Relief / Medical Equipment Scale I (ARME) –',
    tone: 'text-amber-800',
    paragraphs: ['Each Medical Van shall be inspected once in 3 months (see Accident Manual).'],
  },
  {
    title: 'Accident Relief Train (ART) -',
    tone: 'text-rose-800',
    paragraphs: ['Each Break down train shall be inspected once in 3 months (see Accident Manual).'],
  },
]

export default function TypesOfInspectionsPage() {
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

        <p className="mt-6 text-[15px] leading-7">{intro}</p>

        <div className="mt-4 space-y-4">
          {inspections.map((item) => (
            <section
              key={item.title}
              className="rounded-2xl border border-slate-200 bg-white px-5 py-5 shadow-sm sm:px-6"
            >
              <h2 className={`text-lg font-bold leading-7 ${item.tone}`}>{item.title}</h2>
              <div className="mt-3 space-y-3">
                {item.paragraphs.map((paragraph) => (
                  <p key={paragraph} className="text-[15px] leading-7">
                    {paragraph}
                  </p>
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
    </div>
  )
}
