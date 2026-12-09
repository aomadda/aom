'use client'

import React from 'react'
import Link from 'next/link'
import { Ruler } from 'lucide-react'

const intro =
  'Adequate distance means the distance sufficient to ensure safety. It is of two types:'

const types = ['Block overlap', 'Signal overlap']

const AdequateDistancePage = () => {
  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10 text-slate-800 sm:px-6">

      <div className="relative mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:py-16">
        <Link href="/topics/operating-material" className="text-sm font-semibold text-sky-700 hover:text-sky-800">Operating material</Link>
        <article className="space-y-5">
          <header className="mt-4 rounded-2xl bg-linear-to-r from-sky-600 via-indigo-600 to-violet-600 px-6 py-7 shadow-md sm:px-8">

            <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-linear-to-br from-amber-400/25 to-orange-600/30 ring-1 ring-amber-400/40 shadow-lg shadow-amber-950/40 animate-[soft-pulse_3.5s_ease-in-out_infinite]">
              <Ruler className="h-7 w-7 text-white" strokeWidth={1.75} />
            </div>

            <h1 className="text-center text-2xl font-bold tracking-tight text-white sm:text-3xl md:text-4xl leading-snug">
              Adequate Distance (G.R. 1.02(2), G.R. 8.01, 3.40)
            </h1>
          </header>

          <div className="space-y-4 px-5 py-8 sm:px-10 sm:py-10">
            <div
              className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5"
              style={{ animation: 'fade-up 0.55s ease-out 0.08s both' }}
            >
              <p className="text-[15px] leading-[1.75] text-slate-800 sm:text-base">{intro}</p>
            </div>

            {types.map((text, index) => (
              <div
                key={text}
                className="group flex gap-3.5 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition-all duration-300 hover:border-slate-300 hover:bg-slate-50 hover:shadow-md hover:shadow-amber-950/20 sm:gap-5 sm:p-5"
                style={{ animation: `fade-up 0.55s ease-out ${0.08 * (index + 2)}s both` }}
              >
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-linear-to-br from-amber-400/25 via-amber-500/20 to-orange-600/25 text-sm font-bold text-amber-800 shadow-inner shadow-black/20 ring-1 ring-amber-400/35 transition-transform duration-300 group-hover:scale-105 sm:h-10 sm:w-10 sm:text-base">
                  {index + 1}
                </span>
                <p className="min-w-0 flex-1 pt-1 text-[15px] leading-[1.75] text-slate-800 sm:text-base">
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

export default AdequateDistancePage
