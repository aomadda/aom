import Link from 'next/link'
import React from 'react'

export const metadata = {
  title: 'Brake Feel Test and Brake Power Test | AOM Adda',
}

const feelProcedure = [
  <>
    Conduct the test at approximately <strong className="font-semibold text-amber-800">15 km/h</strong>.
  </>,
  <>
    Reduce Brake Pipe (BP) pressure by <strong className="font-semibold text-amber-800">0.5 kg/cm²</strong> through
    A-9 and release.
  </>,
  <>Feel/observe the brake application.</>,
  <>
    The speed should fall <strong className="font-semibold text-amber-800">to approximately 10 km/h</strong>.
  </>,
]

const powerProcedure = [
  <>
    The resulting speeds should be observed by the time BP pressure returns to{' '}
    <strong className="font-semibold text-sky-800">5.0 kg/cm²</strong>.
  </>,
  <>
    Apply brakes through <strong className="font-semibold text-sky-800">A-9</strong> and release after a small
    pause.
  </>,
  <>
    Resume normal traction when the{' '}
    <strong className="font-semibold text-sky-800">
      AFI (Air Flow Indicator) returns to 0 or its previous reading
    </strong>
    .
  </>,
]

const safetyNotes = [
  <>
    <strong className="font-semibold text-emerald-800">ALP (Assistant Loco Pilot):</strong> Ensure both tests are
    conducted; remind, observe and confirm to LP (Loco Pilot).
  </>,
  <>Obey signal aspects throughout both tests.</>,
  <>
    <strong className="font-semibold text-emerald-800">Up Gradient:</strong> Follow divisional guidelines to avoid
    stalling.
  </>,
]

const testParameters = [
  ['Coaching', '60–70 km/h', '1.0 kg/cm²', '30–35 km/h'],
  ['Loaded Goods', '40–50 km/h', '1.0 kg/cm²', '20–25 km/h'],
  ['Empty Goods', '40–50 km/h', '0.5 kg/cm²', '20–25 km/h'],
]

const differences = [
  ['When', 'Immediately after starting', 'First block section / first opportunity'],
  ['Coaching train', '15 km/h', '60–70 km/h'],
  ['Loaded goods', '15 km/h', '40–50 km/h'],
  ['Empty goods', '15 km/h', '40–50 km/h'],
  [
    'BP reduction',
    '0.5 kg/cm²',
    '1.0 kg/cm² (coaching & loaded goods); 0.5 kg/cm² (empty goods)',
  ],
  ['Expected speed', '10 km/h', 'As per the above table'],
]

const abbreviations = [
  ['BP', 'Brake Pipe'],
  ['AFI', 'Air Flow Indicator'],
  ['A-9', 'Automatic Brake Valve'],
]

const stepColors = {
  amber: 'bg-amber-600',
  sky: 'bg-sky-600',
  emerald: 'bg-emerald-600',
}

function NumberedSteps({
  items,
  tone,
}: {
  items: React.ReactNode[]
  tone: keyof typeof stepColors
}) {
  return (
    <ol className="space-y-3">
      {items.map((item, index) => (
        <li key={index} className="flex items-start gap-2">
          <span
            className={`mt-0.5 inline-flex h-7 min-w-7 shrink-0 items-center justify-center rounded-full px-2 text-xs font-bold text-white ${stepColors[tone]}`}
          >
            {index + 1}
          </span>
          <p className="text-[15px] leading-7">{item}</p>
        </li>
      ))}
    </ol>
  )
}

