'use client'

import React from 'react'
import Link from 'next/link'
import { ClipboardList } from 'lucide-react'

type Point =
  | { num: number; text: string }
  | { num: number; text: string; letters: { label: string; text: string }[] }

const points: Point[] = [
  {
    num: 1,
    text: 'It is prepared by station staff or TNC where available from hand book.',
  },
  {
    num: 2,
    text: 'The TNC should note down the particulars of vehicles in the handbook from the wagons/vehicles.',
  },
  {
    num: 3,
    text: 'This shall be prepared in ink carefully and legibly.',
  },
  {
    num: 4,
    text: 'VGs shall be prepared direct from the TNC‘s handbook.',
  },
  {
    num: 5,
    text: 'The entries should not be copied from one VG to another VG.',
  },
  {
    num: 6,
    text: 'The VG is prepared in a format suitable for computer transaction.',
  },
  {
    num: 7,
    text: 'The entries are made in the relevant columns and in serial order as per formation either from train engine or brake van.',
  },
  {
    num: 8,
    text: 'VGs of through goods trains shall be made in duplicate, one copy shall be handed over to the SM of the first / last terminal station of the Division for submission to the DRM and the original must go to the destination station by way of transfer from Guard to Guard.',
  },
  {
    num: 9,
    text: 'The particulars to be entered in VG are as follows:',
    letters: [
      { label: 'a', text: 'Owning Railway' },
      { label: 'b', text: 'Painted Number' },
      { label: 'c', text: 'Wagon code' },
      { label: 'd', text: 'Empty or loaded' },
      { label: 'e', text: 'From and To station' },
      { label: 'f', text: 'Tare weight' },
      { label: 'g', text: 'Gross weight' },
      { label: 'h', text: 'Remarks if any' },
    ],
  },
  {
    num: 10,
    text: 'Whenever vehicles are attached/detached to a train at intermediate stations the entries shall be made by the station staff and when vehicles are detached, the Guard should obtain the signature of station staff on the VG.',
  },
  {
    num: 11,
    text: 'Before starting the train, the Guard is responsible for checking the load with the entries in the VG.',
  },
  {
    num: 12,
    text: 'On completion of journey the VG must be handed over to the SM.',
  },
  {
    num: 13,
    text: 'VGs of Mail/Express, Passenger, Troop trains and special trains to be sent to PCOM and Mixed and Goods trains to DRM along with a summary sheet every day.',
  },
  {
    num: 14,
    text: 'For calculation purpose a bogie coaching stock when attached to goods train shall be reckoned as 2½ units.',
  },
]

const VehicleGuidancePage = () => {
  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10 text-slate-800 sm:px-6">

      <div className="relative mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:py-16">
        <Link href="/topics/operating-material" className="text-sm font-semibold text-sky-700 hover:text-sky-800">Operating material</Link>
        <article className="space-y-5">
          <header className="mt-4 rounded-2xl bg-linear-to-r from-sky-600 via-indigo-600 to-violet-600 px-6 py-7 shadow-md sm:px-8">

            <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-linear-to-br from-amber-400/25 to-orange-600/30 ring-1 ring-amber-400/40 shadow-lg shadow-amber-950/40 animate-[soft-pulse_3.5s_ease-in-out_infinite]">
              <ClipboardList className="h-7 w-7 text-white" strokeWidth={1.75} />
            </div>

            <h1 className="text-center text-xl font-bold tracking-tight text-white sm:text-2xl md:text-3xl leading-snug">
              Vehicle Guidance (VG) (S.R. 4.25.3)
            </h1>
          </header>

          <ol className="space-y-3 px-5 py-8 sm:px-10 sm:py-10">
            {points.map((item, index) => (
              <li
                key={item.num}
                className="rounded-2xl border border-slate-200 bg-white p-4 transition-colors hover:border-slate-300 hover:bg-slate-50 sm:p-5"
                style={{ animation: `fade-up 0.55s ease-out ${0.04 * (index + 1)}s both` }}
              >
                <div className="flex gap-3">
                  <span className="mt-0.5 inline-flex h-7 min-w-7 shrink-0 items-center justify-center rounded-full bg-sky-600 px-2 text-xs font-bold text-white">
                    {item.num}
                  </span>
                  <p className="pt-0.5 text-[15px] leading-[1.75] text-slate-800 sm:text-base">{item.text}</p>
                </div>

                {'letters' in item && item.letters ? (
                  <ul className="mt-3 grid gap-2.5 sm:grid-cols-2 sm:pl-12">
                    {item.letters.map((letter) => (
                      <li
                        key={letter.label}
                        className="flex gap-3 rounded-xl border border-slate-200 bg-white p-3.5"
                      >
                        <span className="mt-0.5 inline-flex h-7 min-w-7 shrink-0 items-center justify-center rounded-lg bg-linear-to-br from-amber-400/20 to-orange-600/20 px-1.5 text-xs font-bold text-amber-800/90 ring-1 ring-amber-400/30">
                          {letter.label}
                        </span>
                        <p className="pt-0.5 text-[15px] leading-[1.75] text-slate-800 sm:text-base">{letter.text}</p>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </li>
            ))}
          </ol>
        </article>
      </div>
    </div>
  )
}

export default VehicleGuidancePage
