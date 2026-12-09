'use client'

import React from 'react'
import Link from 'next/link'
import { Play } from 'lucide-react'

const items = [
  {
    roman: 'i',
    text: 'When a train leaving a station is guided by only one starting signal, it becomes the Last Stop Signal (LSS) of the station and is called the Starter.',
  },
  {
    roman: 'ii',
    text: 'Where starters are provided for individual lines, they shall be fixed so as to protect the first facing point or the fouling mark.',
  },
  {
    roman: 'iii',
    text: 'Provision of Starter is compulsory at class ‗B‘ station on double line and at a class ‗A‘ station.',
  },
  {
    roman: 'iv',
    text: 'At a station, if a single starter is provided for a group of two or more lines, it is called Common Starter.',
  },
  {
    roman: 'v',
    text: 'If a starter is provided between first starter and advanced starter at a converging junction protecting the points, it is called as Intermediate Starter.',
  },
  {
    roman: 'vi',
    text: 'If a bracketed or a single arm with a route indicator is provided at diverging lines, it is called as Routing Starter.',
  },
  {
    roman: 'vii',
    text: 'When Advanced Starter is provided, Starters (free) can be taken off for shunting purpose.',
  },
]

const despatchWays = [
  'By taking off calling-on signal where provided, or',
  'By authorising the Loco Pilot with T/369(3b) plus Proceed Hand Signal (PHS) at the foot of the signal, duly ensuring correct setting, clamping, and padlocking of the points over the route.',
]

const combinedAuthority =
  'In case starter or intermediate starter along with advance starter is defective, SM shall issue Combined Authority as per direction-wise (T/C or T/D 1425), which must be printed only.'
const StarterSignalPage = () => {
  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10 text-slate-800 sm:px-6">

      <div className="relative mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:py-16">
        <Link href="/topics/operating-material" className="text-sm font-semibold text-sky-700 hover:text-sky-800">Operating material</Link>
        <article className="space-y-5">
          <header className="mt-4 rounded-2xl bg-linear-to-r from-sky-600 via-indigo-600 to-violet-600 px-6 py-7 shadow-md sm:px-8">

            <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-linear-to-br from-amber-400/25 to-orange-600/30 ring-1 ring-amber-400/40 shadow-lg shadow-amber-950/40 animate-[soft-pulse_3.5s_ease-in-out_infinite]">
              <Play className="h-7 w-7 text-white" strokeWidth={1.75} />
            </div>

            <h1 className="text-center text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-[2.5rem]">
              Starter Signal
            </h1>
          </header>

          <ul className="space-y-3 px-5 py-8 sm:px-10 sm:py-10">
            {items.map((item, index) => (
              <li
                key={item.roman}
                className="flex gap-3 rounded-2xl border border-slate-200 bg-white p-4 transition-colors hover:border-slate-300 hover:bg-slate-50 sm:p-5"
                style={{ animation: `fade-up 0.55s ease-out ${0.06 * (index + 1)}s both` }}
              >
                <span className="mt-0.5 inline-flex h-7 min-w-8 shrink-0 items-center justify-center rounded-full bg-sky-600 px-2 text-xs font-bold text-white">
                  {item.roman}
                </span>
                <p className="pt-0.5 text-[15px] leading-[1.75] text-slate-800 sm:text-base">{item.text}</p>
              </li>
            ))}
          </ul>
        </article>

        <article
          className="space-y-5"
          style={{ animation: 'fade-up 0.55s ease-out 0.25s both' }}
        >
          <header className="mt-4 rounded-2xl bg-linear-to-r from-sky-600 via-indigo-600 to-violet-600 px-6 py-7 shadow-md sm:px-8">
            <h2 className="text-center text-xl font-bold tracking-tight text-white sm:text-2xl md:text-3xl leading-snug">
              Departure Signal Defective (G.R. & S.R. 3.70)
            </h2>
          </header>

          <div className="space-y-4 px-5 py-7 sm:px-8 sm:py-9">
            <h3 className="border-l-4 border-amber-500/70 pl-3 text-lg font-bold text-amber-800 sm:text-xl">
              Starter / Intermediate Starter Defective (AS NO 16 I.23 of 14.06.24)
            </h3>

            <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5">
              <div className="flex gap-3">
                <span className="mt-0.5 shrink-0 text-amber-300" aria-hidden>
                  →
                </span>
                <p className="text-[15px] leading-[1.75] text-slate-800 sm:text-base">
                  Train shall be brought to a stand and train can be despatched:
                </p>
              </div>

              <ul className="mt-3 space-y-2.5 sm:pl-8">
                {despatchWays.map((text) => (
                  <li
                    key={text}
                    className="flex gap-3 rounded-xl border border-slate-200 bg-white p-3.5"
                  >
                    <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-sky-600 text-sm font-bold text-white">
                      ✓
                    </span>
                    <p className="text-[15px] leading-[1.75] text-slate-800 sm:text-base">{text}</p>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex gap-3 rounded-2xl border border-slate-200 bg-white p-4 transition-colors hover:border-slate-300 hover:bg-slate-50 sm:p-5">
              <span className="mt-0.5 shrink-0 text-amber-300" aria-hidden>
                →
              </span>
              <p className="text-[15px] leading-[1.75] text-slate-800 sm:text-base">{combinedAuthority}</p>
            </div>
          </div>
        </article>
      </div>
    </div>
  )
}

export default StarterSignalPage
