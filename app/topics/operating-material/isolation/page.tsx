'use client'

import React from 'react'
import Link from 'next/link'
import { Unlink } from 'lucide-react'

const points = [
  'Means an arrangement, secured by the setting of points or other approved means, to protect the line so isolated from the danger of obstruction from other connected line or lines. (G.R. 1.02(32))',
]

const detailParagraphs = [
  'Isolation means an arrangement secured by the setting of points or other approved means to protect the line so it is isolated from the danger of obstruction from other connected line or lines.',
  "By providing isolation, chances of side collision can be averted.Isolation is not required when the speed of run-through trains doesn't exceed 50 kmph.",
]

const isolationMeans = [
  'Derailing switch:-When it is open, any vehicle passing over it derails without fouling the other lines.',
  'Scotch block:-It is a metal or wooden piece placed on a rail ahead of points and locked to prevent movement of any vehicle.',
  "Haye's Derail:-When it is on a rail, any vehicle passing over it derails.",
  'Dead end / Buffer stop:-It is an extended siding into a dead end or buffer stop. It traps escaped vehicles.',
  'Sand hump:-It is a short siding of an approved design ending in a sanded hump and a sharp rising gradient. It traps the escaped vehicles.',
]

const IsolationPage = () => {
  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10 text-slate-800 sm:px-6">

      <div className="relative mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:py-16">
        <Link href="/topics/operating-material" className="text-sm font-semibold text-sky-700 hover:text-sky-800">Operating material</Link>
        <article className="space-y-5">
          <header className="mt-4 rounded-2xl bg-linear-to-r from-sky-600 via-indigo-600 to-violet-600 px-6 py-7 shadow-md sm:px-8">

            <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-linear-to-br from-amber-400/25 to-orange-600/30 ring-1 ring-amber-400/40 shadow-lg shadow-amber-950/40 animate-[soft-pulse_3.5s_ease-in-out_infinite]">
              <Unlink className="h-7 w-7 text-white" strokeWidth={1.75} />
            </div>

            <h1 className="text-center text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-[2.5rem]">
              Isolation
            </h1>
          </header>

          <div className="space-y-4 px-5 py-8 sm:px-10 sm:py-10">
            {points.map((text, index) => (
              <div
                key={index}
                className="group flex gap-3.5 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition-all duration-300 hover:border-slate-300 hover:bg-slate-50 hover:shadow-md hover:shadow-amber-950/20 sm:gap-5 sm:p-5"
                style={{ animation: `fade-up 0.55s ease-out ${0.08 * (index + 1)}s both` }}
              >
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-linear-to-br from-amber-400/25 via-amber-500/20 to-orange-600/25 text-amber-800 shadow-inner shadow-black/20 ring-1 ring-amber-400/35 transition-transform duration-300 group-hover:scale-105 sm:h-10 sm:w-10">
                  <Unlink className="h-5 w-5" strokeWidth={2} />
                </span>
                <p className="min-w-0 flex-1 pt-1 text-[15px] leading-[1.75] text-slate-800 sm:text-base">
                  {text}
                </p>
              </div>
            ))}
          </div>
        </article>

        <article
          className="space-y-5"
          style={{ animation: 'fade-up 0.55s ease-out 0.25s both' }}
        >
          <header className="mt-4 rounded-2xl bg-linear-to-r from-sky-600 via-indigo-600 to-violet-600 px-6 py-7 shadow-md sm:px-8">
            <h2 className="text-center text-xl font-bold tracking-tight text-white sm:text-2xl md:text-3xl leading-snug">
              Isolation (G.R. 1.02(32), S.R. 3.50)
            </h2>
          </header>

          <div className="space-y-4 px-5 py-7 sm:px-8 sm:py-9">
            {detailParagraphs.map((text, index) => (
              <div
                key={index}
                className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5"
              >
                <p className="text-[15px] leading-[1.75] text-slate-800 sm:text-base">{text}</p>
              </div>
            ))}

            <p className="pt-1 text-[15px] font-semibold leading-relaxed text-amber-800 sm:text-base">
              The following are the effective means of Isolation:
            </p>

            <ul className="space-y-3">
              {isolationMeans.map((text, index) => (
                <li
                  key={index}
                  className="flex gap-3 rounded-2xl border border-slate-200 bg-white p-4 transition-colors hover:border-slate-300 hover:bg-slate-50"
                >
                  <span className="mt-0.5 shrink-0 text-amber-300" aria-hidden>
                    →
                  </span>
                  <p className="text-[15px] leading-relaxed text-slate-800 sm:text-base">{text}</p>
                </li>
              ))}
            </ul>
          </div>
        </article>
      </div>
    </div>
  )
}

export default IsolationPage
