'use client'

import { ListMark } from '@/components/topics/operating-material/ListMark'
import React from 'react'
import Link from 'next/link'
import { Handshake } from 'lucide-react'

type Rule =
  | { type: 'text'; text: string }
  | {
      type: 'nested'
      intro: string
      items: Array<{ label: string; text: string }>
    }
  | {
      type: 'list'
      intro: string
      items: Array<{ label: string; text: string }>
    }

const rules: Rule[] = [
  {
    type: 'text',
    text: 'All right signals are exchanged between Guard, Loco Pilot, and Station Staff to ensure that the train is running in a safe and proper manner.',
  },
  {
    type: 'text',
    text: 'The All-Right signal is given by holding out the green flag horizontally by day and by showing the green light horizontally by night.',
  },
  {
    type: 'text',
    text: 'In case of full-length train/longer loads, when it is not possible to exchange the signals physically, then walkie-talkies may be used duly clearly mentioning the identity.',
  },
  {
    type: 'nested',
    intro:
      'While working trains like Vande Bharat, where red and green lights have been provided at top corner on both the ends for exchange of all right signals, LP and Guard shall exchange all right signals to the station staff by switching ‗ON‘ such light of their respective units. They shall also convey the signals to each other through telecommunication provided in the train or on walkie-talkie.',
    items: [
      {
        label: 'a',
        text: "If the signal exchange light is defective, they shall acknowledge all 'All Right' signals by exhibiting the proceed hand signal.",
      },
      {
        label: 'b',
        text: 'Signal exchange light does not relieve the Loco Pilot, Assistant Loco Pilot, or Train Manager from observing the hand signal exchange given by station staff, train passing staff, or running staff of adjacent trains.',
      },
    ],
  },
  {
    type: 'list',
    intro: 'All right signals shall be exchanged:',
    items: [
      { label: 'i', text: 'When a train starts after stopping at a station.' },
      { label: 'ii', text: 'When a train starts after stopping between stations.' },
      { label: 'iii', text: 'When a train runs through a station.' },
      { label: 'iv', text: 'While passing through ghat sections.' },
      { label: 'v', text: 'While approaching important girder bridges.' },
      { label: 'vi', text: 'When last vehicle has cleared the Caution Order spot.' },
      { label: 'vii', text: 'After clearance of the loop line crossover points at a station.' },
      { label: 'viii', text: 'When any train passing on the adjacent line(s).' },
    ],
  },
]

const ExchangeOfAllRightSignalsPage = () => {
  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10 text-slate-800 sm:px-6">

      <div className="relative mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:py-16">
        <Link href="/topics/operating-material" className="text-sm font-semibold text-sky-700 hover:text-sky-800">Operating material</Link>
        <article className="space-y-5">
          <header className="mt-4 rounded-2xl bg-linear-to-r from-sky-600 via-indigo-600 to-violet-600 px-6 py-7 shadow-md sm:px-8">

            <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-linear-to-br from-amber-400/25 to-orange-600/30 ring-1 ring-amber-400/40 shadow-lg shadow-amber-950/40 animate-[soft-pulse_3.5s_ease-in-out_infinite]">
              <Handshake className="h-7 w-7 text-white" strokeWidth={1.75} />
            </div>

            <h1 className="text-center text-xl font-bold tracking-tight text-white sm:text-2xl md:text-3xl leading-snug">
              G.R. 4.42 Method of Exchange of All Right Signals
            </h1>
          </header>

          <ol className="space-y-3 px-5 py-8 sm:px-10 sm:py-10">
            {rules.map((rule, index) => (
              <li
                key={index}
                className="flex gap-3 rounded-2xl border border-slate-200 bg-white p-4 transition-colors hover:border-slate-300 hover:bg-slate-50 sm:p-5"
                style={{ animation: `fade-up 0.55s ease-out ${0.05 * (index + 1)}s both` }}
              >
                <span className="mt-0.5 inline-flex h-7 min-w-7 shrink-0 items-center justify-center rounded-full bg-sky-600 px-2 text-xs font-bold text-white">
                  {index + 1}
                </span>

                {rule.type === 'text' ? (
                  <p className="pt-0.5 text-[15px] leading-[1.75] text-slate-800 sm:text-base">{rule.text}</p>
                ) : (
                  <div className="min-w-0 flex-1 space-y-3 pt-0.5">
                    <p className="text-[15px] leading-[1.75] text-slate-800 sm:text-base">{rule.intro}</p>
                    <ul className="space-y-2.5">
                      {rule.items.map((item) => (
                        <li
                          key={item.label}
                          className="rounded-xl border border-slate-200 bg-white p-3.5 sm:p-4"
                        >
                          <div className="flex gap-2.5">
                            <ListMark>{item.label}</ListMark>
                            <p className="text-[15px] leading-[1.75] text-slate-800 sm:text-base">{item.text}</p>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </li>
            ))}
          </ol>
        </article>
      </div>
    </div>
  )
}

export default ExchangeOfAllRightSignalsPage
