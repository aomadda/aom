import Link from 'next/link'

export const metadata = {
  title: 'Media Management at Accident Site | AOM Adda',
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

type Item = { mark: string; text: string; points?: Item[] }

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
            {item.points ? <Items items={item.points} color={color} /> : null}
          </div>
        </li>
      ))}
    </ol>
  )
}

const opening: Item[] = [
  {
    mark: '📺',
    text: 'Electronic media often reports train accidents before details reach Divisional or Central Control, due to rapid information dissemination.',
  },
  {
    mark: '👤',
    text: 'Only the DRM or the senior-most official at the disaster/accident site should act as the Chief Spokesperson.',
  },
  {
    mark: '📝',
    text: 'First-hand information provided to the media must be as accurate as possible for effective communication.',
  },
]

const cproDuties: Item[] = [
  { mark: 'a', text: 'On getting the information, proceed to the Emergency Control Room.' },
  { mark: 'b', text: 'Collect the details on real time basis from the Emergency Control.' },
  {
    mark: 'c',
    text: 'Only the reliable details as confirmed by the site Manager is to be given to the Print / Visual Media.',
  },
]

const objectives: Item[] = [
  { mark: '📢', text: 'To provide the public with factual and timely information.' },
  { mark: '🌟', text: 'To foster a positive public opinion.' },
  { mark: '🤝', text: 'To build and maintain a healthy relationship with the media.' },
]

const protocols: Item[] = [
  {
    mark: '📞',
    text: 'Any accident must be reported by Central Control to the Public Relations Branch, ensuring that the CPRO/PRO is informed of all available details.',
  },
  {
    mark: '🏢',
    text: 'Depending on the seriousness of the situation, the CPRO or their representative will immediately position themselves in the Central Control.',
  },
  {
    mark: '🚗',
    text: 'The CPRO or their representative shall proceed to the accident site, when required, to take charge of public relations work at the location.',
  },
  {
    mark: '🔎',
    text: 'Meanwhile, the PR Official at Central Control will gather further details from the site for media updates.',
  },
  {
    mark: '📝',
    text: 'Upon arrival at the accident site, the Public Relations Officer will collect factual information from the Officer-in-Charge and relay it to both the media at the site and the PR representative in Control, establishing a real-time communication channel to keep the media informed.',
  },
  {
    mark: '✔️',
    text: "The Railway's goal is to ensure that only factually correct and confirmed information is shared with the media. For this, the following measures are enforced:",
    points: [
      { mark: '🚫', text: 'Unconfirmed news or information without a proper source must not be relayed to the media.' },
      {
        mark: '🗣️',
        text: 'Only the PR representative stationed at Control or at the site is authorized to relay information to the media.',
      },
      {
        mark: '❌',
        text: 'No Railway personnel shall express criticism, opinions, or personal views about the accident at any time.',
      },
      {
        mark: '👔',
        text: 'Only the General Manager, CPRO, DRM, or an Officer authorized by the General Manager is permitted to interact with or give interviews to the media.',
      },
    ],
  },
]

const mediaInfo: Item[] = [
  {
    mark: '📍',
    text: 'Nature of the accident: Place, exact location, time, Train No., and names of the deceased and injured passengers.',
  },
  {
    mark: '🚑',
    text: 'Immediate relief: Steps taken by Railways to provide medical attention, food, travel facilities for stranded passengers, and communication facilities such as cell phones and STD phones.',
  },
  { mark: '🏥', text: 'Hospitals: Names of hospitals where the injured are being treated.' },
  {
    mark: '🤝',
    text: 'Support for families: Facilities offered to the kith and kin of the victims, including payment of ex-gratia.',
  },
  {
    mark: '🛎️',
    text: 'Assistance booths: Details of passenger assistance booths, telephone/fax numbers, and email addresses.',
  },
  { mark: '🔀', text: 'Train arrangements: Diversion of trains, road bridging, re-routing, etc.' },
  { mark: '⏳', text: 'Restoration: Probable time and details of restoration.' },
  {
    mark: '⚖️',
    text: 'Cause of accident: Prima-facie cause will be shared with the press only with the approval of DRM/GM.',
  },
]

const siteNeeds: Item[] = [
  {
    mark: '🎤',
    text: 'Media Coordination: The Public Relations (PR) and Commercial Departments are responsible for managing all media requirements at the accident site.',
  },
  {
    mark: '🚗',
    text: 'Convenience & Conveyance: PR personnel, with support from Commercial representatives, must ensure the convenience and transportation of media personnel. Media should be guided to hospitals where the injured are being treated.',
  },
  {
    mark: '📋',
    text: 'Passenger Information: The Commercial Department must promptly provide the PR Official (at Control/onsite) with the list of passengers on the affected train, as well as the names of the deceased and injured, using the fastest possible means.',
  },
]

const pressAdvice: Item[] = [
  {
    mark: '🗂️',
    text: 'Divisional Press Notification: Divisional Railway Managers of Vijayawada, Guntakal, Guntur, and Nanded Divisions, in consultation with the Chief Public Relations Officer (CPRO), must send brief details of serious accidents to the nearest news agencies and local newspapers.',
  },
  {
    mark: '📢',
    text: 'CPRO Notification: For Secunderabad and Hyderabad divisions, the CPRO alone will issue press notifications about serious accidents.',
  },
]

