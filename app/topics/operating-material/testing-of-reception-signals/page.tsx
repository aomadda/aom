'use client'

import React from 'react'
import { OperatingTopicPage } from '@/components/topics/operating-material/OperatingTopicPage'
import { ClipboardCheck } from 'lucide-react'

const testingIntro =
  'At interlocked stations with two cabins or one on either side or provided with central cabin where signal reversers are provided and taking OFF the reception and despatch signals controlled by means of control knobs in the SM‘s office and slot knob control in the cabin, the SM shall daily, during day time, when no train is due to arrive or leave the station, test the working of the reception signals in one direction for one line as for a stopping train.'

const TestingOfReceptionSignalsPage = () => {
    const testingProcedure = [
        'SM shall arrange taking off reception signal.',
        'SM shall put back his control knob and ensure signal gone back to ON.',
        'Follow the route cancellation procedure and record the same.',
        'Again, SM shall arrange taking off reception signal.',
        'Cabin SM shall put back signal knob to normal and ensure signal gone back to ON.',
        'Follow the route cancellation procedure and record the same.',
        'This procedure to be followed first day for UP direction and second day for down direction, duly continuing for each line. This procedure to be followed every day subsequently.',
        'Record the result in the station diary maintained in a station/cabin.',
      ]
  return (
    <OperatingTopicPage title="Testing of Reception Signals (S.R. 3.36.3.1.1)" icon={ClipboardCheck}>
        <article
          className="space-y-5"
          style={{ animation: 'fade-up 0.55s ease-out 0.25s both' }}
        >
          <header className="mt-4 rounded-2xl bg-linear-to-r from-sky-600 via-indigo-600 to-violet-600 px-6 py-7 shadow-md sm:px-8">
            <h2 className="text-center text-xl font-bold tracking-tight text-white sm:text-2xl md:text-3xl leading-snug">
              Testing of Reception Signals (S.R. 3.36.3.1.1)
            </h2>
          </header>

          <div className="space-y-5 px-5 py-7 sm:px-8 sm:py-9">
            <p className="rounded-2xl border border-slate-200 bg-white p-4 text-[15px] leading-[1.75] text-slate-800 sm:p-5 sm:text-base">
              {testingIntro}
            </p>

            <section className="space-y-3">
              <h3 className="border-l-4 border-amber-500/70 pl-3 text-lg font-bold text-amber-800 sm:text-xl">
                Procedure for Testing the Signal:
              </h3>
              <ul className="space-y-3">
                {testingProcedure.map((text) => (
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
            </section>
          </div>
        </article>
    </OperatingTopicPage>
  )
}

export default TestingOfReceptionSignalsPage