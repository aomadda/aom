'use client'

import React from 'react'
import Link from 'next/link'
import { Workflow } from 'lucide-react'

const systems = [
  { label: 'a', text: 'The Absolute Block System' },
  { label: 'b', text: 'The Automatic Block System' },
  { label: 'c', text: 'The Following Trains System' },
  { label: 'd', text: 'The Pilot Guard System' },
  { label: 'e', text: 'The Train-Staff and Ticket System' },
  { label: 'f', text: 'The One Train Only System' },
]

const SystemOfWorkingPage = () => {
  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10 text-slate-800 sm:px-6">

      <div className="relative mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:py-16">
        <Link href="/topics/operating-material" className="text-sm font-semibold text-sky-700 hover:text-sky-800">Operating material</Link>
        <article className="space-y-5">
          <header className="mt-4 rounded-2xl bg-linear-to-r from-sky-600 via-indigo-600 to-violet-600 px-6 py-7 shadow-md sm:px-8">

            <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-linear-to-br from-amber-400/25 to-orange-600/30 ring-1 ring-amber-400/40 shadow-lg shadow-amber-950/40 animate-[soft-pulse_3.5s_ease-in-out_infinite]">
              <Workflow className="h-7 w-7 text-white" strokeWidth={1.75} />
            </div>

            <h1 className="text-center text-xl font-bold tracking-tight text-white sm:text-2xl md:text-3xl leading-snug">
              What is System of Working?
            </h1>
            <p className="mx-auto mt-4 max-w-3xl text-center text-[15px] leading-[1.75] text-slate-800 sm:text-base">
              How many systems are there in Indian Railway and South Central Railway? (G.R. /
              S.R. 7.01)
            </p>
          </header>

          <div className="space-y-4 px-5 py-8 sm:px-10 sm:py-10">
            <div
              className="flex gap-3 rounded-2xl border border-slate-200 bg-white p-4 transition-colors hover:border-slate-300 hover:bg-slate-50 sm:p-5"
              style={{ animation: 'fade-up 0.55s ease-out 0.04s both' }}
            >
              <span className="mt-0.5 inline-flex h-7 min-w-7 shrink-0 items-center justify-center rounded-full bg-sky-600 px-2 text-xs font-bold text-white">
                1
              </span>
              <p className="pt-0.5 text-[15px] leading-[1.75] text-slate-800 sm:text-base">
                System of working means the system adopted for the time being for working of trains
                on any portion of railway. (G.R. / S.R. 7.01)
              </p>
            </div>

            <div
              className="rounded-2xl border border-slate-200 bg-white p-4 transition-colors hover:border-slate-300 hover:bg-slate-50 sm:p-5"
              style={{ animation: 'fade-up 0.55s ease-out 0.08s both' }}
            >
              <div className="flex gap-3">
                <span className="mt-0.5 inline-flex h-7 min-w-7 shrink-0 items-center justify-center rounded-full bg-sky-600 px-2 text-xs font-bold text-white">
                  2
                </span>
                <p className="pt-0.5 text-[15px] leading-[1.75] text-slate-800 sm:text-base">
                  On Indian Railway, all trains working between stations shall be worked on one of
                  the following systems, namely:
                </p>
              </div>

              <ul className="mt-5 grid gap-3 sm:ml-12 sm:grid-cols-2">
                {systems.map((item, index) => (
                  <li
                    key={item.label}
                    className="group relative overflow-hidden rounded-xl border border-amber-500/20 bg-linear-to-br from-slate-950/70 via-slate-900/50 to-amber-950/20 p-3.5 transition-all duration-300 hover:-translate-y-0.5 hover:border-amber-400/40 hover:bg-white hover:shadow-lg hover:shadow-amber-950/30 sm:p-4"
                    style={{ animation: `fade-up 0.5s ease-out ${0.1 + index * 0.05}s both` }}
                  >
                    <div className="flex items-start gap-3">
                      <span className="inline-flex h-9 min-w-9 shrink-0 items-center justify-center rounded-lg bg-linear-to-br from-amber-400/30 to-orange-600/30 px-1.5 text-sm font-bold text-amber-800 shadow-inner shadow-black/20 ring-1 ring-amber-400/40 transition-transform duration-300 group-hover:scale-105">
                        {item.label}
                      </span>
                      <p className="min-w-0 flex-1 pt-1.5 text-[15px] font-medium leading-[1.65] text-slate-800 sm:text-base">
                        {item.text}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </article>
      </div>
    </div>
  )
}

export default SystemOfWorkingPage
