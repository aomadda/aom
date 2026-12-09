'use client'

import React from 'react'
import Link from 'next/link'
import { BrickWall } from 'lucide-react'

const mainPoints = [
  'Every interlocked level crossing gate which is normally kept open for road traffic is provided with a signal (Gate).',
  'This signal shall show stop aspect in both up and down directions when the gate is open for the passage of traffic.',
  'When LC gate is interlocked with station signals, there is no need to provide a separate gate signal.',
  '‗G‘ marker shall be provided on LC gate signal except those controlling the entry into rail-cum-road bridge or where there is a bridge between gate signal and the gate.',
  'In MAS, in rear of gate signal, a distant signal shall be provided.',
  'When a level crossing is located between the Home signal and the distant signal on MAS, the Gate cum Distant signal shall be located at a distance of not less than 180 meters in rear of the gate. This signal shall be provided with a ‗G‘ marker and normal aspect is Stop.',
  'Gate signal in Automatic Signalling Territory: Automatic signals interlocked with level crossing gates are distinguished by the provision of ‗G‘ marker. When the gate is in open condition, the gate signal exhibits STOP aspect with extinguished ‗A‘ marker. When the gate is in closed condition, it works as automatic stop signal with illuminated ‗A‘ marker.',
]

const passingAtOnSubPoints = [
  'Wait for 1 minute by day and 2 minutes by night. If still signal is at ‗ON‘, he may draw ahead cautiously up to the gate.',
  'He can pass the gate on hand signals of gateman.',
  'If the gateman is available and not showing proceed hand signal, Loco Pilot shall wait until hand signaled by the gateman.',
  'If gateman is not available, Loco Pilot can pass the gate on hand signals of crew of the train, who will do so after ensuring the gate is closed and locked.',
  'After passing the gate cautiously, stop and after re-opening the gate by train crew, start the train.',
  'f If gateman is not found, stop the train out of course at next station and report the matter to Station Master (SM).',
]

const CheckPoint = ({ text }: { text: string }) => (
  <li className="flex gap-3 rounded-2xl border border-slate-200 bg-white p-4 transition-colors hover:border-slate-300 hover:bg-slate-50 sm:p-5">
    <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-sky-600 text-sm font-bold text-white">
      ✓
    </span>
    <p className="text-[15px] leading-[1.75] text-slate-800 sm:text-base">{text}</p>
  </li>
)

const GateSignalPage = () => {
  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10 text-slate-800 sm:px-6">

      <div className="relative mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:py-16">
        <Link href="/topics/operating-material" className="text-sm font-semibold text-sky-700 hover:text-sky-800">Operating material</Link>
        <article className="space-y-5">
          <header className="mt-4 rounded-2xl bg-linear-to-r from-sky-600 via-indigo-600 to-violet-600 px-6 py-7 shadow-md sm:px-8">

            <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-linear-to-br from-amber-400/25 to-orange-600/30 ring-1 ring-amber-400/40 shadow-lg shadow-amber-950/40 animate-[soft-pulse_3.5s_ease-in-out_infinite]">
              <BrickWall className="h-7 w-7 text-white" strokeWidth={1.75} />
            </div>

            <h1 className="text-center text-2xl font-bold tracking-tight text-white sm:text-3xl md:text-[2.25rem] leading-snug">
              Gate Signal (G.R. / S.R. 3.34, 3.73)
            </h1>
          </header>

          <ul className="space-y-3 px-5 py-8 sm:px-10 sm:py-10">
            {mainPoints.map((text) => (
              <CheckPoint key={text} text={text} />
            ))}
          </ul>
        </article>

        <article
          className="space-y-5"
          style={{ animation: 'fade-up 0.55s ease-out 0.2s both' }}
        >
          <header className="mt-4 rounded-2xl bg-linear-to-r from-sky-600 via-indigo-600 to-violet-600 px-6 py-7 shadow-md sm:px-8">
            <h2 className="text-center text-xl font-bold tracking-tight text-white sm:text-2xl md:text-3xl leading-snug">
              Passing Gate Signal at „ON‟
            </h2>
          </header>

          <div className="space-y-4 px-5 py-7 sm:px-8 sm:py-9">
            <div className="flex gap-3 rounded-2xl border border-slate-200 bg-white p-4 sm:p-5">
              <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-sky-600 text-sm font-bold text-white">
                1
              </span>
              <p className="pt-0.5 text-[15px] leading-[1.75] text-slate-800 sm:text-base">
                Loco Pilot shall give continuous whistle and stop the train at signal at ‗ON‘.
              </p>
            </div>

            <section className="space-y-3 rounded-2xl border border-slate-200 bg-white p-4 sm:p-5">
              <p className="flex gap-3 text-[15px] leading-[1.75] text-slate-800 sm:text-base">
                <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-sky-600 text-sm font-bold text-white">
                  2
                </span>
                <span>If the gate signal is provided with ‗G‘ marker:</span>
              </p>
              <ul className="ml-2 space-y-3 border-l border-sky-200 pl-4 sm:ml-8 sm:pl-5">
                {passingAtOnSubPoints.map((text) => (
                  <CheckPoint key={text} text={text} />
                ))}
              </ul>
            </section>
          </div>
        </article>
      </div>
    </div>
  )
}

export default GateSignalPage
