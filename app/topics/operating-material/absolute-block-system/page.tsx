'use client'

import { ListMark } from '@/components/topics/operating-material/ListMark'
import React from 'react'
import Link from 'next/link'
import { Layers } from 'lucide-react'

type SubPoint = { label: string; text: string; nested?: SubPoint[] }

const essentialsOne: SubPoint[] = [
  {
    label: '',
    text: 'No train shall be allowed to leave a block station unless line clear has been received from the block station in advance, and',
  },
  {
    label: '',
    text: 'On double lines, such line clear shall not be given unless line is clear, not only up to the first stop signal at the block station at which such line clear is given, but also for an adequate distance beyond it;',
  },
  {
    label: '',
    text: 'On single lines, such line clear shall not be given unless line is clear of trains running in the same direction, not only up to the first stop signal at the block station at which such line clear is given, but also for an adequate distance beyond it, and is clear of trains running in the direction towards the block section to which such line clear is given.',
  },
]

const adequateDistance: SubPoint[] = [
  {
    label: 'a',
    text: '400 meters in case of TALQ signaling or TACLS, and',
  },
  {
    label: 'b',
    text: '180 meters in case of MAS or Modified Lower Quadrant Signaling.',
  },
]

const doubleLineClear: SubPoint[] = [
  { label: 'a', text: 'The whole of the last preceding train has arrived complete;' },
  {
    label: 'b',
    text: "All necessary signals have been put back to ‗on‘ behind the said train; and",
  },
  {
    label: 'c',
    text: 'The line is clear –',
    nested: [
      {
        label: 'i',
        text: 'At stations equipped with two-aspect signalling – up to the Home signal, or',
      },
      {
        label: 'ii',
        text: 'At stations equipped with multiple-aspect signalling or modified lower quadrant signalling – up to the outermost facing points or the Block Section Limit Board (if any).',
      },
    ],
  },
]

const singleLineClear: SubPoint[] = [
  { label: 'a', text: 'The whole of the last preceding train has arrived complete;' },
  {
    label: 'b',
    text: "All necessary signals have been put back to ON behind the said train; and",
  },
  {
    label: 'c',
    text: 'The line is clear –',
    nested: [
      {
        label: 'i',
        text: 'At stations equipped with two-aspect signalling – up to the Shunting Limit Board or Advanced Starter (if any) at that end of the station nearest to the expected train, or up to the Home signal if there is no Shunting Limit Board or Advanced Starter, or up to the outermost facing points if there is no Shunting Limit Board or Advanced Starter or Home signal;',
      },
      {
        label: 'ii',
        text: 'At stations equipped with multiple-aspect signalling or modified lower quadrant signalling – up to the Shunting Limit Board or Advanced Starter (if any) at the end of the station nearest to the expected train, or up to the outermost facing points if there is no Shunting Limit Board or Advanced Starter.',
      },
    ],
  },
]

function SubList({ items }: { items: SubPoint[] }) {
  return (
    <ul className="mt-3 space-y-2.5 border-l-2 border-sky-200 pl-4">
      {items.map((item) => (
        <li key={`${item.label}-${item.text.slice(0, 40)}`}>
          <div className="flex gap-2.5">
            <ListMark>{item.label}</ListMark>
            <p className="text-[15px] leading-[1.75] text-slate-800 sm:text-base">{item.text}</p>
          </div>
          {item.nested ? (
            <ul className="mt-2 space-y-2 border-l-2 border-sky-200 pl-4">
              {item.nested.map((n) => (
                <li key={`${n.label}-${n.text.slice(0, 40)}`} className="flex gap-2.5">
                  <ListMark>{n.label}</ListMark>
                  <p className="text-[15px] leading-[1.75] text-slate-800 sm:text-base">{n.text}</p>
                </li>
              ))}
            </ul>
          ) : null}
        </li>
      ))}
    </ul>
  )
}

