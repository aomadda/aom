'use client'

import React from 'react'
import Link from 'next/link'
import { CircleDot } from 'lucide-react'

const points = [
  'Rail dolly is a device with two or more wheels moved manually on one rail to carry rail/sleeper in suspended position.',
  'When necessary, the suspended position dropped and dolly cleared off track.',
  'Manned by not less then two persons.',
  'The in charge of working shall not be lower rank than keyman.',
  'He must hold competency certificate issued by PWI, valid for 5 years.',
  'Worked only when visibility is clear up to 1200m.',
  'It shall not be worked in section having gradient steeper than 1 in 200.',
  'Not more than 6 rail dollies can work at a time in the block section.',
  'Not longer than 3 wielded rail to be carried by one dolly.',
  'Normally worked without block protection, but work under block protection in case of visibility is not clear and heavier rail is carried.',
  'On Single line stop hand signal exhibited at 1200m from either direction.',
  'While passing L/C gates the official shall ensure safe passage of rail dollies.',
]

const RailDollyPage = () => {
  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10 text-slate-800 sm:px-6">

      <div className="relative mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:py-16">
        <Link href="/topics/operating-material" className="text-sm font-semibold text-sky-700 hover:text-sky-800">Operating material</Link>
        <article className="space-y-5">
          <header className="mt-4 rounded-2xl bg-linear-to-r from-sky-600 via-indigo-600 to-violet-600 px-6 py-7 shadow-md sm:px-8">

            <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-linear-to-br from-amber-400/25 to-orange-600/30 ring-1 ring-amber-400/40 shadow-lg shadow-amber-950/40 animate-[soft-pulse_3.5s_ease-in-out_infinite]">
              <CircleDot className="h-7 w-7 text-white" strokeWidth={1.75} />
            </div>

            <h1 className="text-center text-xl font-bold tracking-tight text-white sm:text-2xl md:text-3xl leading-snug">
              Short Notes on Rail Dolly (S.R. 15.27.8)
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

export default RailDollyPage
