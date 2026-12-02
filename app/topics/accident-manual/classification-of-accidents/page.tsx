import type { ReactNode } from 'react'
import Link from 'next/link'
import ClassificationCodeTable from './ClassificationCodeTable'

export const metadata = {
  title: 'Classification of Accidents | AOM Adda',
}

const heading = 'Classification of Accidents'

const heads = [
  { text: 'Train Accidents.', color: 'bg-sky-600' },
  { text: 'Yard Accidents', color: 'bg-emerald-600' },
  { text: 'Indicative Accidents', color: 'bg-amber-600' },
  { text: 'Equipment Failures', color: 'bg-violet-600' },
  { text: 'Unusual Incidents', color: 'bg-rose-600' },
]

const divisions = [
  {
    title: 'Consequential train accidents',
    text: 'Events such as collisions, derailments, train fires, or other disasters which directly lead to serious outcomes.',
    color: 'bg-sky-600',
  },
  {
    title: 'Other train accidents',
    text: 'Incidents involving trains not included above, such as slight derailments, non-serious collisions, or minor events during train movement.',
    color: 'bg-emerald-600',
  },
]

const repercussions = [
  { title: 'Loss of Human Life', text: 'Such as casualties resulting from the accident.', color: 'bg-rose-600' },
  { title: 'Human Injury', text: 'Including grievous or serious injuries to persons.', color: 'bg-orange-600' },
  { title: 'Loss to Railway Property', text: 'Significant damage or destruction of railway assets.', color: 'bg-amber-600' },
  {
    title: 'Interruption to Rail Traffic',
    text: 'Causing major disruption or suspension of train operations.',
    color: 'bg-violet-600',
  },
]

const consequentialClasses = [
  { no: '1', name: 'Collision', code: 'A 1 to A 4', color: 'bg-sky-600' },
  { no: '2', name: 'Fire', code: 'B 1 to B 4', color: 'bg-rose-600' },
  { no: '3', name: 'Level Crossing', code: 'C 1 to C 4', color: 'bg-amber-600' },
  { no: '4', name: 'Derailment', code: 'D 1 to D 4', color: 'bg-emerald-600' },
  { no: '5', name: 'Miscellaneous', code: 'E 1', color: 'bg-violet-600' },
]

const collisionIncludes = [
  { mark: '🔴', text: 'Head-on collision' },
  { mark: '🟠', text: 'Rear collision' },
  { mark: '🟡', text: 'Side collision' },
]

const indicativeCases = [
  { mark: 'a', title: 'Averted collision', note: '(Classification \u2013 F)', color: 'bg-sky-600' },
  { mark: 'b', title: 'Breach of block rules', note: '(Classification \u2013 G)', color: 'bg-emerald-600' },
  { mark: 'c', title: 'Train passing signal at danger', note: '(Classification \u2013 H)', color: 'bg-amber-600' },
]

const blockBreaches = [
  {
    mark: 'a',
    title: 'No authority to proceed:',
    text: 'When a train enters a block section without any authority to proceed.',
    color: 'bg-sky-600',
  },
  {
    mark: 'b',
    title: 'Improper authority:',
    text: 'When a train enters a block section with an improper authority to proceed.',
    color: 'bg-emerald-600',
  },
  {
    mark: 'c',
    title: 'Blocked line reception:',
    text: 'When a train is received on a blocked line but not constituting an averted collision.',
    color: 'bg-amber-600',
  },
  {
    mark: 'd',
    title: 'Wrong line entry:',
    text: 'When a train enters or is received on a wrong line at a station or when a train enters catch/slip siding or sand hump.',
    color: 'bg-violet-600',
  },
]

const equipmentFailures = [
  {
    title: 'Locomotive and rolling stock',
    text: 'Failure of locomotive and rolling stock \u2013 Class J.',
    color: 'bg-sky-600',
  },
  { title: 'Permanent Way', text: 'Failure of Permanent Way \u2013 Class K.', color: 'bg-emerald-600' },
  { title: 'Electrical Equipment', text: 'Failure of Electrical Equipment \u2013 Class L.', color: 'bg-amber-600' },
  {
    title: 'Signaling & Telecommunication',
    text: 'Failure of Signaling and Telecommunication \u2013 Class M.',
    color: 'bg-violet-600',
  },
]

