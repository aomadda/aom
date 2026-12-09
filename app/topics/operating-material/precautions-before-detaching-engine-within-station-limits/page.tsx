'use client'

import { ListMark } from '@/components/topics/operating-material/ListMark'
import React from 'react'
import { OperatingTopicPage } from '@/components/topics/operating-material/OperatingTopicPage'
import { Unlink } from 'lucide-react'

type Bullet = {
    mark: string
    text: string
    children?: Bullet[]
  }
  
type NumberedItem = {
    text: string
    sub?: Bullet[]
  }

const detachingEngineItems: NumberedItem[] = [
    {
      text: 'The SM/Guard is responsible to ensure that the hand brakes of the vehicles are applied before the engine or brake-van is detached from the train.',
    },
    {
      text: 'At station, if the gradient is not steeper than 1 in 600, the hand brake of the brake-van or in the absence of the brake–van, hand brakes of 6 vehicles shall be applied.',
    },
    {
      text: 'If the gradient is steeper than 1 in 600 but not steeper than 1 in 260, hand brakes of brake–van and 6 vehicles or 12 vehicles shall be applied.',
    },
    {
      text: 'If the gradient is steeper than 1 in 260, the hand brakes of the brake-van and 12 vehicles or 18 vehicles shall be applied.',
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

const PrecautionsBeforeDetachingEngineWithinStationLimitsPage = () => {
  return (
    <OperatingTopicPage title="Precautions Before Detaching Engine Within Station Limits (S.R. 4.57.1)" icon={Unlink}>
        <article
          className="space-y-5"
          style={{ animation: 'fade-up 0.55s ease-out 0.2s both' }}
        >
          <header className="mt-4 rounded-2xl bg-linear-to-r from-sky-600 via-indigo-600 to-violet-600 px-6 py-7 shadow-md sm:px-8">
            <h2 className="text-center text-xl font-bold tracking-tight text-white sm:text-2xl md:text-3xl leading-snug">
              Precautions Before Detaching Engine Within Station Limits (S.R. 4.57.1)
            </h2>
          </header>
          <div className="px-5 py-7 sm:px-8 sm:py-9">
            <NumberedList items={detachingEngineItems} />
          </div>
        </article>
    </OperatingTopicPage>
  )
}

export default PrecautionsBeforeDetachingEngineWithinStationLimitsPage