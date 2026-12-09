'use client'

import React from 'react'
import Link from 'next/link'
import { PhoneCall } from 'lucide-react'

const points = [
  'It is a subsidiary signal always provided below stop signals.',
  'Under special instructions, it can be provided below any stop signal except the Last Stop Signal (LSS).',
  'Calling on signal may be taken off whenever the stop signal placed above becomes defective or whenever a train is to be received on an obstructed line.',
  'It has no independent aspect in ON position.',
  "A calling on signal shall show no light in 'ON' position.",
  'In ‗OFF‘ position, it will show a miniature yellow light as per time delay prescribed in SWR.',
  "'OFF' position aspect is ‗Proceed Slow‘ and indicates the Loco Pilot to ‗stop and then draw ahead with caution and be prepared to stop short of any obstruction‘.",
  'It shall not be taken off until the train has been brought to a stop at the calling on zone signal.',
  'Station Master shall reverse the calling on signal knob and press COGGN button. After the prescribed time delay (as stipulated in SWR), the signal will be cleared (for Podanur Panel).',
  'In case of VDU panels, by operating the concerned signal knob, the route will be set automatically (SSI).',
  'After complete arrival of the train, the signal to be put back and route cancellation to be applied in Podanur.',
  'In VDU, only ―CON‖ cancellation to be operated.',
  'Station Master must make entries in the concerned register with counter numbers.',
]

const CallingOnSignalPage = () => {
  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10 text-slate-800 sm:px-6">

      <div className="relative mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:py-16">
        <Link href="/topics/operating-material" className="text-sm font-semibold text-sky-700 hover:text-sky-800">Operating material</Link>
        <article className="space-y-5">
          <header className="mt-4 rounded-2xl bg-linear-to-r from-sky-600 via-indigo-600 to-violet-600 px-6 py-7 shadow-md sm:px-8">

            <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-linear-to-br from-amber-400/25 to-orange-600/30 ring-1 ring-amber-400/40 shadow-lg shadow-amber-950/40 animate-[soft-pulse_3.5s_ease-in-out_infinite]">
              <PhoneCall className="h-7 w-7 text-white" strokeWidth={1.75} />
            </div>

            <h1 className="text-center text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-[2.5rem] leading-snug">
              Calling On Signal (G.R. 3.13)
            </h1>
          </header>

          <ul className="space-y-3 px-5 py-8 sm:px-10 sm:py-10">
            {points.map((text, index) => (
              <li
                key={index}
                className="flex gap-3 rounded-2xl border border-slate-200 bg-white p-4 transition-colors hover:border-slate-300 hover:bg-slate-50 sm:p-5"
                style={{ animation: `fade-up 0.55s ease-out ${0.05 * (index + 1)}s both` }}
              >
                <span className="mt-0.5 shrink-0 text-amber-300" aria-hidden>
                  →
                </span>
                <p className="text-[15px] leading-[1.75] text-slate-800 sm:text-base">{text}</p>
              </li>
            ))}
          </ul>
        </article>
      </div>
    </div>
  )
}

export default CallingOnSignalPage
