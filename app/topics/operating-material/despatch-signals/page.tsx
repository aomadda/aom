'use client'

import React from 'react'
import Link from 'next/link'
import { LogOut } from 'lucide-react'

const points = ['Despatch Signals = Starter, Advanced starter signals']

const generalInfo = [
  'G.R. 3.36 & SR there under: A signal which has been taken ‗off‘ for passage of a train shall not be placed to ‗ON‘ until the whole of the train which it controls has passed it, except in case of emergency to avert an accident.',
  'Where starter and advanced starter taken ‗off‘ for departing trains (i.e., trains starting from station after coming to stop) are required to be put back for the purpose of movement of another train for precedence or crossing, shall be put back to ‗ON‘ position and thereafter the Loco Pilot of that train shall be advised by on-duty Station Master through a secured means of communication (specified under special instructions) or through a written memo and his acknowledgement to the effect that the said signals have been replaced to ‗ON‘ and that the Loco Pilot shall not start.',
  'Till such time, points on the route set shall not be altered except to avert an accident.',
]

const receptionPassedOn = [
  'Whenever a train passes a reception signal at ‗ON‘, partly/completely without proper authority and comes to a stop short of usual berthing place, all the gears that are detected by that signal shall be treated as non-interlocked.',
  'Before authorising the train to restart, the Station Master shall ensure that all the points in the route are set correctly, clamped and padlocked, and any LC gate in between is closed under exchange of PN.',
  'The Station Master after satisfying himself that everything is safe, shall issue a ―restart memo‖ countersigned by guard and T/369(3b) to the Loco Pilot authorising him to restart and draw the train up to next stop signal or where the train is required to stand.',
  'A competent Railway servant in uniform shall be deputed at the first facing point, for the train which is going to encounter, for exhibiting PHS.',
]

const starterIntermediate = [
  'When leaving a station, if a train is brought to a stand after passing, partly or completely, the starter/intermediate starter at ‗ON‘:',
  'The Station Master shall after satisfying himself that everything is safe (closure of LC gates & clamping and padlocking etc.) for the train to leave, issue a T/369(3b) plus restart memo countersigned by the Guard to LP.',
  'Exhibition of PHS at the foot of the signal.',
]

const advanceStarterLss = [
  'LP stopped after passing advance starter or LSS partly.',
  'The Station Master shall after satisfying himself that everything is safe (closure of LC gates & clamping and padlocking if any etc.) for the train to leave.',
  'The Station Master shall authorise LP to restart by issuing a Combined Authority i.e., PLCT (T/C or T/D 1425) plus restart memo counter signed by guard.',
]

