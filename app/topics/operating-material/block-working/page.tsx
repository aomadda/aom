'use client'

import React from 'react'
import Link from 'next/link'
import { BrickWall } from 'lucide-react'

const blockTypes = [
  {
    text: 'Line block – Blocking for engineering purposes. No traffic except material train and TTM.',
  },
  {
    text: 'Power block – Blocking against electric traffic. Diesel may be allowed. Exclusively for OHE maintenance.',
  },
  {
    text: 'Integrated block – Block for maintenance work for more than one department (TRD, Engineering and S&T) simultaneously.',
  },
  {
    text: 'Shadow block – Means a block, which may be or may not be integrated, availed from either end of the block section between two block stations simultaneously. Example: Changing of bridge girders, replacement of turnouts.',
  },
]

const BlockWorkingPage = () => {
  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10 text-slate-800 sm:px-6">

      <div className="relative mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:py-16">
        <Link href="/topics/operating-material" className="text-sm font-semibold text-sky-700 hover:text-sky-800">Operating material</Link>
        <article className="space-y-5">
          <header className="mt-4 rounded-2xl bg-linear-to-r from-sky-600 via-indigo-600 to-violet-600 px-6 py-7 shadow-md sm:px-8">

            <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-linear-to-br from-amber-400/25 to-orange-600/30 ring-1 ring-amber-400/40 shadow-lg shadow-amber-950/40 animate-[soft-pulse_3.5s_ease-in-out_infinite]">
              <BrickWall className="h-7 w-7 text-white" strokeWidth={1.75} />
            </div>

            <h1 className="text-center text-xl font-bold tracking-tight text-white sm:text-2xl md:text-3xl leading-snug">
              Maintenance of a Line Done by Various Departments Duly Availing Blocks for Safe
              Passage of Trains
            </h1>
          </header>

          <div className="space-y-5 px-5 py-8 sm:px-10 sm:py-10">
            <p className="rounded-2xl border border-slate-200 bg-white p-4 text-[15px] leading-[1.75] text-slate-800 sm:p-5 sm:text-base">
              Block means: It is an arrangement of blocking of track against movement of traffic
              over a particular section, allowing only material train/TTM/tower wagon for
              maintenance.
            </p>

            <section className="space-y-4">
              <h2 className="text-center text-lg font-semibold text-amber-800 sm:text-xl">
                Types of Blocks
              </h2>
              <p className="rounded-2xl border border-slate-200 bg-white p-4 text-[15px] leading-[1.75] text-slate-800 sm:p-5 sm:text-base">
                There are four types of blocks:
              </p>

              <ol className="space-y-3">
                {blockTypes.map((item, index) => (
                  <li
                    key={item.text}
                    className="group relative overflow-hidden flex gap-3 rounded-2xl border border-slate-200 bg-white p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-slate-300 hover:bg-slate-50 hover:shadow-lg hover:shadow-amber-950/20 sm:p-5"
                    style={{ animation: `fade-up 0.55s ease-out ${0.05 * (index + 1)}s both` }}
                  >
                    <span className="mt-0.5 inline-flex h-7 min-w-7 shrink-0 items-center justify-center rounded-full bg-sky-600 px-2 text-xs font-bold text-white transition-transform duration-300 group-hover:scale-105">
                      {index + 1}
                    </span>
                    <p className="pt-0.5 text-[15px] leading-[1.75] text-slate-800 sm:text-base">
                      {item.text}
                    </p>
                  </li>
                ))}
              </ol>
            </section>
          </div>
        </article>
      </div>
    </div>
  )
}

export default BlockWorkingPage
