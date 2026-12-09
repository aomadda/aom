'use client'

import React from 'react'
import Link from 'next/link'
import { MoveRight } from 'lucide-react'

const passengerCases = [
  'When a train meets with accident or in emergency, working of relief/transshipping trains.',
  'If it is not possible to proceed further due to floods, breaches, landslides, etc.',
  'To pick up an injured passenger or a person knocked down by the train, if considered necessary.',
]

const goodsCases = [
  'In connection with working of material trains.',
  'Engine unable to haul the load.',
  'Trains are required to work to the point of obstruction.',
  'Working of relief/transshipping trains during accidents.',
  'If it is not possible to proceed further due to floods, breaches, landslides, etc.',
]

const procedurePoints = [
  'The Guard/Loco Pilot shall contact SMs/SCOR/TPC telephonically and obtain permission to push back.',
  'Such permission will be given by rear Station Master after ensuring that LC gates are closed, supported by Private Number.',
  'If Guard/Loco Pilot cannot contact SMs/SCOR/TPC, the Guard/Assistant Loco Pilot shall walk to the nearest station. SM of the station shall issue caution order permitting pushing back after obtaining permission from Station Master in rear, supported by Private Number.',
  'The Guard shall travel in the leading vehicle if it is fitted with brake valve or handbrake; if not, travel in the nearest vehicle fitted with brake valve.',
  'The speed of the train is restricted to 25 kmph when guard is traveling in the leading vehicle, 8 kmph when guard is not traveling in the leading vehicle and walking speed without BV.',
  'The Guard of the pushing train shall keep a good lookout and also shall ascertain LC gates‘ closure and is responsible to warn passengers.',
  'Guard continuously whistles, keeps sharp lookout while passing through tunnels, bridges and cuttings and be prepared to stop train short of any obstruction and continuously exhibit Proceed Hand Signal (PHS).',
  'In the absence of PHS, Loco Pilot to stop train at once and ascertain the cause.',
  'When goods train is worked without Guard, such duties of Guard shall be performed by Assistant Loco Pilot (ALP).',
  'For goods train without brake van, Guard to walk by side of track in rear of last vehicle, exhibiting PHS continuously, Loco Pilot to proceed with walking speed.',
  'On single line, train shall be received by taking off reception signals.',
  'On double line, after ensuring that the train has come to a stop at the same line LSS or opposite line FSS whichever signal comes across first, train may be received on Pilot In Memo after correct setting, clamping and padlocking of the points.',
  'This rule shall not apply to a train the leading vehicle of which is equipped with driving apparatus (push-pull train).',
  'This rule shall not apply to an engine, assisting in rear of train (without being attached).',
  'Patrol or search light special with one or more vehicles in front of the engine may be permitted to run at a maximum speed of 40 kmph.',
]

const EnginePushingPage = () => {
  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10 text-slate-800 sm:px-6">

      <div className="relative mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:py-16">
        <Link href="/topics/operating-material" className="text-sm font-semibold text-sky-700 hover:text-sky-800">Operating material</Link>
        <article className="space-y-5">
          <header className="mt-4 rounded-2xl bg-linear-to-r from-sky-600 via-indigo-600 to-violet-600 px-6 py-7 shadow-md sm:px-8">

            <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-linear-to-br from-amber-400/25 to-orange-600/30 ring-1 ring-amber-400/40 shadow-lg shadow-amber-950/40 animate-[soft-pulse_3.5s_ease-in-out_infinite]">
              <MoveRight className="h-7 w-7 text-white" strokeWidth={1.75} />
            </div>

            <h1 className="text-center text-xl font-bold tracking-tight text-white sm:text-2xl md:text-3xl leading-snug">
              G.R. & S.R. 4.12 Engine Pushing
            </h1>
          </header>

          <div className="space-y-3 px-5 py-8 sm:px-10 sm:py-10">
            <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5">
              <div className="flex gap-3">
                <span className="mt-0.5 inline-flex h-7 min-w-7 shrink-0 items-center justify-center rounded-full bg-sky-600 px-2 text-xs font-bold text-white">
                  1
                </span>
                <p className="pt-0.5 text-[15px] leading-[1.75] text-slate-800 sm:text-base">
                  Engine pushing outside station limits may be permitted in the following circumstances:
                </p>
              </div>

              <div className="mt-4 space-y-4 sm:pl-12">
                <section className="space-y-2.5 rounded-xl border border-slate-200 bg-white p-3.5 sm:p-4">
                  <p className="flex gap-3 text-[15px] font-semibold leading-[1.75] text-amber-800 sm:text-base">
                    <span className="inline-flex h-7 min-w-8 shrink-0 items-center justify-center rounded-lg bg-linear-to-br from-amber-400/20 to-orange-600/20 text-xs font-bold text-amber-800/90 ring-1 ring-amber-400/30">
                      i
                    </span>
                    <span>Passenger Trains</span>
                  </p>
                  <ul className="space-y-2.5 sm:pl-10">
                    {passengerCases.map((text) => (
                      <li key={text} className="flex gap-3 rounded-xl border border-slate-600/25 bg-white p-3">
                        <span className="mt-0.5 shrink-0 text-amber-300" aria-hidden>
                          →
                        </span>
                        <p className="text-[15px] leading-[1.75] text-slate-800 sm:text-base">{text}</p>
                      </li>
                    ))}
                  </ul>
                </section>

                <section className="space-y-2.5 rounded-xl border border-slate-200 bg-white p-3.5 sm:p-4">
                  <p className="flex gap-3 text-[15px] font-semibold leading-[1.75] text-amber-800 sm:text-base">
                    <span className="inline-flex h-7 min-w-8 shrink-0 items-center justify-center rounded-lg bg-linear-to-br from-amber-400/20 to-orange-600/20 text-xs font-bold text-amber-800/90 ring-1 ring-amber-400/30">
                      ii
                    </span>
                    <span>Goods Trains</span>
                  </p>
                  <ul className="space-y-2.5 sm:pl-10">
                    {goodsCases.map((text) => (
                      <li key={text} className="flex gap-3 rounded-xl border border-slate-600/25 bg-white p-3">
                        <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-sky-600 text-sm font-bold text-white">
                          ✓
                        </span>
                        <p className="text-[15px] leading-[1.75] text-slate-800 sm:text-base">{text}</p>
                      </li>
                    ))}
                  </ul>
                </section>
              </div>
            </div>

            {procedurePoints.map((text, index) => (
              <div
                key={text}
                className="flex gap-3 rounded-2xl border border-slate-200 bg-white p-4 transition-colors hover:border-slate-300 hover:bg-slate-50 sm:p-5"
                style={{ animation: `fade-up 0.55s ease-out ${0.04 * (index + 1)}s both` }}
              >
                <span className="mt-0.5 inline-flex h-7 min-w-7 shrink-0 items-center justify-center rounded-full bg-sky-600 px-2 text-xs font-bold text-white">
                  {index + 1}
                </span>
                <p className="pt-0.5 text-[15px] leading-[1.75] text-slate-800 sm:text-base">{text}</p>
              </div>
            ))}
          </div>
        </article>
      </div>
    </div>
  )
}

export default EnginePushingPage
