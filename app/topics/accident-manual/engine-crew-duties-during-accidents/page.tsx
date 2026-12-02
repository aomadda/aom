import Link from 'next/link'

export const metadata = {
  title: 'Engine Crew Duties During Accidents | AOM Adda',
}

const heading = 'Engine Crew Duties During Accidents'

const colors = ['bg-sky-600', 'bg-emerald-600', 'bg-amber-600', 'bg-violet-600', 'bg-rose-600', 'bg-cyan-700']

const steps = [
  'Immediately switch on the Flasher Light. If flasher light is not working, exhibit hand danger signal so as to stop any train coming in the opposite direction on a double line section.',
  'Note the time of accident.',
  'Protect the adjacent line/lines/same line in accordance with rules in force.',
  'Take such technical precautions as may be necessary or as prescribed by special instructions to render the locomotive safe.',
  'Give information to Guards about the locomotive (derailed or not), condition of coaches/wagons immediately in rear of the loco and any other information relevant to the accident.',
  'Send Assistant Loco Pilot to assist the Guard in establishing contact with control office, relief and rescue operations.',
]

export default function EngineCrewDutiesDuringAccidentsPage() {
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
          <p className="text-[15px] leading-7">On occurrence of an accident to a train, its crew shall:</p>
          <ol className="mt-5 space-y-4">
            {steps.map((step, index) => (
              <li key={step} className="flex items-start gap-3">
                <span
                  className={`inline-flex h-7 min-w-7 shrink-0 items-center justify-center rounded-full px-2 text-xs font-bold text-white ${colors[index]}`}
                >
                  {index + 1}
                </span>
                <p className="text-[15px] leading-7">{step}</p>
              </li>
            ))}
          </ol>
        </section>
      </div>
    </div>
  )
}
