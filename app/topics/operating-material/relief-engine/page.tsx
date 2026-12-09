'use client'

import { ListMark } from '@/components/topics/operating-material/ListMark'
import React from 'react'
import Link from 'next/link'
import { LifeBuoy } from 'lucide-react'

type SubPoint = { label: string; text: string }

type Point = {
  text: string
  sub?: SubPoint[]
}

const intro =
  'Despatch of relief engine/relief train into an occupied/obstructed block section to assist the crippled or disabled engine/train:'

const points: Point[] = [
  { text: 'The authority in Absolute Block System is T/A.602.' },
  { text: 'The authority in Automatic Block System is T/C.912.' },
  {
    text: 'The authority contains:',
    sub: [
      {
        label: 'i',
        text: 'Authority to proceed without Line Clear to proceed up to the point of obstruction and return back or go to the next station.',
      },
      { label: 'ii', text: 'Authority to pass signals at ‗ON‘.' },
      {
        label: 'iii',
        text: 'Caution Order to observe 15 Kmph when view ahead is clear during day and 10 Kmph during night and view ahead is not clear and Walking Speed preceded by one/two men on Double/Single line carrying Stop Hand signal and Detonators for ready use.',
      },
    ],
  },
  {
    text: 'In Automatic Block System, it must be ensured the line is free from the Block Station to the point of obstruction.',
  },
  { text: 'All movements shall be carried out in consultation with SCOR.' },
  {
    text: 'SM at other end shall be advised about the relief engine sent and clearance under exchange of Private Number.',
  },
  {
    text: 'Loco Pilot advised of the obstructions, location of Brake Van and Engine and station to which it has to clear.',
  },
  {
    text: 'Loco Pilot to keep sharp lookout, whistle frequently and be prepared to stop short of any obstruction.',
  },
  {
    text: 'Loco Pilot to bring stop short of obstruction and obey hand signals at the site.',
  },
  {
    text: 'While returning, Loco Pilot to act according to the aspect of signals on single line.',
  },
  {
    text: "While clearing to the station on double line, the Loco Pilot to act as per the aspect of the signal on right line or stop the train at LSS of the same line or FSS of the other line whichever comes first and after points are set correctly and piloted in on ‗Pilot in memo‘.",
  },
  {
    text: 'On arrival at the station, the authority to be handed over to the SM who shall keep with the station records.',
  },
  {
    text: 'Time of entering/clearing and restoration of normal working of the section shall be made in TSR in red ink.',
  },
  {
    text: 'Record of timing entering/clearing and restoration of normal working of the section made in TSR in red ink.',
  },
  {
    text: 'Before introduction of normal working, SMs to ensure:',
    sub: [
      {
        label: 'i',
        text: 'Block section is free under exchange of Private Number.',
      },
      {
        label: 'ii',
        text: '‗Track Fit‘ certificate to be obtained from Engineering Official in case of accident.',
      },
    ],
  },
  {
    text: 'Whenever engine is pushing, Rules for pushing back as per G.R. 4.12 to be observed.',
  },
]

const ReliefEnginePage = () => {
  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10 text-slate-800 sm:px-6">

      <div className="relative mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:py-16">
        <Link href="/topics/operating-material" className="text-sm font-semibold text-sky-700 hover:text-sky-800">Operating material</Link>
        <article className="space-y-5">
          <header className="mt-4 rounded-2xl bg-linear-to-r from-sky-600 via-indigo-600 to-violet-600 px-6 py-7 shadow-md sm:px-8">

            <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-linear-to-br from-amber-400/25 to-orange-600/30 ring-1 ring-amber-400/40 shadow-lg shadow-amber-950/40 animate-[soft-pulse_3.5s_ease-in-out_infinite]">
              <LifeBuoy className="h-7 w-7 text-white" strokeWidth={1.75} />
            </div>

            <h1 className="text-center text-xl font-bold tracking-tight text-white sm:text-2xl md:text-3xl leading-snug">
              Dispatch of Relief Engine / Relief Train into an Occupied or Obstructed Block
              Section in Absolute Block System and Automatic Block System (SR 6.02.6)
            </h1>
          </header>

          <div className="space-y-5 px-5 py-8 sm:px-10 sm:py-10">
            <p className="rounded-2xl border border-slate-200 bg-white p-4 text-[15px] leading-[1.75] text-slate-800 sm:p-5 sm:text-base">
              {intro}
            </p>

            <ol className="space-y-3">
              {points.map((item, index) => (
                <li
                  key={`${index}-${item.text.slice(0, 40)}`}
                  className="rounded-2xl border border-slate-200 bg-white p-4 transition-colors hover:border-slate-300 hover:bg-slate-50 sm:p-5"
                  style={{ animation: `fade-up 0.55s ease-out ${0.03 * (index + 1)}s both` }}
                >
                  <div className="flex gap-3">
                    <span className="mt-0.5 inline-flex h-7 min-w-7 shrink-0 items-center justify-center rounded-full bg-sky-600 px-2 text-xs font-bold text-white">
                      {index + 1}
                    </span>
                    <p className="pt-0.5 text-[15px] leading-[1.75] text-slate-800 sm:text-base">
                      {item.text}
                    </p>
                  </div>

                  {item.sub ? (
                    <ul className="mt-3 space-y-2 border-l-2 border-sky-200 pl-4 sm:ml-12">
                      {item.sub.map((sub) => (
                        <li key={`${sub.label}-${sub.text.slice(0, 24)}`} className="flex gap-2.5">
                          <ListMark>{sub.label}</ListMark>
                          <p className="text-[15px] leading-[1.75] text-slate-800 sm:text-base">
                            {sub.text}
                          </p>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </li>
              ))}
            </ol>
          </div>
        </article>
      </div>
    </div>
  )
}

export default ReliefEnginePage
