'use client'

import React from 'react'
import { OperatingTopicPage } from '@/components/topics/operating-material/OperatingTopicPage'
import { MoveRight } from 'lucide-react'

const WhenTrainStartsAfterStoppingAtStationPage = () => {
  return (
    <OperatingTopicPage title="When train starts after stopping at station:" icon={MoveRight}>
        <article
          className="space-y-5"
          style={{ animation: 'fade-up 0.55s ease-out 0.55s both' }}
        >
          <header className="mt-4 rounded-2xl bg-linear-to-r from-sky-600 via-indigo-600 to-violet-600 px-6 py-7 shadow-md sm:px-8">
            <h2 className="text-center text-xl font-bold tracking-tight text-white sm:text-2xl md:text-3xl leading-snug">
              When train starts after stopping at station:
            </h2>
          </header>

          <ul className="space-y-3 px-5 py-7 sm:px-8 sm:py-9">
            {[
              'When train starts, the Guard shall look back and satisfy himself that no stop hand signals are given by station staff, he shall then exchange the ―All Right" signal with the Loco Pilot.',
              'All right signals shall be exchanged until the engine has passed the advanced starter / LSS. Where the all right signals cannot be exchanged either physically or through walkie-talkie, the station staff shall relay the all-right signals given by Loco Pilot and Guard.',
              'If Loco Pilot does not get the signal from the Guard through the above any means, he/she shall give two short whistles and if there is no response, shall stop the train to ascertain the cause.',
            ].map((text, index) => (
              <li
                key={text}
                className="flex gap-3 rounded-2xl border border-slate-200 bg-white p-4 transition-colors hover:border-slate-300 hover:bg-slate-50 sm:p-5"
                style={{ animation: `fade-up 0.55s ease-out ${0.6 + 0.04 * (index + 1)}s both` }}
              >
                <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-sky-600 text-sm font-bold text-white">
                  
                </span>
                <p className="text-[15px] leading-relaxed text-slate-800 sm:text-base">{text}</p>
              </li>
            ))}
          </ul>
        </article>
    </OperatingTopicPage>
  )
}

export default WhenTrainStartsAfterStoppingAtStationPage