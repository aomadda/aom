'use client'

import { ListMark } from '@/components/topics/operating-material/ListMark'
import React from 'react'
import Link from 'next/link'
import { Bike } from 'lucide-react'

type SubPoint = { label: string; text: string }

type Point = {
  text: string
  sub?: SubPoint[]
}

const definitions: Point[] = [
  {
    text: 'A vehicle which can be lifted bodily off the line by four men shall be deemed to be a trolley and any similar but heavier vehicle shall be deemed to be a lorry.',
  },
  { text: 'Any trolley which is self-propelled, by means of a motor, is motor trolley.' },
  { text: 'Push trollies and lorries shall always be pushed and not pulled.' },
  {
    text: 'Cycle trollies or trollies which are propelled by pedaling instead of pushing, and moped trollies can either be driven by a motor or pedaled. It may be pushed when necessary, but not pulled.',
  },
  {
    text: 'Cycle trollies and moped trollies shall be treated as push trollies in all respects.',
  },
  { text: 'Push trollies / motor trolley shall be manned by at least four trolley men.' },
  {
    text: 'Lorries shall be manned by at least six lorry men exclusive of any flagman.',
  },
  {
    text: 'A cycle trolley or moped trolley shall be manned by three persons including the person pedaling or driving.',
  },
  {
    text: 'Maximum number of men to be carried:',
    sub: [
      { label: 'i', text: 'Push trolley – ten on BG' },
      { label: 'ii', text: 'Cycle trolley or moped trolley shall not exceed five.' },
      { label: 'iii', text: 'Motor trolley – ten on BG.' },
    ],
  },
]

const working: Point[] = [
  {
    text: 'A motor trolley shall always run under block protection and it shall be treated and signaled as a train. It shall not be placed on any line without permission of SM. Motor trolley may follow a train or another motor trolley during daylight hours in clear light only.',
  },
  { text: 'SM shall obtain line clear on block telephone.' },
  { text: 'On IB section, treat two block sections as one block section.' },
  { text: 'On single line – tokenless & double line: T/A.1525.' },
  {
    text: "Relevant free starters can be taken off. Place ‗trolley online‘ cap on the plunger.",
  },
  {
    text: "On double line, turn the block handle to TOL position and place ‗trolley online‘ cap on the commutator.",
  },
  { text: 'On single line, reception signals can be taken off.' },
  {
    text: 'On arrival, in charge of motor trolley will sign with time and date on authority and deliver to SM with an endorsement. Authority shall be pasted in the Station Diary.',
  },
  { text: 'Clearance may be informed to the SM in rear supported by PN.' },
  { text: 'All entries should be made in red ink in the TSR.' },
]

const following: Point[] = [
  {
    text: 'A motor trolley/motor trollies may be allowed to follow a train/motor trolley during daylight hours and in clear weather only.',
  },
  { text: 'Train will be despatched on normal authority to proceed.' },
  {
    text: 'Advise SM in advance by message and obtain his permission supported by private number.',
  },
  { text: 'Motor trolley will be despatched on T/1525.' },
  { text: 'Out report shall be given separately and make an entry in TSR.' },
  { text: 'In a section where IB is provided, treat two block sections as one.' },
  {
    text: 'In Automatic Block System, automatic working shall be suspended and introduce Absolute Block System.',
  },
  {
    text: 'Motor trolley will be treated as last vehicle of the train which it is following.',
  },
  {
    text: 'The reception signal lever/knob shall not be normalized after the arrival of the train and the points shall not be altered and the block section should not be cleared until the arrival of motor trolley.',
  },
  {
    text: 'In report shall be sent separately for train/motor trolley and following motor trolley and make separate entries in the TSR.',
  },
  { text: 'Red ink entry shall be made in the TSR.' },
  {
    text: 'On arrival at the station, the official in-charge of trolley will hand over the T.1525 with an endorsement that the motor trolley arrived complete with date and time and sign in the TSR.',
  },
  { text: 'The SM will intimate the block station in rear, supported by PN.' },
  {
    text: 'Motor trolley following goods train on the sections specified (15.26.2.1) is not permitted.',
  },
]

function NumberedList({ items }: { items: Point[] }) {
  return (
    <ol className="space-y-3">
      {items.map((item, index) => (
        <li
          key={`${index}-${item.text.slice(0, 40)}`}
          className="rounded-2xl border border-slate-200 bg-white p-4 transition-colors hover:border-slate-300 hover:bg-slate-50 sm:p-5"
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
                <li key={`${sub.label}-${sub.text}`} className="flex gap-2.5">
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
  )
}

function SectionCard({
  title,
  children,
  delay = 0,
}: {
  title: string
  children: React.ReactNode
  delay?: number
}) {
  return (
    <article
      className="space-y-5"
      style={{ animation: `fade-up 0.55s ease-out ${delay}s both` }}
    >
      <header className="mt-4 rounded-2xl bg-linear-to-r from-sky-600 via-indigo-600 to-violet-600 px-6 py-7 shadow-md sm:px-8">
        <h2 className="text-center text-xl font-bold tracking-tight text-white sm:text-2xl leading-snug">
          {title}
        </h2>
      </header>
      <div className="space-y-4 px-5 py-7 sm:px-8 sm:py-9">{children}</div>
    </article>
  )
}

const MotorTrolleyPage = () => {
  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10 text-slate-800 sm:px-6">

      <div className="relative mx-auto max-w-4xl space-y-8 px-4 py-10 sm:px-6 lg:py-16">
        <Link href="/topics/operating-material" className="text-sm font-semibold text-sky-700 hover:text-sky-800">Operating material</Link>
        <article className="space-y-5">
          <header className="mt-4 rounded-2xl bg-linear-to-r from-sky-600 via-indigo-600 to-violet-600 px-6 py-7 shadow-md sm:px-8">
            <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-linear-to-br from-amber-400/25 to-orange-600/30 ring-1 ring-amber-400/40 shadow-lg shadow-amber-950/40 animate-[soft-pulse_3.5s_ease-in-out_infinite]">
              <Bike className="h-7 w-7 text-white" strokeWidth={1.75} />
            </div>
            <h1 className="text-center text-xl font-bold tracking-tight text-white sm:text-2xl md:text-3xl leading-snug">
              Trolley, Lorry and Motor Trolley (G.R/S.R. 15.18)
            </h1>
          </header>
          <div className="px-5 py-8 sm:px-10 sm:py-10">
            <NumberedList items={definitions} />
          </div>
        </article>

        <SectionCard title="Working of Motor Trolley (S.R. 15.25)" delay={0.1}>
          <NumberedList items={working} />
        </SectionCard>

        <SectionCard title="Motor trolley following a train:" delay={0.15}>
          <NumberedList items={following} />
        </SectionCard>
      </div>
    </div>
  )
}

export default MotorTrolleyPage
