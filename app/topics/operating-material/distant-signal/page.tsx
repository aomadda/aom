'use client'

import React from 'react'
import Link from 'next/link'
import { SignalLow } from 'lucide-react'

const points = [
  'It shall be located at an adequate distance (1000 m) in rear of the stop signal it pre-warns.',
  'In colour light signaling, it is equipped with a ‗P‘ marker.',
  'It is capable of showing Caution, Attention and Proceed aspects.',
]

const combinedIntro =
  'Under approved special instructions, a colour light Distant signal may be combined with the last Stop signal of a station in rear or with an Intermediate Block signal or with a Stop signal protecting a level crossing. When a colour Distant signal is combined:'

const combinedItems = [
  { roman: 'i', text: 'with the last Stop signal of a station in rear, or' },
  { roman: 'ii', text: 'with an Intermediate Block signal, or' },
  { roman: 'iii', text: 'with a Stop signal protecting a level crossing,' },
]

const combinedNote =
  'The ‗P‘ marker is dispensed with and normal aspect is stop and shows red light in ‗ON‘.'

const trailingPoints = [
  'Where necessary, two Distant signals may be provided in the same direction where the sectional speed is more than 110 kmph. In this case, Distant is capable of showing Attention and Proceed aspects only.',
  'Distant in double distant area is placed at 2000 m from FSS identified by ‗P‘ mark board.',
  'Whenever Double Distant signal is provided, Signal Warning Board is dispensed.',
]

const DistantSignalPage = () => {
  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10 text-slate-800 sm:px-6">

      <div className="relative mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:py-16">
        <Link href="/topics/operating-material" className="text-sm font-semibold text-sky-700 hover:text-sky-800">Operating material</Link>
        <article className="space-y-5">
          <header className="mt-4 rounded-2xl bg-linear-to-r from-sky-600 via-indigo-600 to-violet-600 px-6 py-7 shadow-md sm:px-8">

            <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-linear-to-br from-amber-400/25 to-orange-600/30 ring-1 ring-amber-400/40 shadow-lg shadow-amber-950/40 animate-[soft-pulse_3.5s_ease-in-out_infinite]">
              <SignalLow className="h-7 w-7 text-white" strokeWidth={1.75} />
            </div>

            <h1 className="text-center text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-[2.5rem] leading-snug">
              Distant Signal (G.R/S.R. 3.07)
            </h1>
          </header>

          <div className="space-y-4 px-5 py-8 sm:px-10 sm:py-10">
            {points.map((text, index) => (
              <div
                key={text}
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

            <section className="space-y-3 rounded-2xl border border-slate-200 bg-white p-4 sm:p-5">
              <p className="flex gap-3.5 text-[15px] leading-[1.75] text-slate-800 sm:text-base">
                <span className="mt-0.5 shrink-0 text-amber-300" aria-hidden>
                  →
                </span>
                <span>{combinedIntro}</span>
              </p>

              <ul className="ml-2 space-y-3 border-l border-sky-200 pl-4 sm:ml-6 sm:pl-5">
                {combinedItems.map((item) => (
                  <li
                    key={item.roman}
                    className="flex gap-3 rounded-2xl border border-slate-200 bg-white p-4 transition-colors hover:border-slate-300 hover:bg-slate-50"
                  >
                    <span className="mt-0.5 inline-flex h-7 min-w-10 shrink-0 items-center justify-center rounded-full bg-sky-600 px-2 text-xs font-bold text-white">
                      {item.roman}
                    </span>
                    <p className="pt-0.5 text-[15px] leading-relaxed text-slate-800 sm:text-base">{item.text}</p>
                  </li>
                ))}
              </ul>

              <p className="rounded-2xl border border-sky-200 bg-amber-500/10 px-4 py-3 text-[15px] font-semibold leading-relaxed text-amber-800 ring-1 ring-amber-400/15 sm:text-base">
                {combinedNote}
              </p>
            </section>

            {trailingPoints.map((text, index) => (
              <div
                key={text}
                className="group flex gap-3.5 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition-all duration-300 hover:border-slate-300 hover:bg-slate-50 hover:shadow-md hover:shadow-amber-950/20 sm:gap-5 sm:p-5"
                style={{ animation: `fade-up 0.55s ease-out ${0.08 * (index + 5)}s both` }}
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

export default DistantSignalPage
