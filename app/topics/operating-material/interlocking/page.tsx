'use client'

import React from 'react'
import Link from 'next/link'
import { Combine } from 'lucide-react'

const points = [
  'Means an arrangement of signals, points and other appliances, operated from a panel or lever frame, so interconnected by mechanical locking or electrical locking or both that their operation must take place in proper sequence to ensure safety. (G.R. 1.02(29))',
  'It is an arrangement of signals, points and other appliances.',
  'These may be operated by panel or lever frame.',
  'They are interlocked with each other by mechanical locking or electrical locking or both.',
  'Their operation takes place in a sequence such that safety is completely ensured for trains.',
]

const objectives = [
  'Setting of route,',
  'Locking of route,',
  'Holding of route, and',
  'Prevention of conflicting movements.',
]

const keyPrinciples = [
  "It shall not be possible to take 'OFF' signals for a route unless all the points are correctly set and the facing points are locked for that route.",
  "Once the signals are cleared, it shall not be possible to alter the points on the route unless the signals are put back to 'ON'.",
  "Even though the signals are put back to 'ON', it shall not be possible to alter the points unless the intended movement over such points is completed.",
  'It shall not be possible to operate signals leading to conflicting movements.',
  'The points and signals can be operated only in a sequence to ensure safety.',
  'Where signals are connected to any device, the signal shall not obey until the conditions for working such devices are fulfilled.',
]

const interlockingStandardsIntro =
  'There are four revised standards of interlocking, viz., Std–I (R), II (R), III (R), and IV (R). The equipment of signals, mode of locking, and operation of points, signals, etc., vary in these different standards and they are as follows:'

const standardsHeaders = ['Sl. No.', 'Item', 'Std I (R)', 'Std II (R)', 'Std III (R)', 'Std IV (R)']

const standardsRows = [
  ['', 'Allowable speed (KMPH)', 'Up to 50', 'Up to 110', 'Up to 140', 'Up to 160'],
  ['1', 'Isolation', 'Not compulsory', 'Compulsory', 'Compulsory', 'Compulsory'],
  ['2', 'TAS/MAS', 'TAS/MAS', 'TAS/MAS', 'MAS', 'MAS'],
  ['3', 'Double Distant', 'Not compulsory', 'Desirable', 'Compulsory', 'Compulsory'],
  ['4', 'Point operation', 'Mechanical', 'Mechanical/electrical', 'Mechanical/electrical', 'Electrical'],
  ['5', 'Point locking', 'Key/Facing point/hand plunger', 'Facing point locking with point machine', 'Facing point locking with point machine', 'Clamp type Direct desirable'],
  ['6', 'Interlocking', 'Key/mechanical', 'Mechanical/electrical/electronic', 'Mechanical/electrical/electronic', 'Electrical/electronic'],
]

