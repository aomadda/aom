'use client'

import React from 'react'
import Link from 'next/link'
import { House } from 'lucide-react'

const points = [
  'Home signal is normally provided at all block stations.',
  'At class ‗A‘ station and class ‗B‘ stations in MAS, Home signal is the first stop signal.',
  'At class ‗C‘ station it is the FSS and LSS.',
  'In MAS at class ‗B‘ station, the Home signal is located at a distance of not less than 180 m from station section (outermost facing point/BSLB) on double line and 180 m from advanced starter or shunting limit board on single line or 300 m from outermost facing points where Advanced starter or SLB is not provided.',
  'Home signal shall not be taken off for shunting purposes.',
]









const HomeSignalPage = () => {
  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10 text-slate-800 sm:px-6">

      <div className="relative mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:py-16">
        <Link href="/topics/operating-material" className="text-sm font-semibold text-sky-700 hover:text-sky-800">Operating material</Link>
        <article className="space-y-5">
          <header className="mt-4 rounded-2xl bg-linear-to-r from-sky-600 via-indigo-600 to-violet-600 px-6 py-7 shadow-md sm:px-8">

            <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-linear-to-br from-amber-400/25 to-orange-600/30 ring-1 ring-amber-400/40 shadow-lg shadow-amber-950/40 animate-[soft-pulse_3.5s_ease-in-out_infinite]">
              <House className="h-7 w-7 text-white" strokeWidth={1.75} />
            </div>

            <h1 className="text-center text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-[2.5rem] leading-snug">
              Home Signal (G.R. 3.09)
            </h1>
          </header>

          <div className="space-y-4 px-5 py-8 sm:px-10 sm:py-10">
            {points.map((text, index) => (
              <div
                key={index}
                className="group flex gap-3.5 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition-all duration-300 hover:border-slate-300 hover:bg-slate-50 hover:shadow-md hover:shadow-amber-950/20 sm:gap-5 sm:p-5"
                style={{ animation: `fade-up 0.55s ease-out ${0.08 * (index + 1)}s both` }}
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

export default HomeSignalPage
