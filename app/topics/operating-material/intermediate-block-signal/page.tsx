'use client'

import React from 'react'
import Link from 'next/link'
import { Spline } from 'lucide-react'

const numberedPoints = [
  {
    number: '1',
    text: 'Intermediate block signaling means an arrangement of signals on single line or double line or multiple line in which a long block section is split into two portions, each constituting a separate block section by providing an intermediate block post. A telephone is provided to contact the rear Station Master.',
  },
  {
    number: '2',
    text: 'The intermediate block post is a ‗C‘ class station on a single line or double line or multiple line, remotely controlled from the block station in rear.',
  },
  {
    number: '3',
    text: 'It is provided to increase section capacity, reduce detentions, reduce staff, and secure economy and efficiency in operations.',
  },
  {
    number: '4',
    text: 'On double line, by providing IB post, a lengthy block section is divided into Axle Counter section and IB section. First section from LSS to 400 m beyond IB shall be termed as Axle Counter section and second section from 400 m beyond IB to FSS of the next block section shall be termed as IB section.',
  },
  {
    number: '5',
    text: 'On single line, the first section shall be termed as ‗station controlled Intermediate block section‘ and the section between IB signal to FSS of block section ahead shall be termed as ‗block controlled Intermediate block section‘.',
  },
  {
    number: '6',
    text: 'Axle counters section is controlled by axle counters. One set of axle counters is provided in advance of LSS and another set is provided 400 m in advance of IB Home signal.',
  },
  {
    number: '7',
    text: 'LSS is interlocked with axle counter and IB signal is interlocked with block instrument.',
  },
]

const kIndications = [
  { code: 'K1', text: 'When train passes IB signal at ON.' },
  { code: 'K2', text: 'When train passes LSS in OFF position.' },
  { code: 'K3', text: 'When train passes IB signal at OFF position.' },
  { code: 'K4', text: 'Power fails or when bulb is fused.' },
]

const pbButtons = [
  { code: 'PB-1', text: 'To reset the axle counter when train passed IB signal at ON.' },
  { code: 'PB-2I/Reset button', text: 'To reset the axle counter due to failure or improper counting.' },
  { code: 'PB-3', text: 'To give co-operation to the station in rear.' },
]

const normalWorking = [
  { letter: 'a', text: 'Obtain line clear from advance station (two private numbers, one for LC and one for consent).' },
  { letter: 'b', text: 'Ensure axle counter section is free and take off LSS and IB signal.' },
  { letter: 'c', text: 'When train passes LSS, A/C indication shows occupied and K2 indication appears with buzzer and will be stopped when LSS knob or lever is normalized.' },
  { letter: 'd', text: 'When train passes IB signal (OFF), K3 indication appears with buzzer and it will be stopped when IB signal knob or lever is normalized and advance SM turns the handle of block instrument to TOL position of SGE B.I.' },
  { letter: 'e', text: 'In latest B.I UFSBI/SSBPAC, it automatically comes to TOL position with acknowledgement buttons along with buzzers.' },
  { letter: 'f', text: 'When train completely passes second axle counter (at 400 m from IB), section becomes free.' },
  { letter: 'g', text: 'Then obtain consent (1 private number) for second train and take off LSS.' },
  { letter: 'h', text: 'By the time second train reaches IB signal, first train may clear into advance station and SM will get Line clear (1 private number) to enter IB section.' },
  { letter: 'i', text: 'Rear SM can take off IB signal.' },
]




