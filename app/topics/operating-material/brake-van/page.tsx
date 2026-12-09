'use client'

import React from 'react'
import Link from 'next/link'
import { Package } from 'lucide-react'

const loadingPoints = [
  'Loaded at stations of primary maintenance in both SLRs (and more) inside cupboard locked with one time lock (OTL) and sealed jointly by SE/JE C&W and Dy SS.',
  'In EMU/MEMU, loaded in low tension compartments in motor coach. In DMU/DHMU, space available in driving trailer cab.',
  'All SLRs shall be joinjointly checked in return direction at the primary maintenance station.',
]

const equipmentHeaders = ['Item', 'Quantity', 'Responsibility', 'Duration']

const equipmentRows = [
  ['Portable Control Telephone (2/4 wire type as required)', '1 set', 'SE/JE-Tele', '6 months'],
  ['Portable Train lighting equipment', '1 set', 'SE/JE-TL', '6 months'],
  ['Fire extinguisher (DCP type)', '2 Nos.', 'SE/JE-C&W', '1 year'],
  ['Wooden Wedges/Skids', '2 Nos.', 'SE/JE-C&W', '---'],
  ['Stretcher in good condition', '1 No.', 'Dy.SS', '---'],
  ['Rope ladders with suitable hooks', '2 Nos. (min)', 'JE(C&W)', '---'],
]

const afterLoadingPoints = [
  { num: 5, text: 'After loading, the staff provide OTL, cover with Rexene pouch, tie and seal.' },
  { num: 6, text: 'SE/JE (C&W) keep ONE spare OTL in cabinet in unlocked condition.' },
  { num: 7, text: 'Every trip is monitored on PF on arrival.' },
  { num: 8, text: 'A sticker shall be pasted in the SLR with S.No. of equipment and instructions for the guard.' },
  { num: 9, text: 'JE/SE, DySS maintaining BV equipment procure initially for all SLRs plus 10% extra.' },
  { num: 10, text: 'Dy SS/TNC to obtain acknowledgement of Guard in the register & VG at originating station.' },
  { num: 11, text: 'Incoming and outgoing Guard make entries in VG and rough journal about intactness of OTL.' },
  {
    num: 12,
    text: 'In case of missing or broken OTL, Guard to give message to SM of the station, copy to SM of originating station indicating train number, SLR No., missing BV equipment with S.No. along with date, location etc.',
  },
  {
    num: 13,
    text: 'If any of the equipment is used, the Guard shall give message to SE/JE – C&W and Dy.SS of the originating station indicating date, time and place of usage so as to facilitate re-coupement of equipment if required.',
  },
  { num: 14, text: 'SM of originating station advises the concerned and recoups on arrival of train.' },
]



const BrakeVanPage = () => {
  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10 text-slate-800 sm:px-6">

      <div className="relative mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:py-16">
        <Link href="/topics/operating-material" className="text-sm font-semibold text-sky-700 hover:text-sky-800">Operating material</Link>
        <article className="space-y-5">
          <header className="mt-4 rounded-2xl bg-linear-to-r from-sky-600 via-indigo-600 to-violet-600 px-6 py-7 shadow-md sm:px-8">

            <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-linear-to-br from-amber-400/25 to-orange-600/30 ring-1 ring-amber-400/40 shadow-lg shadow-amber-950/40 animate-[soft-pulse_3.5s_ease-in-out_infinite]">
              <Package className="h-7 w-7 text-white" strokeWidth={1.75} />
            </div>

            <h1 className="text-center text-xl font-bold tracking-tight text-white sm:text-2xl md:text-3xl leading-snug">
              G.R. 4.19.6 Brake Van Equipment
            </h1>
          </header>

          <div className="space-y-6 px-5 py-8 sm:px-10 sm:py-10">
            <section className="space-y-3">
              <h2 className="border-l-4 border-amber-500/70 pl-3 text-lg font-bold text-amber-800 sm:text-xl">
                S.R. 4.19.4.1 Loading of Brake Van Equipment
              </h2>
              <p className="rounded-2xl border border-slate-200 bg-white p-4 text-[15px] leading-[1.75] text-slate-800 sm:p-5 sm:text-base">
                Every coaching train is provided with Brake Van (BV) equipment.
              </p>
              <ol className="space-y-3">
                {loadingPoints.map((text, index) => (
                  <li
                    key={text}
                    className="flex gap-3 rounded-2xl border border-slate-200 bg-white p-4 transition-colors hover:border-slate-300 hover:bg-slate-50 sm:p-5"
                  >
                    <span className="mt-0.5 inline-flex h-7 min-w-7 shrink-0 items-center justify-center rounded-full bg-sky-600 px-2 text-xs font-bold text-white">
                      {index + 1}
                    </span>
                    <p className="pt-0.5 text-[15px] leading-[1.75] text-slate-800 sm:text-base">{text}</p>
                  </li>
                ))}
              </ol>
            </section>

            <section className="space-y-3">
              <h3 className="border-l-4 border-amber-500/70 pl-3 text-lg font-bold text-amber-800 sm:text-xl">
                Provision / Responsibility / Maintenance / Duration:
              </h3>
              <div className="overflow-x-auto rounded-2xl border border-slate-200">
                <table className="w-full min-w-180 border-collapse text-left">
                  <thead>
                    <tr className="bg-linear-to-r from-amber-600 to-orange-600 text-white">
                      {equipmentHeaders.map((header) => (
                        <th
                          key={header}
                          className="px-3 py-3.5 text-xs font-bold uppercase tracking-wide text-white sm:px-4 sm:text-sm"
                        >
                          {header}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {equipmentRows.map((row) => (
                      <tr key={row[0]} className="">
                        {row.map((cell, cellIndex) => (
                          <td
                            key={`${row[0]}-${cellIndex}`}
                            className={`px-3 py-3.5 text-[13px] leading-relaxed sm:px-4 sm:text-[15px] ${
                              cellIndex === 0
                                ? 'font-medium text-amber-800/95'
                                : 'text-slate-800'
                            }`}
                          >
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            <ol className="space-y-3">
              {afterLoadingPoints.map((item) => (
                <li
                  key={item.num}
                  className="flex gap-3 rounded-2xl border border-slate-200 bg-white p-4 transition-colors hover:border-slate-300 hover:bg-slate-50 sm:p-5"
                >
                  <span className="mt-0.5 inline-flex h-7 min-w-7 shrink-0 items-center justify-center rounded-full bg-sky-600 px-2 text-xs font-bold text-white">
                    {item.num}
                  </span>
                  <p className="pt-0.5 text-[15px] leading-[1.75] text-slate-800 sm:text-base">{item.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </article>
      </div>
    </div>
  )
}

export default BrakeVanPage
