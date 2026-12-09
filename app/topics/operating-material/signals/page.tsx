'use client'

import { ListMark } from '@/components/topics/operating-material/ListMark'
import React from 'react'
import Link from 'next/link'
import { Signal } from 'lucide-react'

const fourTypes = [
  { roman: 'I', title: 'FIXED SIGNALS' },
  { roman: 'II', title: 'HAND SIGNALS' },
  { roman: 'III', title: 'DETONATING SIGNALS' },
  { roman: 'IV', title: 'FLARE (WARNING SIGNALS)' },
]

const stopSignalSubtypes = [
  { letter: 'a', text: 'Reception Signals = Outer, Home, Routing signals' },
  { letter: 'b', text: 'Despatch Signals = Starter, Advanced starter signals' },
  { letter: 'c', text: 'Other Signals = Gate, IB, Automatic signals' },
]

const handSignals = [
  { roman: 'i', text: 'Hand signal flags' },
  { roman: 'ii', text: 'Hand signal lamp' },
  { roman: 'iii', text: 'Bare hands' },
]





const SignalsPage = () => {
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
              Signals
            </h1>
          </header>

          <div className="space-y-6 px-5 py-8 sm:px-10 sm:py-10">
            <p className="rounded-2xl border border-sky-200 bg-amber-500/10 px-4 py-3 text-[15px] font-semibold leading-relaxed text-amber-800 ring-1 ring-amber-400/15 sm:text-base">
              In the Indian Railways, there are four types of signals
            </p>

            <ul className="grid gap-3 sm:grid-cols-2">
              {fourTypes.map((item, index) => (
                <li
                  key={item.roman}
                  className="flex items-center gap-3.5 rounded-2xl border border-slate-200 bg-white p-4 transition-colors hover:border-slate-300 hover:bg-slate-50"
                  style={{ animation: `fade-up 0.55s ease-out ${0.08 * (index + 1)}s both` }}
                >
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-sky-600 text-sm font-bold text-white">
                    {item.roman}
                  </span>
                  <span className="text-[15px] font-semibold leading-snug text-slate-800 sm:text-base">
                    {item.title}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </article>

        <article
          className="space-y-5"
          style={{ animation: 'fade-up 0.55s ease-out 0.2s both' }}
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
          style={{ animation: 'fade-up 0.55s ease-out 0.3s both' }}
        >
          <header className="mt-4 rounded-2xl bg-linear-to-r from-sky-600 via-indigo-600 to-violet-600 px-6 py-7 shadow-md sm:px-8">
            <h2 className="text-center text-xl font-bold tracking-tight text-white sm:text-2xl md:text-3xl leading-snug">
              HAND SIGNALS
            </h2>
          </header>

          <ul className="space-y-3 px-5 py-7 sm:px-8 sm:py-9">
            {handSignals.map((item) => (
              <li
                key={item.roman}
                className="flex gap-3 rounded-2xl border border-slate-200 bg-white p-4 transition-colors hover:border-slate-300 hover:bg-slate-50"
              >
                <span className="mt-0.5 inline-flex h-7 min-w-7 shrink-0 items-center justify-center rounded-full bg-sky-600 px-2 text-xs font-bold text-white">
                  {item.roman}
                </span>
                <p className="pt-0.5 text-[15px] leading-relaxed text-slate-800 sm:text-base">{item.text}</p>
              </li>
            ))}
          </ul>
        </article>

        <div className="mt-8 grid gap-5 sm:grid-cols-2">
          <article
            className="space-y-5"
            style={{ animation: 'fade-up 0.55s ease-out 0.4s both' }}
          >
            <header className="mt-4 rounded-2xl bg-linear-to-r from-sky-600 via-indigo-600 to-violet-600 px-6 py-7 shadow-md sm:px-8">
              <div className="absolute inset-x-6 top-0 h-px bg-linear-to-r from-transparent via-amber-400/40 to-transparent" />
              <h2 className="text-center text-lg font-bold tracking-tight text-white sm:text-xl leading-snug">
                DETONATING SIGNALS
              </h2>
            </header>
            <div className="px-5 py-6 sm:px-6">
              <p className="rounded-2xl border border-slate-200 bg-white p-4 text-center text-[15px] leading-relaxed text-slate-800 sm:text-base">
                Detonators
              </p>
            </div>
          </article>

          <article
            className="space-y-5"
            style={{ animation: 'fade-up 0.55s ease-out 0.45s both' }}
          >
            <header className="mt-4 rounded-2xl bg-linear-to-r from-sky-600 via-indigo-600 to-violet-600 px-6 py-7 shadow-md sm:px-8">
              <div className="absolute inset-x-6 top-0 h-px bg-linear-to-r from-transparent via-amber-400/40 to-transparent" />
              <h2 className="text-center text-lg font-bold tracking-tight text-white sm:text-xl leading-snug">
                FLARE (WARNING) SIGNALS
              </h2>
            </header>
            <div className="px-5 py-6 sm:px-6">
              <p className="rounded-2xl border border-slate-200 bg-white p-4 text-center text-[15px] leading-relaxed text-slate-800 sm:text-base">
                Red flag, Red flashing lamp
              </p>
            </div>
          </article>

          

          
        </div>
      </div>
    </div>
  )
}

export default SignalsPage