const InterlockingPage = () => {
  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10 text-slate-800 sm:px-6">

      <div className="relative mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:py-16">
        <Link href="/topics/operating-material" className="text-sm font-semibold text-sky-700 hover:text-sky-800">Operating material</Link>
        <article className="space-y-5">
          <header className="mt-4 rounded-2xl bg-linear-to-r from-sky-600 via-indigo-600 to-violet-600 px-6 py-7 shadow-md sm:px-8">

            <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-linear-to-br from-amber-400/25 to-orange-600/30 ring-1 ring-amber-400/40 shadow-lg shadow-amber-950/40 animate-[soft-pulse_3.5s_ease-in-out_infinite]">
              <Combine className="h-7 w-7 text-white" strokeWidth={1.75} />
            </div>

            <h1 className="text-center text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-[2.5rem]">
              Interlocking
            </h1>
          </header>

          <div className="space-y-4 px-5 py-8 sm:px-10 sm:py-10">
            {points.map((text, index) => (
              <div
                key={index}
                className="group flex gap-3.5 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition-all duration-300 hover:border-slate-300 hover:bg-slate-50 hover:shadow-md hover:shadow-amber-950/20 sm:gap-5 sm:p-5"
                style={{ animation: `fade-up 0.55s ease-out ${0.08 * (index + 1)}s both` }}
              >
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-linear-to-br from-amber-400/25 via-amber-500/20 to-orange-600/25 text-amber-800 shadow-inner shadow-black/20 ring-1 ring-amber-400/35 transition-transform duration-300 group-hover:scale-105 sm:h-10 sm:w-10">
                  <Combine className="h-5 w-5" strokeWidth={2} />
                </span>
                <p className="min-w-0 flex-1 pt-1 text-[15px] leading-[1.75] text-slate-800 sm:text-base">
                  {text}
                </p>
              </div>
            ))}
          </div>
        </article>

        <article
          className="space-y-5"
          style={{ animation: 'fade-up 0.55s ease-out 0.25s both' }}
        >
          <header className="mt-4 rounded-2xl bg-linear-to-r from-sky-600 via-indigo-600 to-violet-600 px-6 py-7 shadow-md sm:px-8">
            <h2 className="text-center text-xl font-bold tracking-tight text-white sm:text-2xl md:text-3xl leading-snug">
              Interlocking (Appendix XII–I)
            </h2>
          </header>

          <div className="space-y-6 px-5 py-7 sm:px-8 sm:py-9">
            <p className="rounded-2xl border border-slate-200 bg-white p-4 text-[15px] leading-[1.75] text-slate-800 sm:p-5 sm:text-base">
              Interlocking means an arrangement between points, signals, and other appliances operated from a panel or lever frame, either electrical locking or mechanical locking or both, so that their operation must take place in proper sequence to ensure safety.
            </p>

            <section className="space-y-3">
              <h3 className="border-l-4 border-amber-500/70 pl-3 text-lg font-bold text-amber-800 sm:text-xl">
                Objectives:
              </h3>
              <ul className="space-y-3">
                {objectives.map((text) => (
                  <li
                    key={text}
                    className="flex gap-3 rounded-2xl border border-slate-200 bg-white p-4 transition-colors hover:border-slate-300 hover:bg-slate-50"
                  >
                    <span className="mt-0.5 shrink-0 text-amber-300" aria-hidden>
                      •
                    </span>
                    <p className="text-[15px] leading-relaxed text-slate-800 sm:text-base">{text}</p>
                  </li>
                ))}
              </ul>
            </section>

            <section className="space-y-3">
              <h3 className="border-l-4 border-amber-500/70 pl-3 text-lg font-bold text-amber-800 sm:text-xl">
                Key Principles:
              </h3>
              <ol className="space-y-3">
                {keyPrinciples.map((text, index) => (
                  <li
                    key={index}
                    className="flex gap-3 rounded-2xl border border-slate-200 bg-white p-4 transition-colors hover:border-slate-300 hover:bg-slate-50 sm:p-5"
                  >
                    <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-sky-600 text-sm font-bold text-white">
                      {index + 1}
                    </span>
                    <p className="pt-0.5 text-[15px] leading-[1.75] text-slate-800 sm:text-base">{text}</p>
                  </li>
                ))}
              </ol>
            </section>

            <section className="space-y-4">
              <h3 className="border-l-4 border-amber-500/70 pl-3 text-lg font-bold text-amber-800 sm:text-xl">
                Standards of Interlocking
              </h3>
              <p className="rounded-2xl border border-slate-200 bg-white p-4 text-[15px] leading-[1.75] text-slate-800 sm:p-5 sm:text-base">
                {interlockingStandardsIntro}
              </p>
              <div className="overflow-x-auto rounded-2xl border border-slate-200">
                <table className="w-full min-w-208 border-collapse text-left">
                  <thead>
                    <tr className="bg-linear-to-r from-amber-600 to-orange-600 text-white">
                      {standardsHeaders.map((header) => (
                        <th
                          key={header}
                          className="px-3 py-3.5 text-xs font-bold uppercase tracking-wide text-white sm:px-4 sm:text-sm"
                        >
                          {header}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {standardsRows.map((row, rowIndex) => (
                      <tr key={rowIndex} className="">
                        {row.map((cell, cellIndex) => (
                          <td
                            key={cellIndex}
                            className={`px-3 py-3.5 text-[13px] leading-relaxed sm:px-4 sm:text-[15px] ${
                              cellIndex <= 1
                                ? 'font-semibold text-amber-800/95'
                                : 'text-slate-800'
                            }${cellIndex < row.length - 1 ? ' border-r border-slate-200/40' : ''}`}
                          >
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          </div>
        </article>
      </div>
    </div>
  )
}

export default InterlockingPage
