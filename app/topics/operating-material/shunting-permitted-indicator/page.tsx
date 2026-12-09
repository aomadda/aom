'use client'

import React from 'react'
import { OperatingTopicPage } from '@/components/topics/operating-material/OperatingTopicPage'
import { Signpost } from 'lucide-react'

const BulletList = ({ items }: { items: string[] }) => (
    <ul className="space-y-3">
      {items.map((text) => (
        <li
          key={text}
          className="flex gap-3 rounded-2xl border border-slate-200 bg-white p-4 transition-colors hover:border-slate-300 hover:bg-slate-50 sm:p-5"
        >
          <span className="mt-0.5 shrink-0 text-amber-300" aria-hidden>
            •
          </span>
          <p className="text-[15px] leading-[1.75] text-slate-800 sm:text-base">{text}</p>
        </li>
      ))}
    </ul>
  )

const ShuntingPermittedIndicatorPage = () => {
    const spiPoints = [
        'It is an appliance that works in conjunction with the stop signal and is provided to control shunting movements.',
        'It shall be placed on a post by itself only.',
        'It can permit shunt movements in both directions.',
        'It is provided in the non-interlocked area of the yard where the interlocked area is isolated.',
        'Normally, it can be operated by a ground lever or through panel.',
        'It shall not show any light when shunting is not permitted.',
        'When shunting is permitted, it shows a yellow cross light in both directions during day and night.',
        'When shunting permitted indicator becomes defective, authority to pass defective indicator is T.369(3b) plus proceed hand signals (PHS).',
        'Detailed instructions regarding the working of SPI are available in SWR.',
      ]
  return (
    <OperatingTopicPage title="Shunting Permitted Indicator (S.R. 3.14.3)" icon={Signpost}>
        <article
          className="space-y-5"
          style={{ animation: 'fade-up 0.55s ease-out 0.2s both' }}
        >
          <header className="mt-4 rounded-2xl bg-linear-to-r from-sky-600 via-indigo-600 to-violet-600 px-6 py-7 shadow-md sm:px-8">
            <h2 className="text-center text-xl font-bold tracking-tight text-white sm:text-2xl md:text-3xl leading-snug">
              Shunting Permitted Indicator (S.R. 3.14.3)
            </h2>
          </header>

          <div className="px-5 py-8 sm:px-10 sm:py-10">
            <BulletList items={spiPoints} />
          </div>
        </article>
    </OperatingTopicPage>
  )
}

export default ShuntingPermittedIndicatorPage