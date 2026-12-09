'use client'

import { ListMark } from '@/components/topics/operating-material/ListMark'
import React from 'react'
import Link from 'next/link'
import { Signal } from 'lucide-react'

const points = [
  'Means a signal of fixed location indicating a condition affecting the movement of a train and includes a semaphore arm or disc or fixed light for use by day and fixed light for use by night. (G.R. 1.02(21))',
  'It indicates the condition in different positions for controlling the movement of trains.',
  'There are many types of fixed signals like permissive signals, stop signals, subsidiary signals and duplicate signals. Their place is fixed.',
  'They are designed to use during both day and night.',
  'Fixed signals when fixed must be visible to loco pilots.',
  'They are fixed on left side of track generally.',
]

const stopSignalSubtypes = [
  { letter: 'a', text: 'Reception Signals = Outer, Home, Routing signals' },
  { letter: 'b', text: 'Despatch Signals = Starter, Advanced starter signals' },
  { letter: 'c', text: 'Other Signals = Gate, IB, Automatic signals' },
]

const FixedSignalPage = () => {
  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10 text-slate-800 sm:px-6">

      <div className="relative mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:py-16">
        <Link href="/topics/operating-material" className="text-sm font-semibold text-sky-700 hover:text-sky-800">Operating material</Link>
        <article className="space-y-5">
          <header className="mt-4 rounded-2xl bg-linear-to-r from-sky-600 via-indigo-600 to-violet-600 px-6 py-7 shadow-md sm:px-8">

            <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-linear-to-br from-amber-400/25 to-orange-600/30 ring-1 ring-amber-400/40 shadow-lg shadow-amber-950/40 animate-[soft-pulse_3.5s_ease-in-out_infinite]">
              <Signal className="h-7 w-7 text-white" strokeWidth={1.75} />
            </div>

            <h1 className="text-center text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-[2.5rem]">
              Fixed Signal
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
                  <Signal className="h-5 w-5" strokeWidth={2} />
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
              FIXED SIGNALS
            </h2>
          </header>

          <div className="space-y-5 px-5 py-7 sm:px-8 sm:py-9">
            <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5">
              <p className="flex gap-3 text-[15px] leading-relaxed text-slate-800 sm:text-base">
                <ListMark>i</ListMark>
                <span>Permissive Signals = Warner, Distant signals</span>
              </p>
            </div>

            <section className="space-y-3">
              <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5">
                <p className="flex gap-3 text-[15px] leading-relaxed text-slate-800 sm:text-base">
                  <ListMark>ii</ListMark>
                  <span>Stop Signals = Reception, Despatch, Other Signals</span>
                </p>
              </div>
              <ul className="ml-2 space-y-3 border-l border-sky-200 pl-4 sm:ml-4 sm:pl-5">
                {stopSignalSubtypes.map((item) => (
                  <li
                    key={item.letter}
                    className="flex gap-3 rounded-2xl border border-slate-200 bg-white p-4 transition-colors hover:border-slate-300 hover:bg-slate-50"
                  >
                    <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-sky-600 text-xs font-bold text-white">
                      {item.letter}
                    </span>
                    <p className="text-[15px] leading-relaxed text-slate-800 sm:text-base">{item.text}</p>
                  </li>
                ))}
              </ul>
            </section>

            <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5">
              <p className="flex gap-3 text-[15px] leading-relaxed text-slate-800 sm:text-base">
                <ListMark>iii</ListMark>
                <span>Subsidiary Signals = Calling On, Shunt, Co-acting, Repeating signals</span>
              </p>
            </div>
          </div>
        </article>

        <article
          className="space-y-5"
          style={{ animation: 'fade-up 0.55s ease-out 0.35s both' }}
        >
          <header className="mt-4 rounded-2xl bg-linear-to-r from-sky-600 via-indigo-600 to-violet-600 px-6 py-7 shadow-md sm:px-8">
            <h2 className="text-center text-xl font-bold tracking-tight text-white sm:text-2xl md:text-3xl leading-snug">
              Minimum Equipment of Fixed Signals on Single Line
            </h2>
          </header>

          <div className="space-y-4 px-5 py-7 sm:px-8 sm:py-9">
            <p className="rounded-2xl border border-slate-200 bg-white p-4 text-[15px] leading-[1.75] text-slate-800 sm:p-5 sm:text-base">
              The minimum equipment of fixed signals to be provided on a single line for each
              direction at a station shall be:
            </p>

            <ul className="grid gap-3 sm:grid-cols-2">
              {[
                { label: 'i', text: 'A home signal' },
                { label: 'ii', text: 'A starter signal' },
              ].map((item, index) => (
                <li
                  key={item.label}
                  className="group relative overflow-hidden rounded-xl border border-amber-500/20 bg-linear-to-br from-slate-950/70 via-slate-900/50 to-amber-950/20 p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-amber-400/40 hover:shadow-lg hover:shadow-amber-950/30"
                  style={{ animation: `fade-up 0.5s ease-out ${0.4 + index * 0.06}s both` }}
                >
                  <div className="flex items-start gap-3">
                    <span className="inline-flex h-9 min-w-9 shrink-0 items-center justify-center rounded-lg bg-linear-to-br from-amber-400/30 to-orange-600/30 px-1.5 text-sm font-bold text-amber-800 ring-1 ring-amber-400/40 transition-transform duration-300 group-hover:scale-105">
                      {item.label}
                    </span>
                    <p className="pt-1.5 text-[15px] font-medium leading-[1.65] text-slate-800 sm:text-base">
                      {item.text}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </article>
      </div>
    </div>
  )
}

export default FixedSignalPage
