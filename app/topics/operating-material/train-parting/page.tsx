'use client'

import React from 'react'
import Link from 'next/link'
import { Unlink } from 'lucide-react'

const points = [
  'The Loco Pilot shall keep first portion on run if possible until the rear portion comes to a stand.',
  'Loco Pilot shall sound —o —o whistle to inform Guard.',
  'If it is necessary to proceed, act as per the aspects of the gate/station signals.',
  'Guard shall apply hand brake.',
  'Loco Pilot of banking engine if available shall stop rear portion and give —o —o.',
  'The Guard shall indicate the parting by waving in repeated motions a green flag by day or a white light by night up and down vertically as high and as low as possible.',
  'If both the portions have come to a stand, the guard shall protect the rear portion as per the rules and take necessary precautions to secure the vehicles.',
  'If it is possible and safe to couple the portions, the train shall be coupled with due caution; otherwise, it shall be worked in two portions by issuing T/609.',
  'If it is necessary to proceed to station ahead, Loco Pilot shall give —o —o whistle repeatedly.',
  'SM shall admit the train on a vacant line, place 3 detonators to attract the attention of Guard and try to stop second portion by applying brakes, by heaping up earth, or divert it to a vacant loop or siding line.',
  'If SM notices train parting, he shall wave a green flag by day or a white light by night up and down vertically as high and as low as possible.',
  'Tonnage shall be jointly checked by the guard and Loco Pilot and also by SM.',
]

const TrainPartingPage = () => {
  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10 text-slate-800 sm:px-6">

      <div className="relative mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:py-16">
        <Link href="/topics/operating-material" className="text-sm font-semibold text-sky-700 hover:text-sky-800">Operating material</Link>
        <article className="space-y-5">
          <header className="mt-4 rounded-2xl bg-linear-to-r from-sky-600 via-indigo-600 to-violet-600 px-6 py-7 shadow-md sm:px-8">

            <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-linear-to-br from-amber-400/25 to-orange-600/30 ring-1 ring-amber-400/40 shadow-lg shadow-amber-950/40 animate-[soft-pulse_3.5s_ease-in-out_infinite]">
              <Unlink className="h-7 w-7 text-white" strokeWidth={1.75} />
            </div>

            <h1 className="text-center text-xl font-bold tracking-tight text-white sm:text-2xl md:text-3xl leading-snug">
              Train Parted in Block Section (G.R./S.R. 6.08)
            </h1>
          </header>

          <ol className="space-y-3 px-5 py-8 sm:px-10 sm:py-10">
            {points.map((text, index) => (
              <li
                key={text}
                className="flex gap-3 rounded-2xl border border-slate-200 bg-white p-4 transition-colors hover:border-slate-300 hover:bg-slate-50 sm:p-5"
                style={{ animation: `fade-up 0.55s ease-out ${0.04 * (index + 1)}s both` }}
              >
                <span className="mt-0.5 inline-flex h-7 min-w-7 shrink-0 items-center justify-center rounded-full bg-sky-600 px-2 text-xs font-bold text-white">
                  {index + 1}
                </span>
                <p className="pt-0.5 text-[15px] leading-[1.75] text-slate-800 sm:text-base">
                  {text}
                </p>
              </li>
            ))}
          </ol>
        </article>
      </div>
    </div>
  )
}

export default TrainPartingPage
