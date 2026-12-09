'use client'

import { ListMark } from '@/components/topics/operating-material/ListMark'
import React from 'react'
import Link from 'next/link'
import { Weight } from 'lucide-react'

type SubPoint = { label: string; text: string }

type Section = {
  label: string
  title: string
  body?: string
  roman?: SubPoint[]
  points?: string[]
}

const sections: Section[] = [
  {
    label: 'a',
    title: 'Ask for Relief/Assisting Engine (S.R. 6.05.4)',
    roman: [
      {
        label: 'I',
        text: 'When engine is disabled, ask for relief engine telephonically.',
      },
      {
        label: 'II',
        text: 'Once relief engine is asked, if the engine is rectified subsequently, he should not move unless he gets permission from SM.',
      },
    ],
  },
  {
    label: 'b',
    title: 'Push Back',
    body: 'The train shall be pushed back after obtaining permission from SM in rear with 25/8 Kmph/Walking Speed. Guard shall show continuously Proceed Hand Signal (PHS). (S.R. 4.12)',
  },
  {
    label: 'c',
    title: 'Divided Train Working (G.R./S.R. 6.09)',
    points: [
      'If it is not possible to get the relief engine or push back the train to the station in rear as per SR 4.12, the crew can decide to divide the train duly observing the following instructions:',
      'Loco Pilot shall bring the train to a stop on a level gradient/portion and give 0000 whistle.',
      'Secure the rear formation by applying hand brakes.',
      'Guard shall prepare T/609, clearly stating the number of vehicles and LV No.',
      'Guard shall hand over T/609 to Loco Pilot after collecting tangible authority if any and shall not keep tail board/Tail lamp on LV of first portion.',
      'During night/thick and foggy weather, ALP to protect in rear and guard in front after departure of first portion.',
      'During night time, Asst. Loco Pilot shall protect the train in rear and guard in front.',
      'Loco Pilot shall stop train at home signal (even if off) or outermost facing point and whistle —0—0 repeatedly.',
      'Then SM and LP shall contact each other on VHF set, the SM shall not clear block section and advise rear SM.',
      "Train can be received by taking ‗off‘ signals if at ‗on‘ and in addition exhibiting proceed hand signals.",
      'On arrival of first portion, SM and Loco Pilot shall verify the intactness with the help of T/609.',
      'The Station Master shall sign in the authority (T/609) in the prescribed column permitting the Loco Pilot with light engine to enter into the block section to clear the second portion of the train left in the block section.',
      'Loco Pilot shall keep sharp look out and proceed cautiously at a speed not exceeding 25 Kmph.',
      'During day time, LP to stop his loco on seeing stop hand signal of Guard. Attach the engine, release the brakes, and start the train.',
      'During night/thick and foggy weather, stop the engine on seeing the stop hand signal of Guard. Guard shall pick up the 3 detonators, pilot the engine by riding on engine leaving the intermediate detonator (600M) to be exploded which will alert the Loco Pilot that he is approaching the place of obstruction and LP shall stop the train when second portion is sighted. Guard will get down, pilot and couple the engine cautiously, release the brakes, call ALP and start the train.',
      'On arrival at station, Guard and SM shall check for complete arrival of the train.',
      'In case train is without Guard, LP shall prepare a written memo stating the number of vehicles in the first portion and last vehicle number of first portion. On arrival at the station, Light engine may be dispatched on T/A 602 with a restricted speed of 15/10 kmph.',
      'If the engine of passenger train is unable to haul the load it will not be divided, ask for assisting/relief engine.',
    ],
  },
]

const EngineUnableToHaulTheLoadPage = () => {
  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10 text-slate-800 sm:px-6">

      <div className="relative mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:py-16">
        <Link href="/topics/operating-material" className="text-sm font-semibold text-sky-700 hover:text-sky-800">Operating material</Link>
        <article className="space-y-5">
          <header className="mt-4 rounded-2xl bg-linear-to-r from-sky-600 via-indigo-600 to-violet-600 px-6 py-7 shadow-md sm:px-8">

            <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-linear-to-br from-amber-400/25 to-orange-600/30 ring-1 ring-amber-400/40 shadow-lg shadow-amber-950/40 animate-[soft-pulse_3.5s_ease-in-out_infinite]">
              <Weight className="h-7 w-7 text-white" strokeWidth={1.75} />
            </div>

            <h1 className="text-center text-xl font-bold tracking-tight text-white sm:text-2xl md:text-3xl leading-snug">
              Engine Unable to Haul the Load
            </h1>
          </header>

          <div className="space-y-5 px-5 py-8 sm:px-10 sm:py-10">
            <p className="rounded-2xl border border-slate-200 bg-white p-4 text-[15px] leading-[1.75] text-slate-800 sm:p-5 sm:text-base">
              Train shall be protected as per G.R. 6.03.-Clear the block section by one of the
              three alternatives: a Ask for relief engine b Push back c Divided train working
            </p>

            {sections.map((section, sIndex) => (
              <section
                key={section.label}
                className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5"
                style={{ animation: `fade-up 0.55s ease-out ${0.05 * (sIndex + 1)}s both` }}
              >
                <h2 className="flex gap-2.5 text-base font-semibold text-amber-800 sm:text-lg">
                  <span className="shrink-0 text-amber-300">{section.label}</span>
                  <span>{section.title}</span>
                </h2>

                {section.body ? (
                  <p className="mt-3 text-[15px] leading-[1.75] text-slate-800 sm:text-base">
                    {section.body}
                  </p>
                ) : null}

                {section.roman ? (
                  <ul className="mt-3 space-y-2 border-l-2 border-sky-200 pl-4">
                    {section.roman.map((item) => (
                      <li key={item.label} className="flex gap-2.5">
                        <ListMark>{item.label}</ListMark>
                        <p className="text-[15px] leading-[1.75] text-slate-800 sm:text-base">
                          {item.text}
                        </p>
                      </li>
                    ))}
                  </ul>
                ) : null}

                {section.points ? (
                  <ol className="mt-3 space-y-3">
                    {section.points.map((text, index) => (
                      <li
                        key={`${index}-${text.slice(0, 40)}`}
                        className="flex gap-3 rounded-xl border border-slate-200 bg-white p-3 sm:p-4"
                      >
                        <span className="mt-0.5 inline-flex h-7 min-w-7 shrink-0 items-center justify-center rounded-full bg-sky-600 px-2 text-xs font-bold text-white">
                          {index + 1}
                        </span>
                        <p className="pt-0.5 text-[15px] leading-[1.75] text-slate-800 sm:text-base">
                          {text}
                        </p>
                      </li>
                    ))}
                  </ol>
                ) : null}
              </section>
            ))}
          </div>
        </article>
      </div>
    </div>
  )
}

export default EngineUnableToHaulTheLoadPage
