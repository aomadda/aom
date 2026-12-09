'use client'

import { ListMark } from '@/components/topics/operating-material/ListMark'
import React from 'react'
import Link from 'next/link'
import { SquareParking } from 'lucide-react'

type Bullet = {
  mark: string
  text: string
  children?: Bullet[]
}

type NumberedItem = {
  text: string
  sub?: Bullet[]
}

const runningLineItems: NumberedItem[] = [
  {
    text: 'Vehicles detached from a train shall not be allowed on a running line for a longer period than absolutely necessary.',
  },
  {
    text: 'They shall be coupled together and all the necessary hand brakes of vehicles and brake van to be applied.',
  },
  { text: 'Vehicles not provided with hand brakes shall be secured by chains.' },
  {
    text: 'At night, the side and tail lamp of coaching vehicles at both ends shall be switched on. If not, fix hand signal lamp showing red at both ends. In case of goods vehicle berthed on main line, tail lamps, if available, duly lit, shall be fixed at both ends during nighttime.',
  },
  { text: 'Red ink entry shall be made in TSR.' },
  {
    text: 'The SM shall advise and exchange private numbers with cabin SMs when running line is occupied and cleared.',
  },
  {
    text: 'The occupation of running lines shall be recorded in the station dairy IN RED INK at the time of handing over and taking over charge.',
  },
  {
    text: 'Whenever possible, track machines should be stabled on non-running lines or on lines which are isolated from other running lines. When the track machine is stabled on a running line due to unavoidable circumstances, the mechanical hand brake shall be applied and the machine shall be securely chained to the rails.',
  },
]





function BulletTree({ items, depth = 0 }: { items: Bullet[]; depth?: number }) {
  return (
    <ul
      className={`mt-3 space-y-2 border-l-2 border-sky-200 pl-4 ${depth === 0 ? 'sm:ml-12' : 'ml-4 sm:ml-6'}`}
    >
      {items.map((item, index) => (
        <li key={`${index}-${item.text}`}>
          <div className="flex gap-2.5">
            <ListMark>{item.mark}</ListMark>
            <p className="text-[15px] leading-[1.75] text-slate-800 sm:text-base">{item.text}</p>
          </div>
          {item.children && item.children.length > 0 ? (
            <BulletTree items={item.children} depth={depth + 1} />
          ) : null}
        </li>
      ))}
    </ul>
  )
}

function NumberedList({ items }: { items: NumberedItem[] }) {
  return (
    <ol className="space-y-3">
      {items.map((item, index) => (
        <li
          key={`${index}-${item.text.slice(0, 48)}`}
          className="rounded-2xl border border-slate-200 bg-white p-4 transition-colors hover:border-slate-300 hover:bg-slate-50 sm:p-5"
        >
          <div className="flex gap-3">
            <span className="mt-0.5 inline-flex h-7 min-w-7 shrink-0 items-center justify-center rounded-full bg-sky-600 px-2 text-xs font-bold text-white">
              {index + 1}
            </span>
            <p className="pt-0.5 text-[15px] leading-[1.75] text-slate-800 sm:text-base">{item.text}</p>
          </div>
          {item.sub && item.sub.length > 0 ? <BulletTree items={item.sub} /> : null}
        </li>
      ))}
    </ol>
  )
}

const StablingPage = () => {
  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10 text-slate-800 sm:px-6">

      <div className="relative mx-auto max-w-4xl space-y-8 px-4 py-10 sm:px-6 lg:py-16">
        <Link href="/topics/operating-material" className="text-sm font-semibold text-sky-700 hover:text-sky-800">Operating material</Link>
        <article className="space-y-5">
          <header className="mt-4 rounded-2xl bg-linear-to-r from-sky-600 via-indigo-600 to-violet-600 px-6 py-7 shadow-md sm:px-8">

            <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-linear-to-br from-amber-400/25 to-orange-600/30 ring-1 ring-amber-400/40 shadow-lg shadow-amber-950/40 animate-[soft-pulse_3.5s_ease-in-out_infinite]">
              <SquareParking className="h-7 w-7 text-white" strokeWidth={1.75} />
            </div>

            <h1 className="text-center text-xl font-bold tracking-tight text-white sm:text-2xl md:text-3xl leading-snug">
              Stabling on Running Lines (G.R./S.R. 5.19)
            </h1>
          </header>

          <div className="px-5 py-8 sm:px-10 sm:py-10">
            <NumberedList items={runningLineItems} />
          </div>
        </article>
      </div>
    </div>
  )
}

export default StablingPage
