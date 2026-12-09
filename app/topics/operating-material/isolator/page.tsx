'use client'

import React from 'react'
import Link from 'next/link'
import { ZapOff } from 'lucide-react'

const points = [
  "‗Switch, interconnecting section or Isolator‘ means a switch used for connecting or disconnecting adjacent elementary sections of overhead equipment.",
  'In emergency, SM shall operate switches as per specific direction of the TPC.',
  'Every Station Master shall be fully aware of the location of the isolator switches provided for the control of power supply to overhead equipment at the station or near the cabin and shall be conversant with the correct method of opening and closing the same in an emergency.',
  'Every Station Master shall be trained in the operation of section and siding switches in an emergency.',
  'The Station Masters shall be examined for their competency in operating these switches once in three years and competency certificate issued by DEE/Tr.D or his authorized Inspector.',
  'The Station Master who holds a certificate of competency shall only be posted at such stations where these switches have been provided.',
  'They shall lock the switches in the position advised by the TPC and shall not part with the key until it is cleared by the staff of the traction department.',
  'Section switches are located as indicated in the diagram annexed to SWR and general sectioning diagram.',
  'These diagrams show the distinguishing numbers of section switches, the stations they control and the location of each switch.',
]

const IsolatorPage = () => {
  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10 text-slate-800 sm:px-6">

      <div className="relative mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:py-16">
        <Link href="/topics/operating-material" className="text-sm font-semibold text-sky-700 hover:text-sky-800">Operating material</Link>
        <article className="space-y-5">
          <header className="mt-4 rounded-2xl bg-linear-to-r from-sky-600 via-indigo-600 to-violet-600 px-6 py-7 shadow-md sm:px-8">

            <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-linear-to-br from-amber-400/25 to-orange-600/30 ring-1 ring-amber-400/40 shadow-lg shadow-amber-950/40 animate-[soft-pulse_3.5s_ease-in-out_infinite]">
              <ZapOff className="h-7 w-7 text-white" strokeWidth={1.75} />
            </div>

            <h1 className="text-center text-xl font-bold tracking-tight text-white sm:text-2xl md:text-3xl leading-snug">
              Isolator Switches (Section and Siding) (S.R. 17.03.5.3)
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

export default IsolatorPage
