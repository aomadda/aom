'use client'

import React from 'react'
import { OperatingTopicPage } from '@/components/topics/operating-material/OperatingTopicPage'
import { Siren } from 'lucide-react'

const StopAndExamineSignalPage = () => {
    const stopAndExamine = [
        'When SM observes anything unusual (other than absence of tail lamp or tail board) on a train during its passage through the station, such as goods falling off, vehicle on fire, broken axle or coupling etc., he shall try to stop the train. If he failed to stop the train, stop & examine signal (six pause one on block instrument) may be sent to SM in advance.',
        'SM to intimate the nature of irregularity.',
        'SM in advance acknowledges by giving six pause one and on arrival, even a run-through train out of course and take remedial action.',
        'After ensuring all is clear, send ―train out of block section‖ to SM in rear.',
        'SM of the station who notices or suspects it would have caused damage or obstruction to block section in rear, inform the SM in rear about irregularity.',
        'Both SMs to issue CO for trains entering the block section until it is confirmed all is right.',
        'On double line, CO will be issued to the LPs proceeding on the adjacent line.',
      ]
  return (
    <OperatingTopicPage title="STOP AND EXAMINE SIGNAL (BWM Part A-5.6, B-5.7, C-5.8)" icon={Siren}>
        <article
            className="space-y-5"
            style={{ animation: 'fade-up 0.55s ease-out 0.5s both' }}
          >
            <header className="mt-4 rounded-2xl bg-linear-to-r from-sky-600 via-indigo-600 to-violet-600 px-6 py-7 shadow-md sm:px-8">
              <div className="absolute inset-x-6 top-0 h-px bg-linear-to-r from-transparent via-amber-400/40 to-transparent" />
              <h2 className="text-center text-lg font-bold tracking-tight text-white sm:text-xl leading-snug">
                STOP AND EXAMINE SIGNAL (BWM Part A-5.6, B-5.7, C-5.8)
              </h2>
            </header>
            <ol className="space-y-3 px-5 py-6 sm:px-6">
              {stopAndExamine.map((text, index) => (
                <li
                  key={text}
                  className="flex gap-3 rounded-2xl border border-slate-200 bg-white p-4 transition-colors hover:border-slate-300 hover:bg-slate-50 sm:p-5"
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
          </article>
    </OperatingTopicPage>
  )
}

export default StopAndExamineSignalPage