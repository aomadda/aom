'use client'

import React from 'react'
import Link from 'next/link'



const signalFailsToClear = [
  'Ensure that Station Master‘s key is in.',
  'Check all the buttons/knobs are in the required positions.',
  'Check the point position to see that the correct route is set and the track circuits on the route are showing white indication on the panel.',
  'Check whether the crank handle is IN.',
  'Ensure siding key IN and LC gate closed indication before clearing the signal.',
  'If signal lamp failure indication is flashing and audible warning is ringing, stop the warning bell by pressing the acknowledgement button.',
]

const dutiesLead =
  'If there is no fixed signal at a place where a fixed signal is ordinarily shown.'

const dutiesWhenDefective = [
  'If the light of a signal is not burning when it should.',
  'If a white light is shown in place of a colour light.',
  'If the aspect of a signal is misleading or imperfectly shown.',
  'If more than one aspect is displayed.',
  'No steady aspect of signal even after 60 seconds.',
  'Unable to take ―off‖ signal, even after fulfilling all conditions for taking ―off‖ signal.',
  'A signal stuck up in ―OFF‖ position.',
]

const dutiesArrows = [
  'SM shall attempt to put it back to ―ON‖ position by operating the panel.',
  'Report such defect to ESM/SI and copy to TI, DSTE, DSO, and SCOR.',
  'Make entry in the S&T failure register.',
  'If signal detects any points, such points shall be treated as non-interlocked as well as level crossing gate.',
  'SM shall personally ensure that nominated line is free for an adequate distance beyond the place where train is required to come to a stop and correct setting, clamping, and padlocking of points over the route, unless the train is dealt on calling-on signal.',
]

const sntStaffDuties = [
  'Issue disconnection notice to SM (T/351) after obtaining acknowledgement of SM, then carry out the works.',
  'After rectification, issue reconnection notice to SM (T/351).',
]

const DefectiveSignalsPage = () => {
  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10 text-slate-800 sm:px-6">

      <div className="relative mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:py-16">
        <Link href="/topics/operating-material" className="text-sm font-semibold text-sky-700 hover:text-sky-800">Operating material</Link>
        

        <article
          className="space-y-5"
          style={{ animation: 'fade-up 0.55s ease-out 0.2s both' }}
        >
          <header className="mt-4 rounded-2xl bg-linear-to-r from-sky-600 via-indigo-600 to-violet-600 px-6 py-7 shadow-md sm:px-8">
            <h2 className="text-center text-xl font-bold tracking-tight text-white sm:text-2xl md:text-3xl leading-snug">
              Defective Signals (App XI-6, G.R/S.R. 3.68, 3.69 and 3.70)
            </h2>
          </header>

          <div className="space-y-8 px-5 py-7 sm:px-8 sm:py-9">
            <section className="space-y-3">
              <h3 className="border-l-4 border-amber-500/70 pl-3 text-lg font-bold text-amber-800 sm:text-xl">
                Signal Fails to Clear
              </h3>
              <ul className="space-y-3">
                {signalFailsToClear.map((text) => (
                  <li
                    key={text}
                    className="flex gap-3 rounded-2xl border border-slate-200 bg-white p-4 transition-colors hover:border-slate-300 hover:bg-slate-50"
                  >
                    <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-sky-600 text-sm font-bold text-white">
                      ✓
                    </span>
                    <p className="text-[15px] leading-[1.75] text-slate-800 sm:text-base">{text}</p>
                  </li>
                ))}
              </ul>
            </section>

            <section className="space-y-3">
              <h3 className="border-l-4 border-amber-500/70 pl-3 text-lg font-bold text-amber-800 sm:text-xl">
                Duties of SM in Station Limits When Signal is Treated as Defective
              </h3>

              <p className="rounded-2xl border border-slate-200 bg-white p-4 text-[15px] leading-[1.75] text-slate-800 sm:p-5 sm:text-base">
                {dutiesLead}
              </p>

              <ol className="space-y-3">
                {dutiesWhenDefective.map((text, index) => (
                  <li
                    key={text}
                    className="rounded-2xl border border-slate-200 bg-white p-4 transition-colors hover:border-slate-300 hover:bg-slate-50 sm:p-5"
                  >
                    <div className="flex gap-3">
                      <span className="mt-0.5 inline-flex h-7 min-w-7 shrink-0 items-center justify-center rounded-full bg-sky-600 px-2 text-xs font-bold text-white">
                        {index + 1}
                      </span>
                      <p className="pt-0.5 text-[15px] leading-[1.75] text-slate-800 sm:text-base">{text}</p>
                    </div>

                    {index === dutiesWhenDefective.length - 1 ? (
                      <ul className="mt-3 space-y-2.5 sm:pl-12">
                        {dutiesArrows.map((arrow) => (
                          <li
                            key={arrow}
                            className="flex gap-3 rounded-xl border border-slate-200 bg-white p-3.5"
                          >
                            <span className="mt-0.5 shrink-0 text-amber-300" aria-hidden>
                              →
                            </span>
                            <p className="text-[15px] leading-[1.75] text-slate-800 sm:text-base">{arrow}</p>
                          </li>
                        ))}
                      </ul>
                    ) : null}
                  </li>
                ))}
              </ol>
            </section>

            <section className="space-y-3">
              <h3 className="border-l-4 border-amber-500/70 pl-3 text-lg font-bold text-amber-800 sm:text-xl">
                For S&T Staff to Attend Reported Failure.
              </h3>
              <ul className="space-y-3">
                {sntStaffDuties.map((text) => (
                  <li
                    key={text}
                    className="flex gap-3 rounded-2xl border border-slate-200 bg-white p-4 transition-colors hover:border-slate-300 hover:bg-slate-50"
                  >
                    <span className="mt-0.5 shrink-0 text-amber-300" aria-hidden>
                      •
                    </span>
                    <p className="text-[15px] leading-[1.75] text-slate-800 sm:text-base">{text}</p>
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </article>
      </div>
    </div>
  )
}

export default DefectiveSignalsPage
