'use client'

import { ListMark } from '@/components/topics/operating-material/ListMark'
import React from 'react'
import Link from 'next/link'
import { CarFront } from 'lucide-react'

const points = [
  'It is a self-propelled vehicle which can run on Railway track and as well as on road.',
  'It shall be treated and signaled as a train.',
  'In case of IB Signalling both the section treated as one and worked.',
  'Will run on both track and road in section where maintenance work is done.',
  'Run under supervision of SSE/SE/JE. P.Way who shall be in charge.',
  'Incharge is responsible for traffic block, protection and movement of RRV.',
  'Operator undergoes Pro. ALP training at ZRTI/MLY.',
  'Competency certificate issued valid for 3 years and renewed in the refresher course.',
  'He shall also possess heavy vehicle driving license for road vehicles.',
  "‗ON‘ tracking and ‗OFF‘ tracking can be done both at the stations and at the LC gates.",
  "‗ON‘ tracking and ‗OFF‘ tracking shall not be done during the failure of telephone communication at manned level crossing gate.",
  "The incharge shall give a message supported by PN whenever it has to be ‗off‘ track at the LC gate.",
  "If it has to be ‗on‘ tracking then the incharge shall obtain permission of SM and can place on track only after receiving PN from the SM.",
  "SM before giving permission for ‗on‘ tracking shall take necessary precautions.",
  'Maximum of seven persons including operator are permitted.',
  'Maximum Speed shall be 80 Kmph on road and 60 Kmph on rail in forward direction and 10 Kmph in reverse direction.',
]

const RailRoadVehiclePage = () => {
  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10 text-slate-800 sm:px-6">

      <div className="relative mx-auto max-w-4xl space-y-8 px-4 py-10 sm:px-6 lg:py-16">
        <Link href="/topics/operating-material" className="text-sm font-semibold text-sky-700 hover:text-sky-800">Operating material</Link>
        <article className="space-y-5">
          <header className="mt-4 rounded-2xl bg-linear-to-r from-sky-600 via-indigo-600 to-violet-600 px-6 py-7 shadow-md sm:px-8">

            <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-linear-to-br from-amber-400/25 to-orange-600/30 ring-1 ring-amber-400/40 shadow-lg shadow-amber-950/40 animate-[soft-pulse_3.5s_ease-in-out_infinite]">
              <CarFront className="h-7 w-7 text-white" strokeWidth={1.75} />
            </div>

            <h1 className="text-center text-xl font-bold tracking-tight text-white sm:text-2xl md:text-3xl leading-snug">
              Short Notes on RRV (Rail-cum-Road Vehicle) (S.R. 15.27.9)
            </h1>
          </header>

          <ol className="space-y-3 px-5 py-8 sm:px-10 sm:py-10">
            {points.map((text, index) => (
              <li
                key={`${index}-${text.slice(0, 40)}`}
                className="flex gap-3 rounded-2xl border border-slate-200 bg-white p-4 transition-colors hover:border-slate-300 hover:bg-slate-50 sm:p-5"
                style={{ animation: `fade-up 0.55s ease-out ${0.03 * (index + 1)}s both` }}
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

        <article
          className="space-y-5"
          style={{ animation: 'fade-up 0.55s ease-out 0.2s both' }}
        >
          <header className="mt-4 rounded-2xl bg-linear-to-r from-sky-600 via-indigo-600 to-violet-600 px-6 py-7 shadow-md sm:px-8">
            <h2 className="text-center text-xl font-bold tracking-tight text-white sm:text-2xl leading-snug">
              Maximum Speed for RRV
            </h2>
          </header>

          <div className="px-5 py-7 sm:px-8 sm:py-9">
            <div className="flex gap-2.5 rounded-2xl border border-slate-200 bg-white p-4 sm:p-5">
              <ListMark></ListMark>
              <p className="text-[15px] leading-[1.75] text-slate-800 sm:text-base">
                Maximum speed shall be 80 Kmph on road and 60 Kmph on rail in forward direction and
                10 Kmph in reverse direction.
              </p>
            </div>
          </div>
        </article>
      </div>
    </div>
  )
}

export default RailRoadVehiclePage
