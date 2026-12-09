'use client'

import React from 'react'
import Link from 'next/link'
import { CalendarClock } from 'lucide-react'

const points = [
  'Trains are said to be unusually delayed when a passenger carrying train does not arrive within 10 minutes and goods trains within 20 minutes after normal running time.',
  'Guard and Loco Pilot of train shall give information to nearest SM/TPC/SCOR through available means of communication.',
  'SM shall advise SM in rear and SCOR.',
  'SM shall stop trains from either end and on adjacent lines.',
  'Warn Loco Pilots and Guards proceeding on adjacent line by issuing suitable caution orders.',
  'The above action may be taken earlier also if necessary.',
  'Arrange to send competent Railway servant into block section to get information of whereabouts and condition of train and nature of assistance required.',
  'Take necessary action as situation demands.',
  'SCOR shall immediately alert stations where ART & MRT are located to be in readiness.',
]

const TrainsUnusuallyDelayedPage = () => {
  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10 text-slate-800 sm:px-6">

      <div className="relative mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:py-16">
        <Link href="/topics/operating-material" className="text-sm font-semibold text-sky-700 hover:text-sky-800">Operating material</Link>
        <article className="space-y-5">
          <header className="mt-4 rounded-2xl bg-linear-to-r from-sky-600 via-indigo-600 to-violet-600 px-6 py-7 shadow-md sm:px-8">

            <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-linear-to-br from-amber-400/25 to-orange-600/30 ring-1 ring-amber-400/40 shadow-lg shadow-amber-950/40 animate-[soft-pulse_3.5s_ease-in-out_infinite]">
              <CalendarClock className="h-7 w-7 text-white" strokeWidth={1.75} />
            </div>

            <h1 className="text-center text-xl font-bold tracking-tight text-white sm:text-2xl md:text-3xl leading-snug">
              Trains Unusually Delayed (G.R. 6.04)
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
                <p className="pt-0.5 text-[15px] leading-[1.75] text-slate-800 sm:text-base">{text}</p>
              </li>
            ))}
          </ol>
        </article>
      </div>
    </div>
  )
}

export default TrainsUnusuallyDelayedPage
