'use client'

import React from 'react'
import Link from 'next/link'
import { Signal } from 'lucide-react'

type ConditionItem =
  | { num: number; text: string }
  | { num: number; text: string; arrows: string[] }

const conditions: ConditionItem[] = [
  {
    num: 1,
    text: 'When a train is approaching:',
    arrows: [
      'On single line, home signal shall not be taken off unless the line is clear for an adequate distance beyond the trailing points or for an adequate distance beyond the place at which the train is required to come to a stand.',
      'On double line, beyond starter.',
      'Such adequate distance shall not be less than 120 meters in MAS.',
    ],
  },
  {
    num: 2,
    text: 'If the train stops at the home signal:',
    arrows: [
      'On single line, the line is clear up to trailing points or place at which the train is required to come to a stop.',
      'On double line, up to starter.',
    ],
  },
  {
    num: 3,
    text: 'At terminal stations or where there is an exception, CRS approval to be taken.',
  },
  {
    num: 4,
    text: 'Sand hump of approved design / derailing switch (CRS approval) shall be deemed to be efficient substitutes of adequate distance referred above.',
  },
  {
    num: 5,
    text: 'Adequate distances / any CRS approvals to be indicated in SWR.',
  },
  {
    num: 6,
    text: 'Whenever a stopping train is to be received on a line not provided with track circuit or axle counter, SM shall ensure that line is free including adequate distance.',
  },
]

const ConditionsForTakingOffHomeSignalPage = () => {
  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10 text-slate-800 sm:px-6">

      <div className="relative mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:py-16">
        <Link href="/topics/operating-material" className="text-sm font-semibold text-sky-700 hover:text-sky-800">Operating material</Link>
        <article className="space-y-5">
          <header className="mt-4 rounded-2xl bg-linear-to-r from-sky-600 via-indigo-600 to-violet-600 px-6 py-7 shadow-md sm:px-8">

            <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-linear-to-br from-amber-400/25 to-orange-600/30 ring-1 ring-amber-400/40 shadow-lg shadow-amber-950/40 animate-[soft-pulse_3.5s_ease-in-out_infinite]">
              <Signal className="h-7 w-7 text-white" strokeWidth={1.75} />
            </div>

            <h1 className="text-center text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-[2.5rem] leading-snug">
              Conditions for Taking Off Home Signal (G.R./S.R. 3.40)
            </h1>
          </header>

          <ol className="space-y-4 px-5 py-8 sm:px-10 sm:py-10">
            {conditions.map((item, index) => (
              <li
                key={item.num}
                className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition-all duration-300 hover:border-slate-300 hover:bg-slate-50 hover:shadow-md hover:shadow-amber-950/20 sm:p-5"
                style={{ animation: `fade-up 0.55s ease-out ${0.08 * (index + 1)}s both` }}
              >
                <div className="flex gap-3.5 sm:gap-5">
                  <span className="mt-0.5 inline-flex h-9 min-w-9 shrink-0 items-center justify-center rounded-full bg-sky-600 px-2 text-sm font-bold text-white">
                    {item.num}
                  </span>
                  <p className="pt-1 text-[15px] leading-[1.75] text-slate-800 sm:text-base">{item.text}</p>
                </div>

                {'arrows' in item && item.arrows ? (
                  <ul className="mt-3 space-y-2.5 sm:pl-14">
                    {item.arrows.map((arrow) => (
                      <li
                        key={arrow}
                        className="flex gap-3 rounded-xl border border-slate-200 bg-white p-3.5"
                      >
                        <span className="mt-0.5 shrink-0 text-amber-300" aria-hidden>
                          →
                        </span>
                        <p className="text-[15px] leading-[1.75] text-slate-800 sm:text-base">{arrow}</p>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </li>
            ))}
          </ol>
        </article>
      </div>
    </div>
  )
}

export default ConditionsForTakingOffHomeSignalPage
