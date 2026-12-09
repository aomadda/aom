'use client'

import { ListMark } from '@/components/topics/operating-material/ListMark'
import React from 'react'
import Link from 'next/link'
import { ArrowLeftRight } from 'lucide-react'

const points = [
  'Means the movement of a vehicle or vehicles with or without an engine or of any engine or any other self-propelled vehicle, for the purpose of attaching, detaching or transfer or for any other purpose. (G.R. 1.02(49))',
]

type Bullet = { mark: string; text: string }

type NumberedItem = {
  text: string
  sub?: Bullet[]
}

const shuntingKinds: NumberedItem[] = [
  {
    text: 'Shunting means the movement of a vehicle or vehicles with or without an engine or of an engine or any other self-propelled vehicle for the purpose of attaching, detaching or transfer or for any other purpose. The following are the kinds of shunting:',
  },
  {
    text: 'Flat Shunting: When vehicles are shunted by continuous forward and backward movements, the locomotive remaining attached to the vehicles, it is known as flat shunting.',
  },
  {
    text: 'Loose shunting: means pushing of vehicles by an engine and allowing them to run forward with the engine un-attached.',
  },
  {
    text: "Loose shunting of or against empty or loaded oil tank wagons, trucks loaded with heavy machinery/rails/timber, cranes, loaded explosive vans, livestock wagons, wagons labelled 'not to be loose shunted', coaching vehicles etc., is prohibited.",
  },
  {
    text: 'Fly shunting: It is a shunt movement in which two or more vehicles are given a push by an engine and are separated at the points by the smart reversal of points within the vehicles in order to send them on to different lines. Fly shunting is allowed only in hump yards.',
  },
  {
    text: 'Hump shunting: It is a kind of fly shunting in large yards where the shunting neck has camel hump to create an artificial gravity when wagons are pushed to its apex by the shunting engine and then detached; they roll down to specific classification lines by the force of gravity because of the steeply falling gradient towards the classification lines.',
  },
  {
    text: 'Hand shunting: Movement of vehicles from one place to another by employing manual labour is called hand shunting.',
  },
]



















function NumberedList({ items }: { items: NumberedItem[] }) {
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
            <p className="pt-0.5 text-[15px] leading-[1.75] text-slate-800 sm:text-base">{item.text}</p>
          </div>
          {item.sub && item.sub.length > 0 ? (
            <ul className="mt-3 space-y-2 border-l-2 border-sky-200 pl-4 sm:ml-12">
              {item.sub.map((sub, subIndex) => (
                <li key={`${subIndex}-${sub.text}`} className="flex gap-2.5">
                  <ListMark>{sub.mark}</ListMark>
                  <p className="text-[15px] leading-[1.75] text-slate-800 sm:text-base">{sub.text}</p>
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
  delay,
  children,
}: {
  title: string
  delay: number
  children: React.ReactNode
}) {
  return (
    <article
      className="space-y-5"
      style={{ animation: `fade-up 0.55s ease-out ${delay}s both` }}
    >
      <header className="mt-4 rounded-2xl bg-linear-to-r from-sky-600 via-indigo-600 to-violet-600 px-6 py-7 shadow-md sm:px-8">
        <h2 className="text-center text-xl font-bold tracking-tight text-white sm:text-2xl md:text-3xl leading-snug">
          {title}
        </h2>
      </header>
      <div className="space-y-5 px-5 py-7 sm:px-8 sm:py-9">{children}</div>
    </article>
  )
}

const ShuntingPage = () => {
  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10 text-slate-800 sm:px-6">

      <div className="relative mx-auto max-w-4xl space-y-8 px-4 py-10 sm:px-6 lg:py-16">
        <Link href="/topics/operating-material" className="text-sm font-semibold text-sky-700 hover:text-sky-800">Operating material</Link>
        <article className="space-y-5">
          <header className="mt-4 rounded-2xl bg-linear-to-r from-sky-600 via-indigo-600 to-violet-600 px-6 py-7 shadow-md sm:px-8">

            <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-linear-to-br from-amber-400/25 to-orange-600/30 ring-1 ring-amber-400/40 shadow-lg shadow-amber-950/40 animate-[soft-pulse_3.5s_ease-in-out_infinite]">
              <ArrowLeftRight className="h-7 w-7 text-white" strokeWidth={1.75} />
            </div>

            <h1 className="text-center text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-[2.5rem]">
              Shunting
            </h1>
          </header>

          <div className="space-y-4 px-5 py-8 sm:px-10 sm:py-10">
            {points.map((text, index) => (
              <div
                key={index}
                className="group flex gap-3.5 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition-all duration-300 hover:border-slate-300 hover:bg-slate-50 hover:shadow-md hover:shadow-amber-950/20 sm:gap-5 sm:p-5"
                style={{ animation: `fade-up 0.55s ease-out ${0.08 * (index + 1)}s both` }}
              >
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-linear-to-br from-amber-400/25 via-amber-500/20 to-orange-600/25 text-amber-800 shadow-inner shadow-black/20 ring-1 ring-amber-400/35 transition-transform duration-300 group-hover:scale-105 sm:h-10 sm:w-10">
                  <ArrowLeftRight className="h-5 w-5" strokeWidth={2} />
                </span>
                <p className="min-w-0 flex-1 pt-1 text-[15px] leading-[1.75] text-slate-800 sm:text-base">
                  {text}
                </p>
              </div>
            ))}
          </div>
        </article>

        <SectionCard title="SHUNTING" delay={0.1}>
          <NumberedList items={shuntingKinds} />
        </SectionCard>
      </div>
    </div>
  )
}

export default ShuntingPage
