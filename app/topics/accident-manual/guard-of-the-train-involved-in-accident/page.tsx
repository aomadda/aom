import Link from 'next/link'

export const metadata = {
  title: 'Guard of The Train Involved in Accident | AOM Adda',
}

const heading = 'Guard of The Train Involved in Accident'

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
]

const steps: { no: string; text: string; points?: { mark: string; text: string }[] }[] = [
  { no: '1', text: 'Note the time of accident.' },
  {
    no: '2',
    text: 'If the accident has occurred on a double line section, the Guard should immediately check if the adjoining line is fouling or not. If it is fouling, he should immediately exhibit red flag by day and flashing light by night towards the direction in which train is expected on the adjoining line. He will continue to exhibit the hand danger signal until the time the adjoining line is protected as per rules in force.',
  },
  {
    no: '3',
    text: 'Arrange to protect his train as per Rules in force, taking the assistance of any qualified staff, such as Assistant Guard, Assistant Loco Pilot, gangmen, gatemen etc.',
  },
  {
    no: '4',
    text: 'Make a quick survey of the accident site for casualties, injuries, if any, and for deciding the assistance required.',
  },
  {
    no: '5',
    text: 'Send the first information of accident to the control office and then to the nearest Station Master furnishing the following information, through mobile phone or portable telephone, or walkie-talkie or gate phone, etc.,',
    points: [
      { mark: 'a', text: 'Time of Accident,' },
      { mark: 'b', text: 'Kilometer etc.,' },
    ],
  },
  {
    no: '6',
    text: 'On the double line section a train passing on the other line should be stopped and the Loco Pilot and Guard given intimation about the accident if not already given vide para (5).',
  },
  {
    no: '7',
    text: 'Render first aid to any person injured, obtaining assistance of the railway staff, doctors and / or volunteers on the train, or near the site of accident; and transport the injured to the hospital by taking the help of 104/108 Ambulance service.',
  },
  {
    no: '8',
    text: 'He will also arrange for preservation of clues and evidence until a senior Railway official takes over charge.',
  },
  {
    no: '9',
    text: 'Remain in general charge till a senior Railway Official takes over charge. There after work as per the instructions of the senior official incharge of the accident.',
  },
]

function Badge({ mark, color }: { mark: string; color: string }) {
  return (
    <span
      className={`inline-flex h-7 min-w-7 shrink-0 items-center justify-center rounded-full px-2 text-xs font-bold text-white ${color}`}
    >
      {mark}
    </span>
  )
}

export default function GuardOfTheTrainInvolvedInAccidentPage() {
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
          <p className="text-[15px] leading-7">The duties are given in the sequence in which they have to be performed.</p>
          <p className="mt-3 text-[15px] leading-7">
            On occurrence of an accident to his train, the Guard of the train shall immediately:
          </p>
          <ol className="mt-5 space-y-4">
            {steps.map((step, index) => (
              <li key={step.no} className="flex items-start gap-3">
                <Badge mark={step.no} color={colors[index]} />
                <div>
                  <p className="text-[15px] leading-7">{step.text}</p>
                  {step.points ? (
                    <ol className="mt-2 space-y-2">
                      {step.points.map((point) => (
                        <li key={point.mark} className="flex items-start gap-2">
                          <Badge mark={point.mark} color={colors[index]} />
                          <span className="text-[15px] leading-7">{point.text}</span>
                        </li>
                      ))}
                    </ol>
                  ) : null}
                </div>
              </li>
            ))}
          </ol>
        </section>
      </div>
    </div>
  )
}