const IntermediateBlockSignalPage = () => {
  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10 text-slate-800 sm:px-6">

      <div className="relative mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:py-16">
        <Link href="/topics/operating-material" className="text-sm font-semibold text-sky-700 hover:text-sky-800">Operating material</Link>
        <article className="space-y-5">
          <header className="mt-4 rounded-2xl bg-linear-to-r from-sky-600 via-indigo-600 to-violet-600 px-6 py-7 shadow-md sm:px-8">

            <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-linear-to-br from-amber-400/25 to-orange-600/30 ring-1 ring-amber-400/40 shadow-lg shadow-amber-950/40 animate-[soft-pulse_3.5s_ease-in-out_infinite]">
              <Spline className="h-7 w-7 text-white" strokeWidth={1.75} />
            </div>

            <h1 className="text-center text-2xl font-bold tracking-tight text-white sm:text-3xl md:text-[2.25rem] leading-snug">
              IB Signal (G.R./S.R. 3.75, S.R. 14.13, 14.14)
            </h1>
            <p className="mt-4 text-center text-base font-semibold text-amber-800/90 sm:text-lg">
              Double Line / Single Line
            </p>
          </header>

          <div className="space-y-4 px-5 py-8 sm:px-10 sm:py-10">
            {numberedPoints.map((item, index) => (
              <div
                key={item.number}
                className="flex gap-3 rounded-2xl border border-slate-200 bg-white p-4 transition-colors hover:border-slate-300 hover:bg-slate-50 sm:p-5"
                style={{ animation: `fade-up 0.55s ease-out ${0.04 * (index + 1)}s both` }}
              >
                <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-sky-600 text-sm font-bold text-white">
                  {item.number}
                </span>
                <p className="pt-0.5 text-[15px] leading-[1.75] text-slate-800 sm:text-base">{item.text}</p>
              </div>
            ))}

            <section className="space-y-3 rounded-2xl border border-slate-200 bg-white p-4 sm:p-5">
              <p className="flex gap-3 text-[15px] leading-[1.75] text-slate-800 sm:text-base">
                <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-sky-600 text-sm font-bold text-white">
                  8
                </span>
                <span>On SM panel, A/C indication, K1, K2, K3, K4 indications, and signal repeater indications are provided.</span>
              </p>
              <ul className="ml-2 space-y-3 border-l border-sky-200 pl-4 sm:ml-8 sm:pl-5">
                {kIndications.map((item) => (
                  <li
                    key={item.code}
                    className="flex gap-3 rounded-2xl border border-slate-200 bg-white p-3.5 sm:p-4"
                  >
                    <span className="mt-0.5 inline-flex h-7 min-w-7 shrink-0 items-center justify-center rounded-lg bg-linear-to-br from-amber-400/20 to-orange-600/20 px-1.5 text-xs font-bold text-amber-800 ring-1 ring-amber-400/30">
                      {item.code}
                    </span>
                    <p className="pt-0.5 text-[15px] leading-relaxed text-slate-800 sm:text-base">{item.text}</p>
                  </li>
                ))}
              </ul>
              <p className="rounded-2xl border border-amber-500/20 bg-amber-500/10 px-4 py-3 text-[15px] font-semibold leading-relaxed text-amber-800 ring-1 ring-amber-400/15 sm:text-base">
                In addition to these indications, a buzzer is also provided.
              </p>
            </section>

            <section className="space-y-3 rounded-2xl border border-slate-200 bg-white p-4 sm:p-5">
              <p className="flex gap-3 text-[15px] leading-[1.75] text-slate-800 sm:text-base">
                <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-sky-600 text-sm font-bold text-white">
                  9
                </span>
                <span>PB-1, PB-2, PB-3 (Analog), PB-I, Reset Buttons, PB-III (Digital) emergency release buttons are also provided.</span>
              </p>
              <ul className="ml-2 space-y-3 border-l border-sky-200 pl-4 sm:ml-8 sm:pl-5">
                {pbButtons.map((item) => (
                  <li
                    key={item.code}
                    className="flex gap-3 rounded-2xl border border-slate-200 bg-white p-3.5 sm:p-4"
                  >
                    <span className="mt-0.5 inline-flex h-auto min-w-fit shrink-0 items-center justify-center rounded-lg bg-linear-to-br from-amber-400/20 to-orange-600/20 px-2 py-1 text-xs font-bold text-amber-800 ring-1 ring-amber-400/30">
                      {item.code}
                    </span>
                    <p className="pt-0.5 text-[15px] leading-relaxed text-slate-800 sm:text-base">{item.text}</p>
                  </li>
                ))}
              </ul>
              <p className="rounded-2xl border border-amber-500/20 bg-amber-500/10 px-4 py-3 text-[15px] font-semibold leading-relaxed text-amber-800 ring-1 ring-amber-400/15 sm:text-base">
                For any above reasons to be reset, SM shall make an entry in concerned registers.
              </p>
            </section>

            <section className="space-y-3 rounded-2xl border border-slate-200 bg-white p-4 sm:p-5">
              <p className="flex gap-3 text-[15px] font-semibold leading-[1.75] text-amber-800 sm:text-base">
                <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-sky-600 text-sm font-bold text-white">
                  10
                </span>
                <span>Normal working (Double Line):</span>
              </p>
              <ul className="ml-2 space-y-3 border-l border-sky-200 pl-4 sm:ml-8 sm:pl-5">
                {normalWorking.map((item) => (
                  <li
                    key={item.letter}
                    className="flex gap-3 rounded-2xl border border-slate-200 bg-white p-3.5 sm:p-4"
                  >
                    <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-linear-to-br from-amber-400/20 to-orange-600/20 text-xs font-bold text-amber-800 ring-1 ring-amber-400/30">
                      {item.letter}
                    </span>
                    <p className="text-[15px] leading-relaxed text-slate-800 sm:text-base">{item.text}</p>
                  </li>
                ))}
              </ul>
            </section>

            <div className="flex gap-3 rounded-2xl border border-slate-200 bg-white p-4 transition-colors hover:border-slate-300 hover:bg-slate-50 sm:p-5">
              <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-sky-600 text-sm font-bold text-white">
                11
              </span>
              <p className="pt-0.5 text-[15px] leading-[1.75] text-slate-800 sm:text-base">
                On single line (IB section), first the direction of traffic shall be established and then the line clear shall be obtained from the block section in advance as per the established direction of traffic. Only after establishing the direction of traffic, the train movement in the station controlled Intermediate block section shall be permitted.
              </p>
            </div>
          </div>
        </article>
      </div>
    </div>
  )
}

export default IntermediateBlockSignalPage
