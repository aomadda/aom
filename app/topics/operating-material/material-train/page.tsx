'use client'

import { ListMark } from '@/components/topics/operating-material/ListMark'
import React from 'react'
import Link from 'next/link'
import { Container } from 'lucide-react'

type Rule =
  | { type: 'text'; text: string }
  | {
      type: 'nested'
      intro: string
      items: Array<{ label: string; text: string }>
    }

const rules: Rule[] = [
  {
    type: 'text',
    text: 'When material train is required to run for engineering purposes, DRM shall make arrangements in good time, advising the particulars of the work to all concerned.',
  },
  {
    type: 'text',
    text: 'In case of emergency arising for breaches, floods, SM or other senior official can order material train on the application of the engineering branch. The running and stabling of material train shall be arranged by SCOR.',
  },
  {
    type: 'text',
    text: 'A material train shall work only between sunrise and sunset.',
  },
  {
    type: 'text',
    text: 'During emergency, a material train will be permitted to work between sunset and sunrise after getting permission from DRM.',
  },
  {
    type: 'nested',
    intro: 'DRM shall give permission subject to following conditions:',
    items: [
      { label: 'a', text: 'Work spot shall be sufficiently lighted.' },
      { label: 'b', text: 'Second class accommodation to labour.' },
      { label: 'c', text: 'Guard shall ensure no labour is traveling on material train.' },
    ],
  },
  {
    type: 'text',
    text: 'At least one brake van shall be attached in rear of the train.',
  },
  {
    type: 'nested',
    intro: 'The authority to proceed for the material train during the block is:',
    items: [
      {
        label: '',
        text: 'To work and return to the same station – T/462 and MEMO (duly mentioning K.M & timings)',
      },
      {
        label: '',
        text: 'To work and clear to the next station – T/A.462 and MEMO (duly mentioning K.M & timings)',
      },
    ],
  },
  {
    type: 'text',
    text: 'The speed of the material trains shall not exceed the speed laid down for goods trains on section.',
  },
  {
    type: 'text',
    text: 'The Guard, the Loco Pilot of the material trains shall protect the trains as per GR 6.03 when working between stations.',
  },
  {
    type: 'text',
    text: 'A material train shall not be divided except in emergency.',
  },
  {
    type: 'text',
    text: 'In such cases, only on the authority and personal supervision of PWI who shall be responsible to take precautions before dividing.',
  },
  {
    type: 'text',
    text: 'Guard shall secure the formation before dividing.',
  },
  {
    type: 'text',
    text: 'Dividing of the material train is not permitted on a gradient of 1 in 100 or steeper.',
  },
  {
    type: 'text',
    text: 'No material which has been unloaded shall be left above rail level infringe the standard dimensions.',
  },
  {
    type: 'text',
    text: 'If the engine is pushing when guard is traveling in leading vehicle (brake van), the speed shall not exceed 25 kmph on straight line and 8 kmph on turnout and when Guard is not traveling in the leading vehicle the speed shall not exceed 8 kmph.',
  },
  {
    type: 'text',
    text: 'A material train shall enter or work in the loco yard with the permission of the CCC.',
  },
  {
    type: 'text',
    text: 'The validity of BPC having CASNUB bogies with air braked stock for 30 days without revalidation and for UIC bogies with air brake stock for 30 days with fortnightly revalidation by TXR.',
  },
  {
    type: 'text',
    text: 'Brake power shall be not less than 90% at the time of intensive examination.',
  },
  {
    type: 'text',
    text: 'Whereas enroute not specified.',
  },
  {
    type: 'text',
    text: 'Stabling of material train jointly responsible by SM & Guard.',
  },
]

const MaterialTrainPage = () => {
  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10 text-slate-800 sm:px-6">

      <div className="relative mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:py-16">
        <Link href="/topics/operating-material" className="text-sm font-semibold text-sky-700 hover:text-sky-800">Operating material</Link>
        <article className="space-y-5">
          <header className="mt-4 rounded-2xl bg-linear-to-r from-sky-600 via-indigo-600 to-violet-600 px-6 py-7 shadow-md sm:px-8">

            <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-linear-to-br from-amber-400/25 to-orange-600/30 ring-1 ring-amber-400/40 shadow-lg shadow-amber-950/40 animate-[soft-pulse_3.5s_ease-in-out_infinite]">
              <Container className="h-7 w-7 text-white" strokeWidth={1.75} />
            </div>

            <h1 className="text-center text-xl font-bold tracking-tight text-white sm:text-2xl md:text-3xl leading-snug">
              Working of Material Train (S.R. 4.62)
            </h1>
          </header>

          <ol className="space-y-3 px-5 py-8 sm:px-10 sm:py-10">
            {rules.map((rule, index) => (
              <li
                key={index}
                className="flex gap-3 rounded-2xl border border-slate-200 bg-white p-4 transition-colors hover:border-slate-300 hover:bg-slate-50 sm:p-5"
                style={{ animation: `fade-up 0.55s ease-out ${0.03 * (index + 1)}s both` }}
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
                          key={`${item.label}-${item.text}`}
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

export default MaterialTrainPage