const unusualIncidents = [
  {
    title: 'Security incidents',
    text: 'Attempted Train wrecking, Train wrecking, Bomb Blast, Explosion, Hijacking, or SabotageClass N',
    color: 'bg-rose-600',
  },
  {
    title: 'Personal accidents',
    text: 'Persons falling out of train or run overClass P',
    color: 'bg-orange-600',
  },
  {
    title: 'Other incidents',
    text: 'Accidental death, Natural death, Murder, Suicide, Robbery, or Blockade to train servicesClass Q',
    color: 'bg-amber-600',
  },
  {
    title: 'Miscellaneous',
    text: 'Vehicles running away, Train running over cattle, Floods, Breaches, Landslides, etc.Class R',
    color: 'bg-violet-600',
  },
]

function Dot({ color }: { color: string }) {
  return <span className={`mt-2 inline-flex h-2.5 w-2.5 shrink-0 rounded-full ${color}`} />
}

function Badge({ mark, color }: { mark: string; color: string }) {
  return (
    <span
      className={`inline-flex h-7 min-w-7 shrink-0 items-center justify-center rounded-full px-2 text-xs font-bold text-white ${color}`}
    >
      {mark}
    </span>
  )
}

function Emoji({ mark }: { mark: string }) {
  return (
    <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-slate-100 text-base">
      {mark}
    </span>
  )
}

function Section({
  title,
  emoji,
  color,
  children,
}: {
  title: string
  emoji?: string
  color: string
  children: ReactNode
}) {
  return (
    <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
      <h2 className={`flex items-center gap-2 text-xl font-bold ${color}`}>
        {emoji ? <span aria-hidden>{emoji}</span> : null}
        {title}
      </h2>
      <div className="mt-4 space-y-3">{children}</div>
    </section>
  )
}