const essentialInfo: Item[] = [
  { mark: '⏰', text: 'Time, date, and location of the accident' },
  { mark: '🚄', text: 'Nature of the incident (e.g., train collision, derailment, passenger or goods train)' },
  { mark: '🧑‍🤝‍🧑', text: 'Names and addresses of the injured and deceased, with seriousness of injuries' },
  { mark: '🚦', text: 'Whether traffic is interrupted or maintained by transshipment' },
  { mark: '🔄', text: 'Nature of transshipment (if arranged)' },
  { mark: '⏳', text: 'Expected time for restoration of normal services' },
  {
    mark: '⚠️',
    text: 'Trivial injuries should not be reported to the press, but must be communicated to the Railway Board',
  },
]

const messages: Item[] = [
  {
    mark: '🆔',
    text: 'All messages prefixed with XXR must be sent immediately to the Railway Board, C.C.R.S, C.R.S., and General Manager (T).',
  },
  {
    mark: '⚡',
    text: 'The first message should be dispatched quickly so that the press receives the news first from the Railway.',
  },
  { mark: '➕', text: 'A second message with injury details should follow as soon as possible.' },
  {
    mark: '📞',
    text: 'The Railway Board must be kept informed of restoration progress through frequent messages or telephone updates.',
  },
  {
    mark: '📰',
    text: 'While daily updates to news agencies are not required, significant progress towards restoration should be communicated as needed.',
  },
  { mark: '📋', text: 'The Divisional Safety Officer must collect daily updates from the Engineer-in-charge.' },
]

export default function MediaManagementAtAccidentSitePage() {
  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10 text-slate-800 sm:px-6">
      <div className="mx-auto max-w-4xl">
        <Link href="/topics/accident-manual" className="text-sm font-semibold text-sky-700 hover:text-sky-800">
          Accident Manual
        </Link>

        <header className="mt-4 rounded-2xl bg-linear-to-r from-violet-600 via-fuchsia-600 to-rose-500 px-6 py-7 shadow-md sm:px-8">
          <h1 className="text-2xl font-bold leading-snug text-white sm:text-3xl">Media Management at Accident Site</h1>
        </header>

        <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <div className="flex items-start gap-3">
            <Badge mark="📺" color={colors[0]} />
            <div className="min-w-0">
              <p className="text-[15px] font-semibold leading-7 text-slate-900">Electronic Media Reporting</p>
              <Items items={opening} color={colors[1]} />
            </div>
          </div>
        </section>

        <section className="mt-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <div className="flex items-start gap-3">
            <Badge mark="👨‍💼" color={colors[2]} />
            <div className="min-w-0">
              <div className="flex items-start gap-3">
                <Badge mark="704.1" color={colors[2]} />
                <p className="text-[15px] font-semibold leading-7 text-slate-900">Duties of CPRO / PRO</p>
              </div>
              <Items items={cproDuties} color={colors[2]} />
            </div>
          </div>
        </section>

        <section className="mt-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <div className="flex items-start gap-3">
            <Badge mark="📰" color={colors[3]} />
            <div className="min-w-0">
              <div className="flex items-start gap-3">
                <Badge mark="704.2" color={colors[3]} />
                <p className="text-[15px] font-semibold leading-7 text-slate-900">Objectives of Media Management Plan</p>
              </div>
              <Items items={objectives} color={colors[3]} />
              <p className="mt-4 text-[15px] font-semibold leading-7 text-violet-800">Key Actions & Protocols</p>
              <Items items={protocols} color={colors[4]} />
            </div>
          </div>
        </section>

        <section className="mt-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <div className="flex items-start gap-3">
            <Badge mark="📰" color={colors[5]} />
            <div className="min-w-0">
              <p className="text-[15px] font-semibold leading-7 text-slate-900">Information to be Provided to the Media</p>
              <Items items={mediaInfo} color={colors[5]} />
            </div>
          </div>
        </section>

        <section className="mt-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <div className="flex items-start gap-3">
            <Badge mark="📰" color={colors[6]} />
            <div className="min-w-0">
              <div className="flex items-start gap-3">
                <Badge mark="704.3" color={colors[6]} />
                <p className="text-[15px] font-semibold leading-7 text-slate-900">Media Needs at Accident Site</p>
              </div>
              <Items items={siteNeeds} color={colors[6]} />
            </div>
          </div>
        </section>

        <section className="mt-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <div className="flex items-start gap-3">
            <Badge mark="🗞️" color={colors[7]} />
            <div className="min-w-0">
              <div className="flex items-start gap-3">
                <Badge mark="704.4" color={colors[7]} />
                <p className="text-[15px] font-semibold leading-7 text-slate-900">Advice to the Press</p>
              </div>
              <Items items={pressAdvice} color={colors[7]} />
              <p className="mt-4 text-[15px] font-semibold leading-7 text-orange-800">Essential Information to the Press:</p>
              <Items items={essentialInfo} color={colors[8]} />
              <Items
                color={colors[0]}
                items={[
                  {
                    mark: '📑',
                    text: 'Detailed Information: As soon as possible, obtain and provide full particulars of the number and names of passengers and railway employees killed, seriously injured, and slightly injured (minor injuries) to the same news agencies.',
                  },
                ]}
              />
              <p className="mt-4 text-[15px] font-semibold leading-7 text-rose-800">Message Communication:</p>
              <Items items={messages} color={colors[1]} />
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}
