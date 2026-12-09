'use client'

import { ListMark } from '@/components/topics/operating-material/ListMark'
import React from 'react'
import Link from 'next/link'
import { Eclipse } from 'lucide-react'

const points = [
  'Relevant authorities issued by respective SMs.',
  'Caution Order indicating the preceding / following units from both ends.',
  'Each shall maintain a gap of 150 mts & a good lookout for obstruction from opposite side (15 / 8).',
  'Each unit shall return to the same side they started.',
  'No unit shall overlap the work spot.',
  'SMs shall collect back the authorities issued.',
]

const ShadowBlockPage = () => {
  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10 text-slate-800 sm:px-6">

      <div className="relative mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:py-16">
        <Link href="/topics/operating-material" className="text-sm font-semibold text-sky-700 hover:text-sky-800">Operating material</Link>
        <article className="space-y-5">
          <header className="mt-4 rounded-2xl bg-linear-to-r from-sky-600 via-indigo-600 to-violet-600 px-6 py-7 shadow-md sm:px-8">

            <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-linear-to-br from-amber-400/25 to-orange-600/30 ring-1 ring-amber-400/40 shadow-lg shadow-amber-950/40 animate-[soft-pulse_3.5s_ease-in-out_infinite]">
              <Eclipse className="h-7 w-7 text-white" strokeWidth={1.75} />
            </div>

            <h1 className="text-center text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-[2.5rem]">
              Shadow Block
            </h1>
          </header>

          <ul className="space-y-3 px-5 py-8 sm:px-10 sm:py-10">
            {points.map((text, index) => (
              <li
                key={text}
                className="group relative overflow-hidden flex gap-3 rounded-2xl border border-slate-200 bg-white p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-slate-300 hover:bg-slate-50 hover:shadow-lg hover:shadow-amber-950/20 sm:p-5"
                style={{ animation: `fade-up 0.55s ease-out ${0.05 * (index + 1)}s both` }}
              >
                <ListMark></ListMark>
                <p className="pt-0.5 text-[15px] leading-[1.75] text-slate-800 sm:text-base">
                  {text}
                </p>
              </li>
            ))}
          </ul>
        </article>
      </div>
    </div>
  )
}

export default ShadowBlockPage
