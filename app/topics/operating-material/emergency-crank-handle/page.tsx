'use client'

import React from 'react'
import Link from 'next/link'
import { Wrench } from 'lucide-react'

const points = [
  'Where points are operated by motor, emergency crank handle is required for operation during failure of points.',
  'They are secured in glass fronted wooden box/case and sealed in cabin/station along with key & padlock of point machine.',
  'SM to be conversant with the use of crank handle.',
  'They are chained to key in HKT in wooden box.',
  'By pressing the release button, turn HKT to the left and extract the key along with the crank handle.',
  'Once the crank handle is removed, no signal can assume off aspect until it is again inserted in the HKT.',
  'The emergency crank handle is inserted in point machine and rotated to set & lock the points in required position in presence of SM on duty.',
  'Before inserting crank handle, care must be taken that the relevant lever/knob is kept in the required position.',
  'Whenever points are operated by crank handle, this must be clamped & padlocked before authorizing any train movement over them.',
  'After using crank handle, if point showing steady aspect, the crank handle may be restored in its place and signals taken ‗off‘ after clamping and padlocking.',
  'After failure is rectified, the crank handle is restored in the box and HKT key inserted and turned fully to right until key ‗in‘ indication appears in the panel.',
  'Box to be locked and sealed.',
  'Suitable entries made in the crank handle register.',
  'In case of stations provided with end cabins, when route is locked, crank handle can be extracted by pressing route cancellation button and after 120 seconds the free indication appears in the HKT and it must be rotated to extract the key.',
  'Whenever S&T officials require crank handle for testing or maintenance, disconnection will be given and entry in the register be made.',
]

const EmergencyCrankHandlePage = () => {
  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10 text-slate-800 sm:px-6">

      <div className="relative mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:py-16">
        <Link href="/topics/operating-material" className="text-sm font-semibold text-sky-700 hover:text-sky-800">Operating material</Link>
        <article className="space-y-5">
          <header className="mt-4 rounded-2xl bg-linear-to-r from-sky-600 via-indigo-600 to-violet-600 px-6 py-7 shadow-md sm:px-8">

            <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-linear-to-br from-amber-400/25 to-orange-600/30 ring-1 ring-amber-400/40 shadow-lg shadow-amber-950/40 animate-[soft-pulse_3.5s_ease-in-out_infinite]">
              <Wrench className="h-7 w-7 text-white" strokeWidth={1.75} />
            </div>

            <h1 className="text-center text-xl font-bold tracking-tight text-white sm:text-2xl md:text-3xl leading-snug">
              Emergency Crank Handle (S.R. 3.38.7, App XI-6)
            </h1>
          </header>

          <ol className="space-y-3 px-5 py-8 sm:px-10 sm:py-10">
            {points.map((text, index) => (
              <li
                key={index}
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

export default EmergencyCrankHandlePage
