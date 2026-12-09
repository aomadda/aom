'use client'

import React from 'react'
import Link from 'next/link'
import { CircleCheck } from 'lucide-react'

const points = [
  'Means the permission given from a block station to a block station in rear for a train to leave the latter and approach the former; or the permission obtained by a block station from a block station in advance for a train to leave the former and proceed towards the latter. (G.R. 1.02(36))',
  'It is the permission given by the Station Master for a train to leave a station.',
  'It is the permission given to the rear Station Master for train to leave that station and come to his station, or',
  'It is the permission taken from the station in advance for train to leave his station and go to advance station.',
]

const whenToAsk = [
  "At train originating station for a passenger carrying train, ‗IS LINE CLEAR‘ shall be asked five minutes before the booked departure time.",
  "In case of a Goods train, ‗IS LINE CLEAR‘ shall be asked when the train is formed and ready in all aspects.",
  "At an Intermediate station, for all stopping trains with less than five minutes halt, ‗IS LINE CLEAR‘ shall be asked when the train is sighted.",
  "At an Intermediate station, ‗IS LINE CLEAR‘ shall be asked for a run-through train seven minutes before the train is due to pass through the station.",
  "If the running time of a run-through train is less than seven minutes, ‗IS LINE CLEAR‘ shall be asked immediately after receiving ‗Train entering block section‘ signal.",
  "The ‗IS LINE CLEAR‘ signal shall not be given until ‗Train Out of Block Section‘ signal has been received for the last preceding train.",
  'In order to avoid excessive detention to trains of lesser importance, a Mail/Express train running less than ten minutes late may be detained up to ten minutes to save a delay of 30 minutes or more for a passenger train or 45 minutes to a goods train (non-controlled section).',
  'A passenger train running less than 10 minutes late may be detained up to a total of 10 minutes to avoid a delay of 30 minutes or more of a goods train (non-controlled section).',
]



const LineClearPage = () => {
  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10 text-slate-800 sm:px-6">

      <div className="relative mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:py-16">
        <Link href="/topics/operating-material" className="text-sm font-semibold text-sky-700 hover:text-sky-800">Operating material</Link>
        <article className="space-y-5">
          <header className="mt-4 rounded-2xl bg-linear-to-r from-sky-600 via-indigo-600 to-violet-600 px-6 py-7 shadow-md sm:px-8">

            <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-linear-to-br from-amber-400/25 to-orange-600/30 ring-1 ring-amber-400/40 shadow-lg shadow-amber-950/40 animate-[soft-pulse_3.5s_ease-in-out_infinite]">
              <CircleCheck className="h-7 w-7 text-white" strokeWidth={1.75} />
            </div>

            <h1 className="text-center text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-[2.5rem]">
              Line Clear
            </h1>
          </header>

          <div className="space-y-5 px-5 py-8 sm:px-10 sm:py-10">
            <div className="space-y-4">
              {points.map((text, index) => (
                <div
                  key={index}
                  className="group flex gap-3.5 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition-all duration-300 hover:border-slate-300 hover:bg-slate-50 hover:shadow-md hover:shadow-amber-950/20 sm:gap-5 sm:p-5"
                  style={{ animation: `fade-up 0.55s ease-out ${0.08 * (index + 1)}s both` }}
                >
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-linear-to-br from-amber-400/25 via-amber-500/20 to-orange-600/25 text-amber-800 shadow-inner shadow-black/20 ring-1 ring-amber-400/35 transition-transform duration-300 group-hover:scale-105 sm:h-10 sm:w-10">
                    <CircleCheck className="h-5 w-5" strokeWidth={2} />
                  </span>
                  <p className="min-w-0 flex-1 pt-1 text-[15px] leading-[1.75] text-slate-800 sm:text-base">
                    {text}
                  </p>
                </div>
              ))}
            </div>

            <section className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5">
              <h2 className="text-base font-semibold text-amber-800 sm:text-lg">
                IS LINE CLEAR WHEN TO BE ASKED (BWM Part A-3.8, B-3.12, C-3.5)
              </h2>
              <ol className="mt-4 space-y-3">
                {whenToAsk.map((text, index) => (
                  <li
                    key={text}
                    className="flex gap-3 rounded-2xl border border-slate-200 bg-white p-4 transition-colors hover:border-slate-300 hover:bg-white sm:p-5"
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
            </section>
          </div>
        </article>
      </div>
    </div>
  )
}

export default LineClearPage