const DespatchSignalsPage = () => {
  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10 text-slate-800 sm:px-6">

      <div className="relative mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:py-16">
        <Link href="/topics/operating-material" className="text-sm font-semibold text-sky-700 hover:text-sky-800">Operating material</Link>
        <article className="space-y-5">
          <header className="mt-4 rounded-2xl bg-linear-to-r from-sky-600 via-indigo-600 to-violet-600 px-6 py-7 shadow-md sm:px-8">

            <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-linear-to-br from-amber-400/25 to-orange-600/30 ring-1 ring-amber-400/40 shadow-lg shadow-amber-950/40 animate-[soft-pulse_3.5s_ease-in-out_infinite]">
              <LogOut className="h-7 w-7 text-white" strokeWidth={1.75} />
            </div>

            <h1 className="text-center text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-[2.5rem]">
              Despatch Signals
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
                  <LogOut className="h-5 w-5" strokeWidth={2} />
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
          style={{ animation: 'fade-up 0.55s ease-out 0.2s both' }}
        >
          <header className="mt-4 rounded-2xl bg-linear-to-r from-sky-600 via-indigo-600 to-violet-600 px-6 py-7 shadow-md sm:px-8">
            <h2 className="text-center text-xl font-bold tracking-tight text-white sm:text-2xl md:text-3xl leading-snug">
              General Information
            </h2>
          </header>

          <ul className="space-y-3 px-5 py-7 sm:px-8 sm:py-9">
            {generalInfo.map((text) => (
              <li
                key={text}
                className="flex gap-3 rounded-2xl border border-slate-200 bg-white p-4 transition-colors hover:border-slate-300 hover:bg-slate-50 sm:p-5"
              >
                <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-sky-600 text-sm font-bold text-white">
                  ✓
                </span>
                <p className="text-[15px] leading-[1.75] text-slate-800 sm:text-base">{text}</p>
              </li>
            ))}
          </ul>
        </article>

        <article
          className="space-y-5"
          style={{ animation: 'fade-up 0.55s ease-out 0.28s both' }}
        >
          <header className="mt-4 rounded-2xl bg-linear-to-r from-sky-600 via-indigo-600 to-violet-600 px-6 py-7 shadow-md sm:px-8">
            <h2 className="text-center text-xl font-bold tracking-tight text-white sm:text-2xl leading-snug">
              SR 3.69.7: Procedure for Dealing a Train That Has Passed Reception Signal at “ON” (AS NO 16 I.22 of 14.06.24)
            </h2>
          </header>

          <ol className="space-y-3 px-5 py-7 sm:px-8 sm:py-9">
            {receptionPassedOn.map((text, index) => (
              <li
                key={text}
                className="flex gap-3 rounded-2xl border border-slate-200 bg-white p-4 transition-colors hover:border-slate-300 hover:bg-slate-50 sm:p-5"
              >
                <span className="mt-0.5 inline-flex h-7 min-w-7 shrink-0 items-center justify-center rounded-full bg-sky-600 px-2 text-xs font-bold text-white">
                  {index + 1}
                </span>
                <p className="pt-0.5 text-[15px] leading-[1.75] text-slate-800 sm:text-base">{text}</p>
              </li>
            ))}
          </ol>
        </article>

        <article
          className="space-y-5"
          style={{ animation: 'fade-up 0.55s ease-out 0.36s both' }}
        >
          <header className="mt-4 rounded-2xl bg-linear-to-r from-sky-600 via-indigo-600 to-violet-600 px-6 py-7 shadow-md sm:px-8">
            <h2 className="text-center text-xl font-bold tracking-tight text-white sm:text-2xl leading-snug">
              SR 3.70.2: Procedure for Dealing a Train Brought to a Stand That Has Passed the Departure Signal at „ON‟
            </h2>
          </header>

          <div className="space-y-8 px-5 py-7 sm:px-8 sm:py-9">
            <section className="space-y-3">
              <h3 className="border-l-4 border-amber-500/70 pl-3 text-lg font-bold text-amber-800 sm:text-xl">
                Starter or Intermediate Starter (AS NO 16 I.24 of 14.06.24)
              </h3>
              <ol className="space-y-3">
                {starterIntermediate.map((text, index) => (
                  <li
                    key={text}
                    className="flex gap-3 rounded-2xl border border-slate-200 bg-white p-4 transition-colors hover:border-slate-300 hover:bg-slate-50 sm:p-5"
                  >
                    <span className="mt-0.5 inline-flex h-7 min-w-7 shrink-0 items-center justify-center rounded-full bg-sky-600 px-2 text-xs font-bold text-white">
                      {index + 1}
                    </span>
                    <p className="pt-0.5 text-[15px] leading-[1.75] text-slate-800 sm:text-base">{text}</p>
                  </li>
                ))}
              </ol>
            </section>

            <section className="space-y-3">
              <h3 className="border-l-4 border-amber-500/70 pl-3 text-lg font-bold text-amber-800 sm:text-xl">
                Advance Starter/LSS:
              </h3>
              <ol className="space-y-3">
                {advanceStarterLss.map((text, index) => (
                  <li
                    key={text}
                    className="flex gap-3 rounded-2xl border border-slate-200 bg-white p-4 transition-colors hover:border-slate-300 hover:bg-slate-50 sm:p-5"
                  >
                    <span className="mt-0.5 inline-flex h-7 min-w-7 shrink-0 items-center justify-center rounded-full bg-sky-600 px-2 text-xs font-bold text-white">
                      {index + 1}
                    </span>
                    <p className="pt-0.5 text-[15px] leading-[1.75] text-slate-800 sm:text-base">{text}</p>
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

export default DespatchSignalsPage
