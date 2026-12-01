import Link from 'next/link'

export const metadata = {
  title: 'Types of Interlocking | AOM Adda',
}

const heading = 'Types of Interlocking'

const advantages = [
  'Increase in section capacity.',
  'Faster operation.',
  'User friendly operation.',
  'Fail safe technique',
  'Multiple mode operation.',
]

const significance = [
  'Reduces man power',
  'Centralised operation',
  'Multiple mode of operation',
  'Control cum indication panel',
  'Video display unit (P.C)',
  'CTC (Centralised Traffic Control)—permits remote control',
  'Significant reduction in traffic block time',
  'Easier & simple operation',
]

export default function TypesOfInterlockingPage() {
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
          <h2 className="text-lg font-bold text-sky-800">Mechanical Interlocking:</h2>
          <div className="mt-3 space-y-3 text-[15px] leading-7">
            <p>
              The era of interlocking started with mechanical frames. In mechanical signaling, since the functions are
              operated by levers, the relationship that should exist between the functions can be transferred to exist
              between the levers. To ensure that the signal can be taken &apos;OFF&apos; only after the point is
              correctly set, we can arrange the interlocking between the signal lever and point lever to be such that
              the signal lever can be reversed only after the point lever is in the correct position, viz.
              &apos;Normal&apos; or &apos;Reverse&apos;, as the case may be.
            </p>
            <p>
              As the size of yards & train movements increased, size of lever frames also increased. These lever frames
              not only increased in size occupying more space but also required intensive maintenance.
            </p>
          </div>
        </section>

        <section className="mt-6 rounded-2xl border border-slate-200 bg-white px-5 py-5 shadow-sm sm:px-6">
          <h2 className="text-lg font-bold text-emerald-800">Panel Interlocking:</h2>
          <p className="mt-3 text-[15px] leading-7">
            With the advent of Electro-mechanical relays, lever frames gave way to relay interlocking based
            installations. This development resulted in relatively faster operation, failsafe operation and reduced
            size of buildings required for housing of interlocking installations. With further increase in traffic and
            expansion of railway network, panel Interlocking installations were commissioned.
          </p>
        </section>

        <section className="mt-6 rounded-2xl border border-slate-200 bg-white px-5 py-5 shadow-sm sm:px-6">
          <h2 className="text-lg font-bold text-amber-800">Route Relay Interlocking:</h2>
          <p className="mt-3 text-[15px] leading-7">
            Route Relay interlocking is same as Panel Interlocking with Electro Mechanical Relays doing the
            Interlocking except that it can be employed for big yards. the interlocking is done between one route and
            another route. Another Important feature in terms of operating point of view is that the SM has to only
            press two buttons, Signal button & Route Button (entry-exit system). He doesn&apos;t have to individually
            operate the points to the required position.
          </p>
        </section>

        <section className="mt-6 rounded-2xl border border-slate-200 bg-white px-5 py-5 shadow-sm sm:px-6">
          <h2 className="text-lg font-bold text-indigo-800">Solid State Interlocking (SSI):</h2>
          <div className="mt-3 space-y-3 text-[15px] leading-7">
            <p>
              Computer based interlocking uses thousands of Electro-mechanical relays requiring complex wiring and
              Inter-connections. The wiring diagrams for such installations run into hundreds of sheets. Individual
              relays, wiring and interconnections along with thousands of shouldered joints are required to be
              physically examined and certified. This exercise requires traffic blocks of long durations and large
              manpower to manage the traffic during blocks.
            </p>
            <p>
              Even for small yard re-modelling like addition of a loop line, all the above activities are required to
              be redone. Therefore, the advantages of relay based interlocking installations are being nullified. The
              SSI system occupies considerably less space, consumes less power, is more reliable and is easy to install
              and maintain. Also, initial commissioning & changes due to yard re-modeling can be carried out in
              negligible time requiring skeleton manpower for traffic management during the blocks. Unlike PI or RRI,
              Microprocessors (IC&apos;S) are doing the Interlocking based on pre determined logic circuits.
            </p>
          </div>
        </section>

        <section className="mt-6 rounded-2xl border border-slate-200 bg-white px-5 py-5 shadow-sm sm:px-6">
          <h2 className="text-lg font-bold text-violet-800">Advantages of SSI:</h2>
          <ul className="mt-3 space-y-2">
            {advantages.map((item) => (
              <li
                key={item}
                className="flex gap-3 rounded-xl border border-violet-100 bg-violet-50/70 px-3 py-2.5"
              >
                <span className="mt-2.5 h-2.5 w-2.5 shrink-0 rounded-full bg-violet-600" />
                <span className="text-[15px] leading-7">{item}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-6 rounded-2xl border border-slate-200 bg-white px-5 py-5 shadow-sm sm:px-6">
          <h2 className="text-lg font-bold text-rose-800">Significance of SSI for operating staff:</h2>
          <ul className="mt-3 space-y-2">
            {significance.map((item) => (
              <li key={item} className="flex gap-3 rounded-xl border border-rose-100 bg-rose-50/70 px-3 py-2.5">
                <span className="mt-2.5 h-2.5 w-2.5 shrink-0 rounded-full bg-rose-600" />
                <span className="text-[15px] leading-7">{item}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  )
}
