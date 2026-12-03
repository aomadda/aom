import Link from 'next/link'

export const metadata = {
  title: 'Head on Generation | AOM Adda',
}

function Badge({ mark, color }: { mark: string; color: string }) {
  return (
    <span
      className={`mt-0.5 inline-flex h-7 min-w-7 shrink-0 items-center justify-center rounded-full px-2 text-xs font-bold whitespace-nowrap text-white ${color}`}
    >
      {mark}
    </span>
  )
}

const steps = [
  'At originating station after attachment of locomotive to the train the HOG power & Control couplers between train & loco shall be coupled & locked by power car manning staff. The HOG couplers shall be coupled/uncoupled, only after ensuring that both pantos are in lowered condition. Permission shall be obtained from Shunter/LP before coupling/uncoupling.',
  'After coupling LP shall be informed by power car manning staff in writing that "HOG couplers have been fixed and locked and that the HOG can be switched ON"',
  'Only after ensuring that HOG couplers are connected & locked and on getting written confirmation from power car manning staff, Loco Pilot/Shunter shall raise the panto, close VCB and switch ON BLHO switch (spring loaded). LSHO lamp shall glow.',
  'Till the time the loco is connected and HOG is switched "ON", power car manning staff should ensure the power supply to coaches for pre-cooling etc is available through DG set.',
  'On availability of HOTEL load supply and after ensuring that the supply is stable, changeover to HOTEL load shall be affected by Power car manning staff.',
  'Power car manning staff shall continuously monitor the power supply from loco and ensure proper voltage is displayed in each phase in the control panel of power car.',
  'The power car manning staff to ensure availability of power supply to rake either from HOG or Generator. In case of any trouble in coupling or difficulty in extending HOG supply from loco, the train shall not be detained. The train shall be worked with power car.',
  'In case of loco/OHE failure, Loco Pilot shall inform to Guard, Guard in turn shall inform power car manning staff to switch over the supply from HOG to power car. Loco Pilot shall inform TLC within 05 minutes of such failure and TLC in turn will inform Electrical Control. Electric controller shall verify availability of power supply to the coaches.',
  'At destination or en-route station before disconnection of the HOG couplers, Loco Pilot shall switch OFF the BLHO switch and ensure that the LSHO lamp is not glowing. Loco Pilots shall also ensure that both panto are lowered.',
  'Power car manning staff shall disconnect the HOG couplers from locomotive, before detachment of loco at destination/en-route. Before disconnecting of HOG couplers power car manning staff shall take permission from Shunter/LP and ensure that both panto of the loco are lowered.',
  'Loco Pilot/Shunter shall ensure that all three HOG couplers are disconnected, before detaching the locomotive.',
  'Maintenance of power couplers and replacement in case of necessity and availability of adequate spare couplers should be ensured by respective SSE of coaching depot or SSE of ELS/Trip shed.',
  'Utilization of Hotel load (HOG) facility in nominated trains shall be ensured by both SSE/Coaching and SSE/Loco shed/trip shed by ensuring smooth functioning of associated circuit and components.',
]

const formatRows = [
  ['Depot:', 'Name of the depot'],
  ['Date:', 'Recording date'],
  ['Train No.:', 'Train number'],
  ['Running days:', 'Number of days'],
  ['Run time (hrs):', 'Total running hours'],
  ['Use on HOG:', 'HOG usage details'],
  ['Use on Dsl:', 'Diesel usage details'],
  ['Diesel consumption liters:', 'Fuel consumed'],
  ['Reason for Dsl:', 'Reason for diesel use'],
  ['Hrs running KWH generated:', 'HOG power generation'],
  ['Hrs KWH generated:', 'Total power generated'],
]

const specLabels = [
  'Length over Buffers',
  'Length Over Body',
  'Overall Width',
  'Height from RL',
  'Tare Weight',
  'Bogie Centres',
  'Wheel Base',
  'Max. Axle Load',
]

const coaches = [
  {
    mark: '1',
    title: 'LHB Non-AC Second class sleeper coach (Push Pull rake)',
    code: 'LWSCNPP',
    values: ['24000 mm', '23540 mm', '3240 mm', '1320 mm', '44.0 T', '14900 mm', '2560 mm', '16.25 T'],
    accommodation: ['80 to seat/sleep'],
  },
  {
    mark: '2',
    title: 'LHB Non-AC Second class GS coach (Push Pull rake)',
    code: 'LWSPP',
    values: ['24000 mm', '23540 mm', '3240 mm', '1320 mm', '43.4 T', '14900 mm', '2560 mm', '16.25 T'],
    accommodation: ['100 to seat'],
  },
  {
    mark: '3',
    title: 'LHB Non-AC Second class cum luggage & Brake van with compartment for Divyangjan passengers (Push Pull rake)',
    code: 'LSLRDPP',
    values: ['24000 mm', '23540 mm', '3240 mm', '1320 mm', '---', '14900 mm', '2560 mm', '16.25 T'],
    accommodation: [
      '• Other passengers to seat - 31',
      '• Divyangjan passengers/attendant to seat – 6',
      '• Divyangjan passengers/attendant to sleep – 2+2',
    ],
  },
]