export default function ClassificationOfAccidentsPage() {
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
          <p className="text-[15px] leading-7">Accidents are classified under following heads:</p>
          <ol className="mt-4 space-y-3">
            {heads.map((head) => (
              <li key={head.text} className="flex items-start gap-3">
                <Dot color={head.color} />
                <span className="text-[15px] leading-7">{head.text}</span>
              </li>
            ))}
          </ol>
        </section>

        <Section title="Train Accident" color="text-sky-800">
          <p className="text-[15px] leading-7">
            Train accident is an accident that involves a train. Train accidents are further divided as:
          </p>
          <div className="space-y-3">
            {divisions.map((item) => (
              <div key={item.title} className="flex items-start gap-3 rounded-xl bg-slate-50 px-4 py-3">
                <Dot color={item.color} />
                <div>
                  <p className="text-[15px] font-semibold leading-7 text-slate-900">{item.title}</p>
                  <p className="text-[15px] leading-7">{item.text}</p>
                </div>
              </div>
            ))}
          </div>
        </Section>

        <Section title="Consequential Train Accidents" color="text-rose-800">
          <p className="text-[15px] leading-7">Include train accidents having serious repercussion in terms of-</p>
          <div className="space-y-3">
            {repercussions.map((item) => (
              <div key={item.title} className="flex items-start gap-3">
                <Dot color={item.color} />
                <div>
                  <p className="text-[15px] font-semibold leading-7 text-slate-900">{item.title}</p>
                  <p className="text-[15px] leading-7">{item.text}</p>
                </div>
              </div>
            ))}
          </div>
          <p className="text-[15px] leading-7">
            Train accidents under following classifications will be termed as consequential train accidents.
          </p>
          <div className="overflow-x-auto rounded-xl border border-slate-200">
            <table className="w-full min-w-xl border-collapse text-left text-[15px] leading-7">
              <tbody>
                {consequentialClasses.map((row, index) => (
                  <tr key={row.no} className={index % 2 === 0 ? 'bg-white' : 'bg-slate-50'}>
                    <td className="border border-slate-200 px-3 py-3">
                      <Badge mark={row.no} color={row.color} />
                    </td>
                    <td className="border border-slate-200 px-3 py-3 font-semibold">{row.name}</td>
                    <td className="border border-slate-200 px-3 py-3">
                      <span className={`inline-flex rounded-full px-3 py-1 text-xs font-bold text-white ${row.color}`}>
                        {row.code}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Section>

        <Section title="Collisions" emoji="🚆" color="text-sky-800">
          <p className="text-[15px] leading-7">Refers to the impact of a train against another train or vehicle.</p>
          <p className="flex items-center gap-2 text-[15px] font-semibold leading-7">
            <Emoji mark="💥" />
            Includes:
          </p>
          <ol className="space-y-2">
            {collisionIncludes.map((item) => (
              <li key={item.text} className="flex items-start gap-3">
                <Emoji mark={item.mark} />
                <span className="text-[15px] leading-7">{item.text}</span>
              </li>
            ))}
          </ol>
          <p className="flex items-start gap-3 text-[15px] leading-7">
            <Emoji mark="🚫" />
            <span>Excludes impact of wagons due to rough shunting without casualties and with negligible damage.</span>
          </p>
          <p className="flex items-start gap-3 text-[15px] leading-7">
            <Emoji mark="❌" />
            <span>Also excludes accidents at level crossings.</span>
          </p>
        </Section>

        <Section title="Fire in Trains" emoji="🔥" color="text-rose-800">
          <p className="text-[15px] leading-7">
            A fire in a train should be treated as a train accident only when it results in death or physical injury or
            loss (damage) of railway property with a value of 50,000 and above.
          </p>
          <div className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3">
            <p className="flex items-center gap-2 font-semibold text-amber-900">
              <Emoji mark="📝" />
              Note:
            </p>
            <p className="mt-2 text-[15px] leading-7">
              The other cases of fire in trains, which do not come under this category, should be accounted separately
              as &apos;Other Accidents&apos; and should continue to be thoroughly investigated in order to find out
              their causes and to take effective action to prevent recurrence.
            </p>
          </div>
        </Section>

        <Section title="Accidents at Level Crossings" emoji="🚦" color="text-amber-800">
          <p className="text-[15px] leading-7">
            This refers to a train running into road traffic, and / or road traffic running into trains at level
            crossings.
          </p>
          <div className="rounded-xl border border-sky-200 bg-sky-50 px-4 py-3">
            <p className="flex items-center gap-2 font-semibold text-sky-900">
              <Emoji mark="📋" />
              Definition:
            </p>
            <p className="mt-2 text-[15px] leading-7">
              Level crossing is the intersection of the road with railway track at the same level.
            </p>
          </div>
        </Section>

        <Section title="Derailments" color="text-emerald-800">
          <p className="text-[15px] leading-7">
            This refers to the off loading of wheel or wheels from the track causing detention or damage to rolling
            stock / permanent way.
          </p>
        </Section>

        <Section title="Other Train Accidents" color="text-indigo-800">
          <p className="text-[15px] leading-7">
            All other accidents which are not covered under the definition of consequential train accidents are to be
            treated as other train accidents.
          </p>
          <p className="text-[15px] font-semibold leading-7 text-indigo-800">Categories Included:</p>
          <p className="text-[15px] leading-7">These include accidents under categories B-5, B-6, C-5 to C-8, D-5 and E-2.</p>
        </Section>

        <Section title="Yard Accidents" color="text-teal-800">
          <p className="text-[15px] leading-7">
            All accidents that take place in yard and which do not involve a train are termed as yard accidents.
          </p>
          <p className="text-[15px] font-semibold leading-7 text-teal-800">Categories Included:</p>
          <p className="text-[15px] leading-7">These include accidents falling under categories A-5, B-7, C-9 and D-6.</p>
        </Section>

        <Section title="Indicative Accidents" color="text-fuchsia-800">
          <p className="text-[15px] leading-7">
            In real terms they are not accidents, but serious potential hazards and include all cases of:
          </p>
          <ol className="space-y-3">
            {indicativeCases.map((item) => (
              <li key={item.mark} className="flex items-start gap-3">
                <Badge mark={item.mark} color={item.color} />
                <p className="text-[15px] leading-7">
                  <span className="font-semibold">{item.title}</span> {item.note}
                </p>
              </li>
            ))}
          </ol>
        </Section>

        <Section title="Averted Collision" color="text-sky-800">
          <p className="text-[15px] leading-7">
            An averted collision is a circumstance under which, but for the vigilance shown by any person or persons, a
            collision would have occurred either outside station limits or within station limits between two trains or
            between a train and an obstruction.
          </p>
          <p className="text-[15px] leading-7">Such an occurrence may not be treated as an &apos;Averted Collision&apos;:</p>
          <div className="rounded-xl bg-slate-50 px-4 py-3">
            <p className="text-[15px] font-semibold leading-7 text-sky-800">Outside station limits:</p>
            <p className="text-[15px] leading-7">
              If the distance between the two trains or the train and the obstruction, at the time the train or trains
              have finally come to a stop, is 400 metres or more.
            </p>
          </div>
          <div className="rounded-xl bg-slate-50 px-4 py-3">
            <p className="text-[15px] font-semibold leading-7 text-emerald-800">Within station limits:</p>
            <p className="text-[15px] leading-7">
              If there is an intervening fixed stop signal at danger which is governing the moving train; and compliance
              by the moving train with the indication conveyed by the fixed stop signal has averted the collision
              between the trains or between the train and the obstruction.
            </p>
          </div>
        </Section>

        <Section title="Breach of Block Rules" color="text-amber-800">
          <p className="text-[15px] leading-7">The following incidents are treated as breach of block rules:</p>
          <ol className="space-y-3">
            {blockBreaches.map((item) => (
              <li key={item.mark} className="flex items-start gap-3">
                <Badge mark={item.mark} color={item.color} />
                <p className="text-[15px] leading-7">
                  <span className="font-semibold">{item.title}</span> {item.text}
                </p>
              </li>
            ))}
          </ol>
          <div className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3">
            <p className="flex items-center gap-2 font-semibold text-amber-900">
              <Emoji mark="📝" />
              Note:
            </p>
            <p className="mt-2 text-[15px] leading-7">
              When a train is received on a blocked line but not constituting an averted collision (C above) means: a
              train is received on to a line without keeping the adequate distance clear as per GR 3.40, and the said
              train has stopped short of starter signal which is at &apos;ON&apos;.
            </p>
          </div>
        </Section>

        <Section title="Train Passing Signal at Danger" color="text-rose-800">
          <p className="text-[15px] leading-7">
            When a train passes a fixed Stop signal including a Banner Flag or an Engineering Stop Indicator (other than
            automatic Stop signal, IB signal and Gate stop signal), at danger:
          </p>
          <div className="rounded-xl bg-slate-50 px-4 py-3">
            <p className="text-[15px] font-semibold leading-7 text-rose-800">No authority to pass:</p>
            <p className="text-[15px] leading-7">Without any authority to pass.</p>
          </div>
          <div className="rounded-xl bg-slate-50 px-4 py-3">
            <p className="text-[15px] font-semibold leading-7 text-orange-800">Improper authority:</p>
            <p className="text-[15px] leading-7">With an improper authority to pass.</p>
          </div>
          <div className="rounded-xl bg-slate-50 px-4 py-3">
            <p className="text-[15px] font-semibold leading-7 text-violet-800">Classification:</p>
            <p className="text-[15px] leading-7">It constitutes &apos;Train passing signal at danger&apos;.</p>
          </div>
        </Section>

        <Section title="Equipment Failures" color="text-indigo-800">
          <p className="text-[15px] leading-7">
            Equipment will be considered as failed if it is not able to perform the prescribed function within the
            prescribed time limit. These include all failures of railway equipment i.e.:
          </p>
          <div className="space-y-3">
            {equipmentFailures.map((item) => (
              <div key={item.title} className="flex items-start gap-3">
                <Dot color={item.color} />
                <div>
                  <p className="text-[15px] font-semibold leading-7 text-slate-900">{item.title}</p>
                  <p className="text-[15px] leading-7">{item.text}</p>
                </div>
              </div>
            ))}
          </div>
        </Section>

        <Section title="Unusual Incidents" color="text-orange-800">
          <p className="text-[15px] leading-7">
            These include cases related to law and order resulting in train accidents or not resulting in train
            accidents and other incidents as follows:
          </p>
          <div className="space-y-3">
            {unusualIncidents.map((item) => (
              <div key={item.title} className="flex items-start gap-3">
                <Dot color={item.color} />
                <div>
                  <p className="text-[15px] font-semibold leading-7 text-slate-900">{item.title}</p>
                  <p className="text-[15px] leading-7">{item.text}</p>
                </div>
              </div>
            ))}
          </div>
        </Section>

        <Section title="Sabotage" color="text-rose-800">
          <p className="text-[15px] leading-7">
            This refers to the criminal interference with any part of the working machinery of a railway with the object
            of rendering it inoperative or any act intended to cause damage to railway property other than train
            wrecking or attempted train wrecking.
          </p>
          <p className="text-[15px] font-semibold leading-7 text-rose-800">Categories Included:</p>
          <p className="text-[15px] leading-7">These include accidents falling under category N-1, N-2 and N-3.</p>
        </Section>

        <Section title="Train Wrecking" color="text-orange-800">
          <p className="text-[15px] leading-7">
            This refers to the willful obstruction of or tampering with the permanent way, works or rolling stock,
            resulting in an accident to a train with or without loss of life or damage.
          </p>
          <p className="text-[15px] font-semibold leading-7 text-orange-800">Categories Included:</p>
          <p className="text-[15px] leading-7">These include accidents falling under category N-1, N-2 and N-3.</p>
        </Section>

        <Section title="Attempted Train Wrecking" color="text-amber-800">
          <p className="text-[15px] leading-7">
            This refers to the willful obstruction of or tampering with the permanent way or works, structures,
            equipment or rolling stock, which, if undetected, would have resulted in an accident.
          </p>
          <p className="text-[15px] font-semibold leading-7 text-amber-800">Categories Included:</p>
          <p className="text-[15px] leading-7">These include accidents falling under category N-1, N-2 and N-3.</p>
        </Section>

        <ClassificationCodeTable />
      </div>
    </div>
  )
}
