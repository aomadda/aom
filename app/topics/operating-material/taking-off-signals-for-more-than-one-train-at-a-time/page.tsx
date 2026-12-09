'use client'

import React from 'react'
import { OperatingTopicPage } from '@/components/topics/operating-material/OperatingTopicPage'
import { Signal } from 'lucide-react'

const takingOffSignals = [
    'Taking ‗off‘ signals for more than one train at a time when two or more trains are approaching simultaneously from any direction is permitted.',
    'May be permitted over non-isolated lines also where under special instructions requirement of adequate distance are fulfilled.',
    'Under approved special instructions where requirement of adequate distance are not fulfilled.',
    'Such condition shall be mentioned in the signal and interlocking plan and in SWR diagram under heading ―simultaneous movements without physical isolation‖.',
  ]

const TakingOffSignalsForMoreThanOneTrainAtAtimePage = () => {
  return (
    <OperatingTopicPage title="Taking Off Signals for More Than One Train at a Time (G.R./S.R. 3.47)" icon={Signal}>
        <article
          className="space-y-5"
          style={{ animation: 'fade-up 0.55s ease-out 0.25s both' }}
        >
          <header className="mt-4 rounded-2xl bg-linear-to-r from-sky-600 via-indigo-600 to-violet-600 px-6 py-7 shadow-md sm:px-8">
            <h2 className="text-center text-xl font-bold tracking-tight text-white sm:text-2xl md:text-3xl leading-snug">
              Taking Off Signals for More Than One Train at a Time (G.R./S.R. 3.47)
            </h2>
          </header>

          <ol className="space-y-3 px-5 py-7 sm:px-8 sm:py-9">
            {takingOffSignals.map((text, index) => (
              <li
                key={index}
                className="flex gap-3 rounded-2xl border border-slate-200 bg-white p-4 transition-colors hover:border-slate-300 hover:bg-slate-50 sm:p-5"
                style={{ animation: `fade-up 0.55s ease-out ${0.3 + 0.04 * (index + 1)}s both` }}
              >
                <span className="mt-0.5 inline-flex h-7 min-w-7 shrink-0 items-center justify-center rounded-full bg-sky-600 px-2 text-xs font-bold text-white">
                  {index + 1}
                </span>
                <p className="pt-0.5 text-[15px] leading-[1.75] text-slate-800 sm:text-base">{text}</p>
              </li>
            ))}
          </ol>
        </article>
    </OperatingTopicPage>
  )
}

export default TakingOffSignalsForMoreThanOneTrainAtAtimePage