export default function HeadOnGeneration() {
  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10 text-slate-800 sm:px-6">
      <div className="mx-auto max-w-4xl">
        <Link href="/topics/working-time-table" className="text-sm font-semibold text-teal-700 hover:text-teal-800">
          Working Time Table
        </Link>

        <header className="mt-4 rounded-2xl bg-linear-to-r from-teal-600 via-cyan-600 to-emerald-600 px-6 py-7 shadow-md sm:px-8">
          <h1 className="text-2xl font-bold leading-snug text-white sm:text-3xl">Head on Generation</h1>
        </header>

        <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <h2 className="text-[15px] font-semibold leading-7 text-slate-900">Introduction</h2>
          <p className="mt-3 text-[15px] leading-7">
            All trains running on EOG are provided with power car for feeding lights, fan, air-conditioning and other
            auxiliary loads. As such power cars are adequate to cater for entire load of the rakes. 750 Volts power from
            HOG facility availability in 3-phase locomotives is being used in select trains for feeding light/fan/AC and
            other auxiliary loads of coach as an alternative. This facility will progressively be extended to more number
            of trains as HOG loco population increases.
          </p>
          <p className="mt-3 text-[15px] leading-7">
            While providing power from HOG facility of loco, the DG sets in power car remain on standby and can be taken
            on load in the event of HOG power from loco not being available for any reason.
          </p>
          <p className="mt-3 text-[15px] leading-7">
            In order to streamline use of power from HOG following procedure shall be adopted.
          </p>
        </section>

        <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <h2 className="text-[15px] font-semibold leading-7 text-slate-900">Operating Procedure</h2>
          <ol className="mt-4 space-y-4">
            {steps.map((step, index) => (
              <li key={index} className="flex items-start gap-3">
                <Badge mark={String(index + 1)} color="bg-teal-700" />
                <p className="text-[15px] leading-7">{step}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <h2 className="text-[15px] font-semibold leading-7 text-slate-900">Monitoring and Reporting</h2>
          <p className="mt-3 text-[15px] leading-7">
            For monitoring purpose details in enclosed format be recorded by SSE/Coaching at the end of each return trip
            of rake of each nominated train. These details to be monitored by respective divisional officers for
            effective utilization.
          </p>
          <p className="mt-3 text-[15px] leading-7">
            Weekly report on utilization of HOG (i.e. % of KWH generated through HOG and % of KWH generated through Dsl)
            for each nominated trains be sent to CESE and CELE on every Friday.
          </p>
          <h3 className="mt-5 text-[15px] font-semibold leading-7 text-teal-800">Recording Format:</h3>
          <div className="mt-3 space-y-2">
            {formatRows.map(([label, value]) => (
              <div key={label} className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3">
                <p className="text-[15px] font-semibold leading-7 text-slate-900">{label}</p>
                <p className="text-[15px] leading-7">{value}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-6 rounded-2xl border border-amber-200 bg-amber-50 p-5 shadow-sm sm:p-6">
          <h2 className="text-[15px] font-semibold leading-7 text-amber-950">Important Notes</h2>
          <p className="mt-3 text-[15px] leading-7">
            The responsibility of supplying power to train entirely rests on power car staff deputed there with. Supply
            of HOG power of loco is only an alternative to save Diesel fuel consumption. In case of unforeseen tripping
            of loco/detachment of HOG powered loco in en-route, the power car staff shall immediately switch over from
            HOG to Diesel engine and ensure uninterrupted supply to all coaches.
          </p>
          <p className="mt-3 text-[15px] leading-7">Any punctuality loss may be booked on &quot;Electrical Account&quot;.</p>
        </section>

        <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <h2 className="text-[15px] font-semibold leading-7 text-slate-900">Leading dimensions of PUSH–PULL Train</h2>
          <p className="mt-3 text-[15px] leading-7">
            (Non AC LHB train with a rake comprising of maximum 22 (HOG/EOG) variant coaches with single WAP5/WAP7
            Locomotive at front of rake and same Locomotive at rear of rake)
          </p>
          <div className="mt-4 space-y-4">
            {coaches.map((coach) => (
              <article key={coach.code} className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                <div className="flex items-start gap-3">
                  <Badge mark={coach.mark} color="bg-sky-700" />
                  <div className="min-w-0">
                    <p className="text-[15px] font-semibold leading-7 text-slate-900">{coach.title}</p>
                    <p className="mt-1 text-[15px] leading-7">Code: {coach.code}</p>
                  </div>
                </div>
                <div className="mt-3 space-y-2">
                  {specLabels.map((label, index) => (
                    <div key={label} className="flex flex-wrap items-baseline justify-between gap-2 rounded-lg bg-white px-3 py-2">
                      <p className="text-[15px] leading-7">{label}</p>
                      <p className="text-[15px] font-semibold leading-7 text-teal-800">{coach.values[index]}</p>
                    </div>
                  ))}
                  <div className="rounded-lg bg-white px-3 py-2">
                    <p className="text-[15px] font-semibold leading-7">Accommodation</p>
                    {coach.accommodation.map((line) => (
                      <p key={line} className="text-[15px] leading-7">
                        {line}
                      </p>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>
    </div>
  )
}
