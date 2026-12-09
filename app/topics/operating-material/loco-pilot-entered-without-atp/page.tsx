'use client'

import React from 'react'
import Link from 'next/link'
import { FileWarning } from 'lucide-react'

const points = [
  'When Loco Pilot enters the block section without authority to proceed or with improper authority to proceed, he shall immediately stop the train.',
  'That train shall be treated as an obstruction in the block section and protected as such in accordance with Rule 6.03.',
  'Guard shall send the report of occurrence, explaining the circumstances, to the nearest station through Assistant Loco Pilot.',
  'When the report is sent to station in rear, the Station Master will issue PLCT to proceed to the next station, duly suspending the Block working.',
  'In case the report is sent to the station ahead, the SM shall immediately inform the Control, and SM of other end of the block section, and send Caution Order as Authority for the train to proceed to the station.',
  'On arrival of the train, the SM shall intimate the station at the other end of the section supported by a Private Number to the effect that the train has arrived complete.',
]

const LocoPilotEnteredWithoutAtpPage = () => {
  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10 text-slate-800 sm:px-6">

      <div className="relative mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:py-16">
        <Link href="/topics/operating-material" className="text-sm font-semibold text-sky-700 hover:text-sky-800">Operating material</Link>
        <article className="space-y-5">
          <header className="mt-4 rounded-2xl bg-linear-to-r from-sky-600 via-indigo-600 to-violet-600 px-6 py-7 shadow-md sm:px-8">

            <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-linear-to-br from-amber-400/25 to-orange-600/30 ring-1 ring-amber-400/40 shadow-lg shadow-amber-950/40 animate-[soft-pulse_3.5s_ease-in-out_infinite]">
              <FileWarning className="h-7 w-7 text-white" strokeWidth={1.75} />
            </div>

            <h1 className="text-center text-xl font-bold tracking-tight text-white sm:text-2xl md:text-3xl leading-snug">
              Loco Pilot Entered Block Section Without ATP (G.R./S.R. 6.06)
            </h1>
          </header>

          <ol className="space-y-3 px-5 py-8 sm:px-10 sm:py-10">
            {points.map((text, index) => (
              <li
                key={text}
                className="flex gap-3 rounded-2xl border border-slate-200 bg-white p-4 transition-colors hover:border-slate-300 hover:bg-slate-50 sm:p-5"
                style={{ animation: `fade-up 0.55s ease-out ${0.04 * (index + 1)}s both` }}
              >
                <span className="mt-0.5 inline-flex h-7 min-w-7 shrink-0 items-center justify-center rounded-full bg-sky-600 px-2 text-xs font-bold text-white">
                  {index + 1}
                </span>
                <p className="pt-0.5 text-[15px] leading-[1.75] text-slate-800 sm:text-base">
                  {text}
                </p>
              </li>
            ))}
          </ol>
        </article>
      </div>
    </div>
  )
}

export default LocoPilotEnteredWithoutAtpPage
