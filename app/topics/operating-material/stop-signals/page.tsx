'use client'

import React from 'react'
import Link from 'next/link'
import { OctagonX } from 'lucide-react'

const subtypes = [
  { letter: 'a', text: 'Reception Signals = Outer, Home, Routing signals' },
  { letter: 'b', text: 'Despatch Signals = Starter, Advanced starter signals' },
  { letter: 'c', text: 'Other Signals = Gate, IB, Automatic signals' },
]

const StopSignalsPage = () => {
  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10 text-slate-800 sm:px-6">

      <div className="relative mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:py-16">
        <Link href="/topics/operating-material" className="text-sm font-semibold text-sky-700 hover:text-sky-800">Operating material</Link>
        <article className="space-y-5">
          <header className="mt-4 rounded-2xl bg-linear-to-r from-sky-600 via-indigo-600 to-violet-600 px-6 py-7 shadow-md sm:px-8">

            <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-linear-to-br from-amber-400/25 to-orange-600/30 ring-1 ring-amber-400/40 shadow-lg shadow-amber-950/40 animate-[soft-pulse_3.5s_ease-in-out_infinite]">
              <OctagonX className="h-7 w-7 text-white" strokeWidth={1.75} />
            </div>

            <h1 className="text-center text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-[2.5rem]">
              Stop Signals
            </h1>
          </header>

          <div className="space-y-5 px-5 py-8 sm:px-10 sm:py-10">
            <div className="rounded-2xl border border-sky-200 bg-amber-500/10 px-4 py-3 ring-1 ring-amber-400/15 sm:px-5 sm:py-4">
              <p className="text-[15px] font-semibold leading-relaxed text-amber-800 sm:text-base">
                Stop Signals = Reception, Despatch, Other Signals
              </p>
            </div>

            <ul className="space-y-3 border-l border-sky-200 pl-4 sm:pl-5">
              {subtypes.map((item, index) => (
                <li
                  key={item.letter}
                  className="flex gap-3 rounded-2xl border border-slate-200 bg-white p-4 transition-colors hover:border-slate-300 hover:bg-slate-50"
                  style={{ animation: `fade-up 0.55s ease-out ${0.08 * (index + 1)}s both` }}
                >
                  <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-sky-600 text-xs font-bold text-white">
                    {item.letter}
                  </span>
                  <p className="text-[15px] leading-relaxed text-slate-800 sm:text-base">{item.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </article>
      </div>
    </div>
  )
}

export default StopSignalsPage