const BrakeFeelTestAndBrakePowerTestPage = () => {
  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10 text-slate-800 sm:px-6">
      <div className="mx-auto max-w-4xl">
        <Link href="/topics/professional-subject" className="text-sm font-semibold text-sky-700 hover:text-sky-800">
          Professional subject
        </Link>

        <header className="mt-4 rounded-2xl bg-linear-to-r from-sky-600 via-indigo-600 to-violet-600 px-6 py-7 shadow-md sm:px-8">
          <h1 className="text-2xl font-bold leading-snug text-white sm:text-3xl">
            Brake Feel Test and Brake Power Test
          </h1>
        </header>

        <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <h2 className="text-[15px] font-semibold leading-7 text-amber-800">1. BRAKE FEEL TEST</h2>
          <p className="mt-3 text-[15px] leading-7">
            <strong className="font-semibold text-amber-800">When to conduct:</strong> Immediately after starting
            from the location where the crew took over.
          </p>
          <h3 className="mt-5 text-[15px] font-semibold leading-7 text-amber-800">Procedure</h3>
          <div className="mt-3">
            <NumberedSteps items={feelProcedure} tone="amber" />
          </div>
          <div className="mt-5 rounded-2xl border border-amber-200 bg-amber-50 px-4 py-4 text-center">
            <p className="text-sm font-semibold text-amber-800">Expected Speed Reduction:</p>
            <p className="mt-2 text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">15 km/h → 10 km/h</p>
          </div>
        </section>

        <section className="mt-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <h2 className="text-[15px] font-semibold leading-7 text-sky-800">2. BRAKE POWER TEST</h2>
          <p className="mt-3 text-[15px] leading-7">
            <strong className="font-semibold text-sky-800">When to conduct:</strong> In the{' '}
            <strong className="font-semibold text-sky-800">
              first block section or at the first available opportunity
            </strong>
            .
          </p>
          <h3 className="mt-5 text-[15px] font-semibold leading-7 text-sky-800">Test Parameters</h3>
          <div className="mt-3 overflow-x-auto rounded-xl border border-slate-200">
            <table className="w-full min-w-160 border-collapse text-left text-sm lg:min-w-full">
              <thead>
                <tr className="bg-linear-to-r from-amber-600 to-orange-600 text-white">
                  <th className="px-4 py-3 font-semibold">Type of Train</th>
                  <th className="px-4 py-3 text-right font-semibold">Test Speed</th>
                  <th className="px-4 py-3 text-right font-semibold">BP Drop</th>
                  <th className="px-4 py-3 text-right font-semibold">Resulting Speed</th>
                </tr>
              </thead>
              <tbody className="text-[15px] leading-7">
                {testParameters.map((row, index) => (
                  <tr key={row[0]} className={index % 2 === 1 ? 'bg-slate-50' : ''}>
                    <td className="px-4 py-3 font-medium text-sky-800">{row[0]}</td>
                    <td className="border-l border-slate-200 px-4 py-3 text-right">{row[1]}</td>
                    <td className="border-l border-slate-200 px-4 py-3 text-right">{row[2]}</td>
                    <td className="border-l border-slate-200 px-4 py-3 text-right">{row[3]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <h3 className="mt-5 text-[15px] font-semibold leading-7 text-sky-800">
            Procedure and Important Instructions
          </h3>
          <div className="mt-3">
            <NumberedSteps items={powerProcedure} tone="sky" />
          </div>
        </section>

        <section className="mt-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <h2 className="text-[15px] font-semibold leading-7 text-emerald-800">3. COMMON CREW & SAFETY NOTES</h2>
          <div className="mt-3">
            <NumberedSteps items={safetyNotes} tone="emerald" />
          </div>
          <h3 className="mt-5 text-[15px] font-semibold leading-7 text-emerald-800">Abbreviations</h3>
          <ul className="mt-3 grid gap-3 sm:grid-cols-3">
            {abbreviations.map(([short, full]) => (
              <li key={short} className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-[15px] leading-7">
                <strong className="font-semibold text-emerald-800">{short}</strong> = {full}
              </li>
            ))}
          </ul>
          <p className="mt-4 text-[15px] leading-7">
            <strong className="font-semibold text-emerald-800">Source:</strong> ACTM Vol. III (November 2022), Para
            30624.
          </p>
        </section>

        <section className="mt-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <h2 className="text-[15px] font-semibold leading-7 text-violet-800">
            Important Difference for Quick Revision
          </h2>
          <div className="mt-3 overflow-x-auto rounded-xl border border-slate-200">
            <table className="w-full min-w-160 border-collapse text-left text-sm lg:min-w-full">
              <thead>
                <tr className="bg-linear-to-r from-amber-600 to-orange-600 text-white">
                  <th className="px-4 py-3 font-semibold">Particulars</th>
                  <th className="px-4 py-3 font-semibold">Brake Feel Test</th>
                  <th className="px-4 py-3 font-semibold">Brake Power Test</th>
                </tr>
              </thead>
              <tbody className="text-[15px] leading-7">
                {differences.map((row, index) => (
                  <tr key={row[0]} className={`align-top ${index % 2 === 1 ? 'bg-slate-50' : ''}`}>
                    <td className="px-4 py-3 font-medium text-violet-800">{row[0]}</td>
                    <td className="border-l border-slate-200 px-4 py-3">{row[1]}</td>
                    <td className="border-l border-slate-200 px-4 py-3">{row[2]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </div>
  )
}

export default BrakeFeelTestAndBrakePowerTestPage
