'use client'

import React from 'react'
import Link from 'next/link'
import { Flame } from 'lucide-react'

const points = [
  'In case of fire, the first duty of any railway servant is to save lives and property.',
  'The train shall be stopped at once.',
  'Detach the front portion of the vehicle behind the one on fire and move the front portion to a safe distance.',
  'Then detach the vehicle on fire and move the front portion again to a safe distance.',
  'In case of CBC coaches, the Guard or Assistant Loco Pilot, whoever nearer to the affected coach, shall unlock the CBC operating handle and open the couplings for detaching affected coaches. The CBC operating handle key is provided as personal equipment of Loco Pilot and Guard.',
  'If the train is with vestibuled stock, before isolating, vestibule connections shall be disconnected.',
  'The safety of the passengers shall first be attended to, by opening emergency windows wherever provided.',
  'The guard shall switch off electric connections.',
  'Every effort shall be made to extinguish the fire by using fire extinguishers, water and soil/sand.',
  'In electrified section, water should not be used and special type of the extinguishers shall be used. Fire extinguishers will be available in loco (4), each AC coach (2), pantry car (4), each SLR (2).',
  'If fire is not extinguished, ask for fire brigade through SM/SCOR.',
  'Fire in a goods vehicle: Efforts must be made to extinguish fire using earth, green grass, water, soda, etc.',
  'If fire cannot be extinguished, guard shall collect wagon labels and samples of goods, and make a special report.',
  'SM shall send report with brief particulars of damage to CCI, SM of destination, DRM and CCM.',
]

const FireOnTrainPage = () => {
  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10 text-slate-800 sm:px-6">

      <div className="relative mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:py-16">
        <Link href="/topics/operating-material" className="text-sm font-semibold text-sky-700 hover:text-sky-800">Operating material</Link>
        <article className="space-y-5">
          <header className="mt-4 rounded-2xl bg-linear-to-r from-sky-600 via-indigo-600 to-violet-600 px-6 py-7 shadow-md sm:px-8">

            <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-linear-to-br from-amber-400/25 to-orange-600/30 ring-1 ring-amber-400/40 shadow-lg shadow-amber-950/40 animate-[soft-pulse_3.5s_ease-in-out_infinite]">
              <Flame className="h-7 w-7 text-white" strokeWidth={1.75} />
            </div>

            <h1 className="text-center text-xl font-bold tracking-tight text-white sm:text-2xl md:text-3xl leading-snug">
              Fire on Passenger Coach in Mid-Section (G.R./S.R. 6.10)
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
                <p className="pt-0.5 text-[15px] leading-[1.75] text-slate-800 sm:text-base">
                  {text}
                </p>
              </li>
            ))}
          </ol>
        </article>
      </div>
    </div>
  )
}

export default FireOnTrainPage
