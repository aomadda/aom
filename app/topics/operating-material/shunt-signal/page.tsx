'use client'

import React from 'react'
import Link from 'next/link'
import { MoveHorizontal } from 'lucide-react'

const mainPoints = [
  'A shunt signal is a subsidiary signal provided to control shunting movements.',
  'A shunt signal may be placed on a independently or below any stop signal except FSS.',
  "When it is placed below a stop signal, it shall show no light in 'ON' position; the aspect is STOP and indicates stop dead.",
  "When it is placed independently, it shall show two white lights/yellow lights horizontally in 'ON' position; the aspect is STOP and indicates stop dead.",
  "When it is placed below a stop signal in 'OFF' position, it shall show TWO WHITE/YELLOW lights OBLIQUE/DIAGONALLY; the aspect is Proceed Slow and indicates proceed with caution for shunting.",
  'In case the shunt signal becomes defective, the authority to pass defective shunt signal is T/369 (3b) and proceed hand signals. Setting and locking of points over the route shall be ensured either by clamping or cotter bolt.',
]

const shuntTypes = [
  'Disc type shunt signal',
  'Miniature semaphore arm',
  'Position light type shunt signal',
]

const noteText =
  'Note: Normally, position light type of shunt signals are provided in colour light area.'

const positionLightPoints = [
  'It is provided in colour light signalling territory.',
  "It shall not show any light in 'ON' position when it is provided below a stop signal.",
  'It is a box-like arrangement with provision for three miniature white lights.',
  "When two lights are burning horizontally, it is 'ON' position (provided independently).",
  "If two lights are burning oblique/diagonal, it is 'OFF' position (provided independently or below a stop signal).",
  'The arrow mark on the top of the box indicates the line to which it refers.',
]



const BulletList = ({ items }: { items: string[] }) => (
  <ul className="space-y-3">
    {items.map((text) => (
      <li
        key={text}
        className="flex gap-3 rounded-2xl border border-slate-200 bg-white p-4 transition-colors hover:border-slate-300 hover:bg-slate-50 sm:p-5"
      >
        <span className="mt-0.5 shrink-0 text-amber-300" aria-hidden>
          •
        </span>
        <p className="text-[15px] leading-[1.75] text-slate-800 sm:text-base">{text}</p>
      </li>
    ))}
  </ul>
)

const SectionCard = ({
  title,
  children,
}: {
  title: string
  children: React.ReactNode
}) => (
  <article className="space-y-5">
    <header className="mt-4 rounded-2xl bg-linear-to-r from-sky-600 via-indigo-600 to-violet-600 px-6 py-7 shadow-md sm:px-8">
      <h2 className="text-center text-xl font-bold tracking-tight text-white sm:text-2xl md:text-3xl leading-snug">
        {title}
      </h2>
    </header>
    <div className="space-y-4 px-5 py-7 sm:px-8 sm:py-9">{children}</div>
  </article>
)

const ShuntSignalPage = () => {
  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10 text-slate-800 sm:px-6">

      <div className="relative mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:py-16">
        <Link href="/topics/operating-material" className="text-sm font-semibold text-sky-700 hover:text-sky-800">Operating material</Link>
        <article className="space-y-5">
          <header className="mt-4 rounded-2xl bg-linear-to-r from-sky-600 via-indigo-600 to-violet-600 px-6 py-7 shadow-md sm:px-8">

            <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-linear-to-br from-amber-400/25 to-orange-600/30 ring-1 ring-amber-400/40 shadow-lg shadow-amber-950/40 animate-[soft-pulse_3.5s_ease-in-out_infinite]">
              <MoveHorizontal className="h-7 w-7 text-white" strokeWidth={1.75} />
            </div>

            <h1 className="text-center text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-[2.5rem] leading-snug">
              Shunt Signal (G.R. 3.14)
            </h1>
          </header>

          <div className="px-5 py-8 sm:px-10 sm:py-10">
            <BulletList items={mainPoints} />
          </div>
        </article>

        <SectionCard title="Types of Shunt Signals">
          <BulletList items={shuntTypes} />
          <p className="rounded-2xl border border-sky-200 bg-amber-500/10 px-4 py-3 text-[15px] font-semibold leading-relaxed text-amber-800 ring-1 ring-amber-400/15 sm:text-base">
            {noteText}
          </p>
        </SectionCard>

        <SectionCard title="Position Light Type Shunt Signal">
          <BulletList items={positionLightPoints} />
        </SectionCard>
      </div>
    </div>
  )
}

export default ShuntSignalPage
