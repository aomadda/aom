'use client'

import React from 'react'
import Link from 'next/link'
import { ShieldCheck } from 'lucide-react'

const points = [
  'Means a radio communication-based control system, provided as an additional aid to Loco Pilots of functional Kavach fitted locomotives, in Kavach territory, the use of which shall in no way infringe or override the provisions (codes and manuals) of regular train operation required to be followed by Loco Pilot. (AS 20)',
]

const KavachPage = () => {
  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10 text-slate-800 sm:px-6">

      <div className="relative mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:py-16">
        <Link href="/topics/operating-material" className="text-sm font-semibold text-sky-700 hover:text-sky-800">Operating material</Link>
        <article className="space-y-5">
          <header className="mt-4 rounded-2xl bg-linear-to-r from-sky-600 via-indigo-600 to-violet-600 px-6 py-7 shadow-md sm:px-8">

            <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-linear-to-br from-amber-400/25 to-orange-600/30 ring-1 ring-amber-400/40 shadow-lg shadow-amber-950/40 animate-[soft-pulse_3.5s_ease-in-out_infinite]">
              <ShieldCheck className="h-7 w-7 text-white" strokeWidth={1.75} />
            </div>

            <h1 className="text-center text-2xl font-bold tracking-tight text-white sm:text-3xl md:text-4xl leading-snug">
              Indian Railway Automatic Train Protection System (IR-ATP) (Kavach)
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
                  <ShieldCheck className="h-5 w-5" strokeWidth={2} />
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
              S.R. 3.26.4
            </h2>
          </header>

          <div className="space-y-4 px-5 py-7 sm:px-8 sm:py-9">
            <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5">
              <p className="text-[15px] leading-[1.75] text-slate-800 sm:text-base">
                In IR-ATP (Kavach) territory, whenever a new signal is installed or an existing signal is shifted/modified, the Signal Sighting Committee must inspect and certify that the line-side signal position and aspect correctly correspond with the on-board signal and its aspect shown on the DMI of an IR-ATP–fitted loco before commissioning.
              </p>
            </div>
            <div className="rounded-2xl border border-sky-200 bg-amber-500/10 px-4 py-3 ring-1 ring-amber-400/15 sm:px-5 sm:py-4">
              <p className="text-[15px] font-semibold leading-relaxed text-amber-800 sm:text-base">
                A Kavach-fitted loco must be used for Signal Sighting Committee inspections at least once every quarter.
              </p>
            </div>
          </div>
        </article>
      </div>
    </div>
  )
}

export default KavachPage