const AbsoluteBlockSystemPage = () => {
  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10 text-slate-800 sm:px-6">

      <div className="relative mx-auto max-w-4xl space-y-8 px-4 py-10 sm:px-6 lg:py-16">
        <Link href="/topics/operating-material" className="text-sm font-semibold text-sky-700 hover:text-sky-800">Operating material</Link>
        <article className="space-y-5">
          <header className="mt-4 rounded-2xl bg-linear-to-r from-sky-600 via-indigo-600 to-violet-600 px-6 py-7 shadow-md sm:px-8">

            <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-linear-to-br from-amber-400/25 to-orange-600/30 ring-1 ring-amber-400/40 shadow-lg shadow-amber-950/40 animate-[soft-pulse_3.5s_ease-in-out_infinite]">
              <Layers className="h-7 w-7 text-white" strokeWidth={1.75} />
            </div>

            <h1 className="text-center text-xl font-bold tracking-tight text-white sm:text-2xl md:text-3xl leading-snug">
              Essentials of the Absolute Block System (G.R. 8.01)
            </h1>
          </header>

          <div className="space-y-4 px-5 py-8 sm:px-10 sm:py-10">
            <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5">
              <div className="flex gap-3">
                <span className="mt-0.5 inline-flex h-7 min-w-7 shrink-0 items-center justify-center rounded-full bg-sky-600 px-2 text-xs font-bold text-white">
                  1
                </span>
                <p className="pt-0.5 text-[15px] leading-[1.75] text-slate-800 sm:text-base">
                  Where trains are worked on the absolute block system:
                </p>
              </div>
              <div className="sm:ml-12">
                <SubList items={essentialsOne} />
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5">
              <div className="flex gap-3">
                <span className="mt-0.5 inline-flex h-7 min-w-7 shrink-0 items-center justify-center rounded-full bg-sky-600 px-2 text-xs font-bold text-white">
                  2
                </span>
                <p className="pt-0.5 text-[15px] leading-[1.75] text-slate-800 sm:text-base">
                  Unless otherwise directed by approved special instructions, the adequate distance
                  referred to in clauses (b) and (c) of sub-rule (1) shall not be less than:
                </p>
              </div>
              <div className="sm:ml-12">
                <SubList items={adequateDistance} />
              </div>
            </div>
          </div>
        </article>

        <article
          className="space-y-5"
          style={{ animation: 'fade-up 0.55s ease-out 0.15s both' }}
        >
          <header className="mt-4 rounded-2xl bg-linear-to-r from-sky-600 via-indigo-600 to-violet-600 px-6 py-7 shadow-md sm:px-8">
            <h2 className="text-center text-xl font-bold tracking-tight text-white sm:text-2xl md:text-3xl leading-snug">
              Conditions for Granting Line Clear (G.R. 8.02/3/4)
            </h2>
          </header>

          <div className="space-y-4 px-5 py-7 sm:px-8 sm:py-9">
            <h3 className="text-center text-base font-semibold text-amber-800 sm:text-lg">
              Conditions for Granting Line Clear at a Class „B‟ Station
            </h3>

            <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5">
              <div className="flex gap-3">
                <span className="mt-0.5 inline-flex h-7 min-w-7 shrink-0 items-center justify-center rounded-full bg-sky-600 px-2 text-xs font-bold text-white">
                  1
                </span>
                <p className="pt-0.5 text-[15px] leading-[1.75] text-slate-800 sm:text-base">
                  At a class B station on double line, the line shall not be considered clear and
                  line clear shall not be given, unless:
                </p>
              </div>
              <div className="sm:ml-12">
                <SubList items={doubleLineClear} />
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5">
              <div className="flex gap-3">
                <span className="mt-0.5 inline-flex h-7 min-w-7 shrink-0 items-center justify-center rounded-full bg-sky-600 px-2 text-xs font-bold text-white">
                  2
                </span>
                <p className="pt-0.5 text-[15px] leading-[1.75] text-slate-800 sm:text-base">
                  At a class B station on single line, the line shall not be considered clear and
                  line clear shall not be given, unless:
                </p>
              </div>
              <div className="sm:ml-12">
                <SubList items={singleLineClear} />
              </div>
            </div>
          </div>
        </article>
      </div>
    </div>
  )
}

export default AbsoluteBlockSystemPage
