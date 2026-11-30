import Link from 'next/link'

export const metadata = {
  title: 'WORKING OF TRAINS | AOM Adda',
}

const heading = 'WORKING OF TRAINS'

const general = [
  'No person shall drive a train unless he is in possession of a valid certificate of competency issued by an authorized officer.',
  'No Loco Pilot, Assistant Loco Pilot or loco pilot of any self propelled vehicle shall be booked to work a train or to drive a vehicle until he has learnt the road and shall give a declaration that he is fully acquainted with it.',
  'For this purpose he will be booked to work three round trips on each section including one during night before being put to work the train/vehicle independently.',
]

const examination = [
  'Each train shall be examined by competent person from the rolling stock/electrical maintenance department before being offered for passenger, goods/or any other service.',
  'The purpose of the examination is to ensure that all functions of the train and its constituent carriages/wagons etc are working correctly, particularly safety devices including brake systems, passenger alarm –etc to be listed by competent authority.',
  'The competent staff shall sign a certificate of safety test indicating duration of its validity.',
]

const classificationIntro =
  'Trains are either scheduled as shown in the Working Time Table or non scheduled trains and are run on the following account: -'

const trafficItems: [string, string][] = [
  ['(a)', 'Mail/ Express/ Passenger Trains'],
  ['(b)', 'Commuter trains EMU/DMU/for Suburban, regional passengers.'],
  ['(c)', 'Military Specials including troop trains.'],
  ['(b)', 'Parcel trains of carriage of coaching traffic only.'],
  ['(c)', 'Goods trains for movement of conventional freight cargo'],
  ['(d)', 'Container Trains'],
  ['(e)', 'Mixed trains carrying both passengers and freight'],
]

const engineeringItems: [string, string][] = [
  ['(a)', 'Material trains.'],
  ['(b)', 'Track maintenance trains like Tie Tamping Machines, Rail grinding trains PQRS, BCM, DGS etc.,'],
  ['(c)', 'Wiring Special / Tower wagons.'],
]

const miscellaneousItems: [string, string][] = [
  ['(a)', 'Staff shuttles.'],
  ['(b)', 'Water specials.'],
  ['(c)', "Workmen's specials."],
  ['(d)', 'Accident Relief Train (ARTs)'],
  ['(e)', 'Accident Relief Medical Equipment (ARMEs).'],
  ['(f)', 'Crane Specials.'],
]

const trainOrdering = [
  'Scheduled passenger trains do not require train ordering',
  'Train advice is necessary only when these are required to be cancelled, put back or there is any change in the schedule shown in the Public /Working Time Table.',
  'In case of unscheduled trains, train advice should be issued.',
  'Trains are ordered by CTNL in conjunction with the Power Control and or Lobby Supervisor.',
]

const preparationBullets = [
  'Loading of mails, booked luggage, and parcels',
  'Loading of linen',
  'Pantry car provisions',
  'Watering',
  'Cooling of AC coaches',
  'Display of reservation charts',
  'Deployment of train staff',
  'Attaching of locomotive',
]

function LetterList({ items }: { items: [string, string][] }) {
  return (
    <ul className="mt-3 space-y-2">
      {items.map(([letter, text]) => (
        <li key={`${letter}-${text}`} className="text-[15px] leading-7">
          <span className="font-semibold text-indigo-700">{letter}</span> {text}
        </li>
      ))}
    </ul>
  )
}

export default function WorkingOfTrainsPage() {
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
          <h2 className="text-lg font-bold text-teal-700">General</h2>
          <div className="mt-3 space-y-3">
            {general.map((paragraph) => (
              <p key={paragraph} className="text-[15px] leading-7">
                {paragraph}
              </p>
            ))}
          </div>
        </section>

        <section className="mt-4 rounded-2xl border border-slate-200 bg-white px-5 py-5 shadow-sm sm:px-6">
          <h2 className="text-lg font-bold text-emerald-700">Examination of Trains</h2>
          <div className="mt-3 space-y-3">
            {examination.map((paragraph) => (
              <p key={paragraph} className="text-[15px] leading-7">
                {paragraph}
              </p>
            ))}
          </div>
        </section>

        <section className="mt-4 rounded-2xl border border-slate-200 bg-white px-5 py-5 shadow-sm sm:px-6">
          <h2 className="text-lg font-bold text-indigo-700">Classification of Trains</h2>
          <p className="mt-3 text-[15px] leading-7">{classificationIntro}</p>

          <h3 className="mt-5 font-bold text-sky-700">Traffic Account:</h3>
          <LetterList items={trafficItems} />
          <p className="mt-3 text-[15px] leading-7">
            Other trains to include Exhibition Trains, Mobile Hospital on wheels etc.
          </p>

          <h3 className="mt-5 font-bold text-violet-700">Engineering Account</h3>
          <p className="mt-3 text-[15px] leading-7">
            <span className="font-semibold text-violet-700">1.</span> Ultrasonic and other track testing
            trains:
          </p>
          <LetterList items={engineeringItems} />

          <h3 className="mt-5 font-bold text-amber-700">Miscellaneous Account:</h3>
          <LetterList items={miscellaneousItems} />
        </section>

        <section className="mt-4 rounded-2xl border border-slate-200 bg-white px-5 py-5 shadow-sm sm:px-6">
          <h2 className="text-lg font-bold text-sky-700">Train Ordering</h2>
          <div className="mt-3 space-y-3">
            {trainOrdering.map((paragraph) => (
              <p key={paragraph} className="text-[15px] leading-7">
                {paragraph}
              </p>
            ))}
          </div>
        </section>

        <section className="mt-4 rounded-2xl border border-slate-200 bg-white px-5 py-5 shadow-sm sm:px-6">
          <h2 className="text-lg font-bold text-rose-700">Train Preparation</h2>
          <div className="mt-3 space-y-3 text-[15px] leading-7">
            <p>
              The time at which train is required to be in readiness in all respects for departure from the
              starting station will be laid down by the Divisional Railway Manager/SR.DOM.
            </p>
            <p>
              In case of passenger trains, the rake duly examined and fit in all respects with full compliment
              of coaches (at least to meet reservation requirements fully) should be placed on the platform
              well in time to allow all pre departure functions to be completed.
            </p>
            <p>These include-</p>
            <ul className="space-y-2">
              {preparationBullets.map((item) => (
                <li key={item} className="flex gap-3">
                  <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-rose-500" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p>
              To facilitate passengers boarding, generally an important long distance passenger train should be
              placed on the platform 30 minutes/15 minutes before its scheduled departure, depending upon the
              terminal layout.
            </p>
            <p>
              Every Loco pilot of a train while starting from the starting station must verify adequacy of
              brake power as certified in train examination document .In addition, he must conduct a
              &quot;feel test&quot; to ensure that train brakes respond to brake application. In case of
              failure, he will report to the control and bring his train to a stop as directed by the Control.
              The train shall move only after the defect has been rectified.
            </p>
          </div>
        </section>
      </div>
    </div>
  )
}
