'use client'

import React from 'react'
import Link from 'next/link'
import { Eye } from 'lucide-react'

const introPoints = [
  '‗Visibility Test Object‘ (VTO) may be a light of a colour light signal or VTP, whichever is nominated, as per special instructions.',
  'It shall be mentioned in SWR.',
  'Where VTO cannot be nominated, due to the station being on a curve or no signals etc.; a separate post shall be erected for this purpose called ‗Visibility Test Post‘ (VTP).',
  'It is a post painted with self-luminous yellow/self-luminous yellow strips, fixed in the ground at 180 meters in MAS from the nominated place where SM stands.',
]

const whenNotVisiblePoints = [
  'Where signals (including VTP) are not visible due to thick, foggy, or tempestuous weather, inclement weather or dust storm etc.; SM shall arrange fog signaling.',
  'Detonator has to be placed only in the single Distant area.',
  'If fog safety device has been provided in the loco and station has been notified by the Divisional authorities, placing of detonators is not required even though in single distant area also.',
  'SM shall send 1 fog signal man in each direction with 20 detonators.',
  'Fog signal men are 4 (two from traffic and two from engineering).',
  'Fog signal men shall keep two detonators at FSP, 10 meters apart and stand at a safe distance of 45 meters.',
]

const trailingPoints = [
  '‗Fog signal post‘ is a steel sleeper fixed vertically, painted alternately with black and yellow self luminous yellow paint/self luminous black & yellow strips, fixed in the ground at 270 meters in rear of the First Stop signal (outside).',
  'During thick, foggy, or inclement weather or dust storm etc., SM may grant line clear to any train after getting information that fog signals are placed or after a lapse of 30 minutes from the departure time of fog signal man from station.',
  'SM shall update station detonator register.',
  'There shall not be VTO/VTP in double distant areas.',
]

const VisibilityTestObjectPage = () => {
  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10 text-slate-800 sm:px-6">

      <div className="relative mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:py-16">
        <Link href="/topics/operating-material" className="text-sm font-semibold text-sky-700 hover:text-sky-800">Operating material</Link>
        <article className="space-y-5">
          <header className="mt-4 rounded-2xl bg-linear-to-r from-sky-600 via-indigo-600 to-violet-600 px-6 py-7 shadow-md sm:px-8">

            <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-linear-to-br from-amber-400/25 to-orange-600/30 ring-1 ring-amber-400/40 shadow-lg shadow-amber-950/40 animate-[soft-pulse_3.5s_ease-in-out_infinite]">
              <Eye className="h-7 w-7 text-white" strokeWidth={1.75} />
            </div>

            <h1 className="text-center text-xl font-bold tracking-tight text-white sm:text-2xl md:text-3xl leading-snug">
              What is VTO? What action to be taken by Station Master when VTO is not visible? (G.R & S.R. 3.61)
            </h1>
          </header>

          <div className="space-y-4 px-5 py-8 sm:px-10 sm:py-10">
            {introPoints.map((text, index) => (
              <div
                key={index}
                className="flex gap-3.5 rounded-2xl border border-slate-200 bg-white p-4 transition-colors hover:border-slate-300 hover:bg-slate-50 sm:p-5"
                style={{ animation: `fade-up 0.55s ease-out ${0.05 * (index + 1)}s both` }}
              >
                <span className="mt-0.5 shrink-0 text-amber-300" aria-hidden>
                  →
                </span>
                <p className="text-[15px] leading-[1.75] text-slate-800 sm:text-base">{text}</p>
              </div>
            ))}

            <section className="space-y-3 rounded-2xl border border-slate-200 bg-white p-4 sm:p-5">
              <p className="flex gap-3.5 text-[15px] font-semibold leading-[1.75] text-amber-800 sm:text-base">
                <span className="mt-0.5 shrink-0 text-amber-300" aria-hidden>
                  →
                </span>
                <span>If VTO is not visible to the SM:</span>
              </p>
              <ul className="ml-2 space-y-3 border-l border-sky-200 pl-4 sm:ml-6 sm:pl-5">
                {whenNotVisiblePoints.map((text) => (
                  <li
                    key={text}
                    className="flex gap-3 rounded-2xl border border-slate-200 bg-white p-4 transition-colors hover:border-slate-300 hover:bg-slate-50"
                  >
                    <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-sky-600 text-sm font-bold text-white">
                      ✓
                    </span>
                    <p className="text-[15px] leading-relaxed text-slate-800 sm:text-base">{text}</p>
                  </li>
                ))}
              </ul>
            </section>

            {trailingPoints.map((text, index) => (
              <div
                key={index}
                className="flex gap-3.5 rounded-2xl border border-slate-200 bg-white p-4 transition-colors hover:border-slate-300 hover:bg-slate-50 sm:p-5"
                style={{ animation: `fade-up 0.55s ease-out ${0.05 * (index + 6)}s both` }}
              >
                <span className="mt-0.5 shrink-0 text-amber-300" aria-hidden>
                  →
                </span>
                <p className="text-[15px] leading-[1.75] text-slate-800 sm:text-base">{text}</p>
              </div>
            ))}
          </div>
        </article>
      </div>
    </div>
  )
}

export default VisibilityTestObjectPage
