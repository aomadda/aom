'use client'

import React from 'react'
import Link from 'next/link'
import { Unplug } from 'lucide-react'

const points = [
  'When an engine is disabled, the Guard shall ascertain from the Loco Pilot whether relief engine is required or not.',
  'If the Loco Pilot expects that putting the engine in working order will take more than 5 minutes, he will request Guard to arrange for a relief engine.',
  'The Guard advises the Station Master.',
  'The Guard / Loco Pilot shall contact Station Masters/SCOR/TPC telephonically, advise the location (Kilometreage) of engine and brake-van and ask for relief engine.',
  'If Guard / Loco Pilot cannot contact Station Masters/SCOR/TPC telephonically, Assistant Loco Pilot/Guard shall walk to the nearest station or send the message through the Loco Pilot of a train proceeding on adjacent line and ask for relief engine.',
  'Once relief has been asked for, the Loco Pilot of the disabled train, even if the engine on the train is fit to move subsequently, should not move unless he intimates the same and obtains an assurance from the Station Master to the effect that no relief engine or train has moved into the obstructed block section.',
  'If loco of passenger carrying train fails in the section, train shall not be divided.',
]

const TrainEngineDisabledPage = () => {
  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10 text-slate-800 sm:px-6">

      <div className="relative mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:py-16">
        <Link href="/topics/operating-material" className="text-sm font-semibold text-sky-700 hover:text-sky-800">Operating material</Link>
        <article className="space-y-5">
          <header className="mt-4 rounded-2xl bg-linear-to-r from-sky-600 via-indigo-600 to-violet-600 px-6 py-7 shadow-md sm:px-8">

            <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-linear-to-br from-amber-400/25 to-orange-600/30 ring-1 ring-amber-400/40 shadow-lg shadow-amber-950/40 animate-[soft-pulse_3.5s_ease-in-out_infinite]">
              <Unplug className="h-7 w-7 text-white" strokeWidth={1.75} />
            </div>

            <h1 className="text-center text-xl font-bold tracking-tight text-white sm:text-2xl md:text-3xl leading-snug">
              Train Engine Disabled in the Block Section (S.R. 6.05)
            </h1>
          </header>

          <ol className="space-y-3 px-5 py-8 sm:px-10 sm:py-10">
            {points.map((text, index) => (
              <li
                key={text}
                className="flex gap-3 rounded-2xl border border-slate-200 bg-white p-4 transition-colors hover:border-slate-300 hover:bg-slate-50 sm:p-5"
                style={{ animation: `fade-up 0.55s ease-out ${0.04 * (index + 1)}s both` }}
              >
                <span className="mt-0.5 inline-flex h-7 min-w-7 shrink-0 items-center justify-center rounded-full bg-sky-600 px-2 text-xs font-bold text-white">
                  {index + 1}
                </span>
                <p className="pt-0.5 text-[15px] leading-[1.75] text-slate-800 sm:text-base">{text}</p>
              </li>
            ))}
          </ol>
        </article>
      </div>
    </div>
  )
}

export default TrainEngineDisabledPage
