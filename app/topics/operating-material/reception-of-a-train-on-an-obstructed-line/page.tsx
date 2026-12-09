'use client'

import React from 'react'
import { OperatingTopicPage } from '@/components/topics/operating-material/OperatingTopicPage'
import { TriangleAlert } from 'lucide-react'

const ReceptionOfATrainOnAnObstructedLinePage = () => {
  return (
    <OperatingTopicPage title="Reception of a Train on an Obstructed Line (G.R. 5.09)" icon={TriangleAlert}>
        <article
          className="space-y-5"
          style={{ animation: 'fade-up 0.55s ease-out 0.35s both' }}
        >
          <header className="mt-4 rounded-2xl bg-linear-to-r from-sky-600 via-indigo-600 to-violet-600 px-6 py-7 shadow-md sm:px-8">
            <h2 className="text-center text-xl font-bold tracking-tight text-white sm:text-2xl md:text-3xl leading-snug">
              Reception of a Train on an Obstructed Line (G.R. 5.09)
            </h2>
          </header>

          <ol className="space-y-3 px-5 py-7 sm:px-8 sm:py-9">
            {[
              {
                type: 'text' as const,
                text: "Wherever possible, intimate Loco Pilot through the rear SM about reception onto obstructed line.",
              },
              {
                type: 'text' as const,
                text: "SM shall keep the reception signals at 'ON' and ensure that the signal/s are not taken 'OFF'.",
              },
              {
                type: 'text' as const,
                text: 'Ensure that all points over the route are correctly set and facing points locked.',
              },
              {
                type: 'nested' as const,
                intro:
                  "After stopping the train at the relevant stop signal, it may be received by authorizing the Loco Pilot to pass the stop signal at 'ON':",
                items: [
                  'By taking off the calling-on signal, if provided or',
                  'Through signal post telephone if provided in accordance with special instructions or',
                  'By delivering a written authority T/509 and piloting it.',
                ],
              },
              {
                type: 'text' as const,
                text: 'Train shall be stopped at facing points leading to the obstructed line until hand signalled forward by a competent railway servant.',
              },
              {
                type: 'text' as const,
                text: 'Stop hand signal shall be shown at a distance of 45 m from the obstruction.',
              },
              {
                type: 'text' as const,
                text: 'The Loco Pilot shall keep his train well under control and be prepared to stop short of an obstruction (not exceeding 15 kmph).',
              },
            ].map((rule, index) => (
              <li
                key={index}
                className="flex gap-3 rounded-2xl border border-slate-200 bg-white p-4 transition-colors hover:border-slate-300 hover:bg-slate-50 sm:p-5"
                style={{ animation: `fade-up 0.55s ease-out ${0.38 + 0.03 * (index + 1)}s both` }}
              >
                <span className="mt-0.5 inline-flex h-7 min-w-7 shrink-0 items-center justify-center rounded-full bg-sky-600 px-2 text-xs font-bold text-white">
                  {index + 1}
                </span>
                {rule.type === 'text' ? (
                  <p className="pt-0.5 text-[15px] leading-[1.75] text-slate-800 sm:text-base">{rule.text}</p>
                ) : (
                  <div className="min-w-0 flex-1 space-y-3 pt-0.5">
                    <p className="text-[15px] leading-[1.75] text-slate-800 sm:text-base">{rule.intro}</p>
                    <ul className="space-y-2.5">
                      {rule.items.map((item) => (
                        <li
                          key={item}
                          className="flex gap-3 rounded-xl border border-slate-200 bg-white p-3.5 sm:p-4"
                        >
                          <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-sky-600 text-sm font-bold text-white">
                            
                          </span>
                          <p className="text-[15px] leading-[1.75] text-slate-800 sm:text-base">{item}</p>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </li>
            ))}
          </ol>
        </article>
    </OperatingTopicPage>
  )
}

export default ReceptionOfATrainOnAnObstructedLinePage