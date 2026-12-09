'use client'

import React from 'react'
import Link from 'next/link'
import { CircleDot } from 'lucide-react'

const points = [
  'Outer signal is a reception stop signal.',
  'It is available only in class ‘B’ station with Two Aspect Signals (TAS).',
  'It shall be the First Stop Signal (FSS) of the station.',
  'It is located on single line at a distance on not less than 580 m from outermost points or not less than 400 m from opposing SLB/Advanced starter.',
  'On double line shall be located at a distance of not less than 400 m from Home signal.',
  'It is capable of showing stop and proceed aspects.',
  'It shall show red light in ‘ON’ and a green light in ‘OFF’ position.',
  'First Home signal shall be taken OFF then only outer is to be taken OFF.',
  'Whether Home signal is provided, outer signal can not be taken OFF unless Home signal is taken OFF.',
  'When Home is defective Outer signal shall be treated as defective.',
  'Outer signal shall not be taken OFF for shunting purposes.',
  'When signal is defective, written authority to pass at ON is T/369(3b).',
]

const OuterSignalPage = () => {
  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10 text-slate-800 sm:px-6">

      <div className="relative mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:py-16">
        <Link href="/topics/operating-material" className="text-sm font-semibold text-sky-700 hover:text-sky-800">Operating material</Link>
        <article className="space-y-5">
          <header className="mt-4 rounded-2xl bg-linear-to-r from-sky-600 via-indigo-600 to-violet-600 px-6 py-7 shadow-md sm:px-8">

            <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-linear-to-br from-amber-400/25 to-orange-600/30 ring-1 ring-amber-400/40 shadow-lg shadow-amber-950/40 animate-[soft-pulse_3.5s_ease-in-out_infinite]">
              <CircleDot className="h-7 w-7 text-white" strokeWidth={1.75} />
            </div>

            <h1 className="text-center text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-[2.5rem]">
              Outer Signal
            </h1>
          </header>

          <div className="space-y-4 px-5 py-8 sm:px-10 sm:py-10">
            {points.map((text, index) => (
              <div
                key={index}
                className="group flex gap-3.5 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition-all duration-300 hover:border-slate-300 hover:bg-slate-50 hover:shadow-md hover:shadow-amber-950/20 sm:gap-5 sm:p-5"
                style={{ animation: `fade-up 0.55s ease-out ${0.06 * (index + 1)}s both` }}
              >
                <span className="mt-0.5 shrink-0 text-amber-300" aria-hidden>
                  →
                </span>
                <p className="min-w-0 flex-1 text-[15px] leading-[1.75] text-slate-800 sm:text-base">
                  {text}
                </p>
              </div>
            ))}
          </div>
        </article>
      </div>
    </div>
  )
}

export default OuterSignalPage
