'use client'

import { ListMark } from '@/components/topics/operating-material/ListMark'
import React from 'react'
import Link from 'next/link'
import { FileBadge } from 'lucide-react'

type Bullet = { mark: string; text: string }

function BulletList({ items, delay = 0 }: { items: Bullet[]; delay?: number }) {
  return (
    <ul className="space-y-3">
      {items.map((item, index) => (
        <li
          key={`${item.mark}-${item.text}`}
          className="flex gap-3 rounded-2xl border border-slate-200 bg-white p-4 transition-colors hover:border-slate-300 hover:bg-slate-50 sm:p-5"
          style={{ animation: `fade-up 0.55s ease-out ${delay + 0.03 * (index + 1)}s both` }}
        >
          <ListMark>{item.mark}</ListMark>
          <p className="text-[15px] leading-[1.75] text-slate-800 sm:text-base">{item.text}</p>
        </li>
      ))}
    </ul>
  )
}

function SectionCard({
  title,
  items,
  delay = 0,
}: {
  title: string
  items: Bullet[]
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
      <div className="px-5 py-7 sm:px-8 sm:py-9">
        <BulletList items={items} delay={delay + 0.05} />
      </div>
    </article>
  )
}

const introItems: Bullet[] = [
  { mark: '', text: 'It is a certificate to be prepared in duplicate by TXR after examining the formation.' },
  { mark: '', text: 'It will be signed by TXR, Guard, and Loco Pilot for goods train.' },
  { mark: '', text: 'It should be possessed by the Loco Pilot and Guard till the train completes its journey.' },
  { mark: '', text: 'There are only 3 types of examinations in SCR:' },
  { mark: '', text: 'CC rake examination' },
  { mark: '', text: 'Premium end-to-end examination' },
  { mark: '', text: 'End-to-end examination' },
]

const ccRakeItems: Bullet[] = [
  { mark: '', text: 'Formed from air brake stock only including containers.' },
  { mark: '', text: 'Examination points: RDM, BPA, SNF, BZA, COA & GY.' },
  { mark: '', text: '100% brake power during PME.' },
  { mark: '', text: 'Enroute 90%.' },
  { mark: '', text: 'BPC colour shall be yellow.' },
  {
    mark: '',
    text: 'Examples: Bhadradri, Godavari, Black Rocket, Red Star, Green Arrow, Red Arrow, Blue Star, Blue Arrow, Galaxy, etc.',
  },
  { mark: '', text: 'The rake will move over any station to any station in the zones mentioned on BPC.' },
  {
    mark: '',
    text: 'LP must record the KM run and sign with name, base and date. When LP not recorded, balance KM can be retrieved from FOIS, otherwise BPC is valid for 20 days only.',
  },
  {
    mark: '',
    text: 'Attaching/detaching is permitted up to 4 wagons enroute; in case of BLL/BLC wagons, up to 5 wagons are permitted.',
  },
]

const premiumItems: Bullet[] = [
  { mark: '', text: 'Formed from air brake open and covered stock only.' },
  { mark: '', text: 'Examination points: RDM, BPA, SNF, DKJ, KZJ, BZA, COA, BTTR, RJY, GY, PAU, NZB & NLPD.' },
  { mark: '', text: 'BPC is valid for 12 days.' },
  { mark: '', text: 'Grace period 5 days.' },
  { mark: '', text: 'Brake power – 95%.' },
  { mark: '', text: 'Enroute not specified.' },
  { mark: '', text: 'BPC colour shall be green.' },
  { mark: '', text: 'To avoid examination in loaded condition, grace period is permitted.' },
  {
    mark: '',
    text: 'After a lapse of 17 days, even a loaded premium rake shall be offered for examination at the first TXR point in the direction of movement.',
  },
  { mark: '', text: 'Loading after 12th day should not be permitted.' },
]

const endToEndItems: Bullet[] = [
  { mark: '', text: 'This is for all stocks.' },
  { mark: '', text: 'Validity –from TXR examination point up to loading point to further up to unloading point.' },
  { mark: '', text: 'At loading point, the operating/commercial staff shall ensure that the destination is mentioned on BPC.' },
  { mark: '', text: 'LP shall not move the loaded rake from the loading point unless the destination is clearly mentioned on BPC.' },
  { mark: '', text: 'Brake power – 90%.' },
  { mark: '', text: 'Enroute – 75%.' },
  { mark: '', text: 'BPC colour shall be green.' },
  { mark: '', text: 'Empty checked rake by TXR must reach the loading point within 4 days including the day of issue.' },
]

const intensiveItems: Bullet[] = [
  { mark: '', text: 'Must have a nominated base depot.' },
  { mark: '', text: 'Trains must touch the base depot at least once in a month.' },
  { mark: '', text: 'Brake power – 90%.' },
  { mark: '', text: 'Enroute not specified.' },
  {
    mark: '',
    text: 'BPC is valid for 30 days, without endorsement of TXR (CASNUB RAKES) with endorsement of TXR once in fortnight (UIC RAKES).',
  },
  { mark: '', text: 'After every loading/unloading by GLP check.' },
]

const reVehicleItems: Bullet[] = [
  { mark: '', text: 'BPC will be issued with validity of maximum 30 days as per existing practice.' },
  {
    mark: '',
    text: 'Revalidation of BPC of these trains at work site can be done by flying gangs maximum by 30 days, when trains are moving within the Zone/Division on a project.',
  },
  {
    mark: '',
    text: 'It should be ensured that these trains are brought out to the nominated examination depot for proper examination every 60 days.',
  },
]

const invalidCcItems: Bullet[] = [
  { mark: '', text: 'Rake integrity disturbed by more than 4 wagons.' },
  { mark: '', text: 'For BLC/BLL wagons disturbed by 5 (1 unit).' },
  { mark: '', text: 'Stabled for more than 24 hrs at Train Examination Yard.' },
  { mark: '', text: 'Moved to any zone not mentioned in BPC.' },
  { mark: '', text: 'Overdue rakes not moved in the direction of PME depot.' },
  { mark: '', text: 'Running more than 35 days/7500 km.' },
]

const invalidPremiumItems: Bullet[] = [
  { mark: '', text: 'Rake integrity disturbed by more than 4 wagons.' },
  { mark: '', text: 'Stabled for more than 24 hrs at Train Examination Yard.' },
  { mark: '', text: 'Moves for loading after 12 days.' },
  { mark: '', text: 'Empty rake running after the 12th day.' },
]

const invalidEndToEndItems: Bullet[] = [
  { mark: '', text: 'Rake integrity disturbed by more than 4 wagons.' },
  { mark: '', text: 'Stabled for more than 24 hrs at Train Examination Yard.' },
  { mark: '', text: 'Destination station not mentioned.' },
  { mark: '', text: 'Unsigned corrections of destination name.' },
  {
    mark: '',
    text: 'Empty rake checked rake by TXR must reach the loading point within 4 days including the day of issue.',
  },
]

const stablingItems: Bullet[] = [
  { mark: '', text: 'If any rake is stabled enroute, train crew shall hand over BPC to SM for safe custody.' },
  { mark: '', text: 'It is the responsibility of SM to hand over BPC to outgoing train crew while clearing stable load.' },
]

const BrakePowerCertificatePage = () => {
  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10 text-slate-800 sm:px-6">

      <div className="relative mx-auto max-w-4xl space-y-8 px-4 py-10 sm:px-6 lg:py-16">
        <Link href="/topics/operating-material" className="text-sm font-semibold text-sky-700 hover:text-sky-800">Operating material</Link>
        <article className="space-y-5">
          <header className="mt-4 rounded-2xl bg-linear-to-r from-sky-600 via-indigo-600 to-violet-600 px-6 py-7 shadow-md sm:px-8">

            <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-linear-to-br from-amber-400/25 to-orange-600/30 ring-1 ring-amber-400/40 shadow-lg shadow-amber-950/40 animate-[soft-pulse_3.5s_ease-in-out_infinite]">
              <FileBadge className="h-7 w-7 text-white" strokeWidth={1.75} />
            </div>

            <h1 className="text-center text-xl font-bold tracking-tight text-white sm:text-2xl md:text-3xl leading-snug">
              Brake Power Certificate (Freight Trains)
            </h1>
          </header>

          <div className="px-5 py-8 sm:px-10 sm:py-10">
            <BulletList items={introItems} />
          </div>
        </article>

        <SectionCard title="CC Rake Examination (Periodical Monitoring Examination)" items={ccRakeItems} delay={0.1} />
        <SectionCard title="Premium Rake Examination" items={premiumItems} delay={0.15} />
        <SectionCard title="End-to-End Examination" items={endToEndItems} delay={0.2} />
        <SectionCard title="Intensive Examination for Material Train" items={intensiveItems} delay={0.25} />
        <SectionCard title="BPC of RE Vehicles" items={reVehicleItems} delay={0.3} />

        <article
          className="space-y-5"
          style={{ animation: 'fade-up 0.55s ease-out 0.35s both' }}
        >
          <header className="mt-4 rounded-2xl bg-linear-to-r from-sky-600 via-indigo-600 to-violet-600 px-6 py-7 shadow-md sm:px-8">
            <h2 className="text-center text-xl font-bold tracking-tight text-white sm:text-2xl leading-snug">
              When BPC Becomes Invalid
            </h2>
          </header>

          <div className="space-y-6 px-5 py-7 sm:px-8 sm:py-9">
            <section className="space-y-3">
              <h3 className="border-l-4 border-amber-500/70 pl-3 text-base font-bold text-amber-800 sm:text-lg">
                CC Rakes:
              </h3>
              <BulletList items={invalidCcItems} delay={0.38} />
            </section>

            <section className="space-y-3">
              <h3 className="border-l-4 border-amber-500/70 pl-3 text-base font-bold text-amber-800 sm:text-lg">
                Premium Rakes:
              </h3>
              <BulletList items={invalidPremiumItems} delay={0.42} />
            </section>

            <section className="space-y-3">
              <h3 className="border-l-4 border-amber-500/70 pl-3 text-base font-bold text-amber-800 sm:text-lg">
                End-to-End Rakes:
              </h3>
              <BulletList items={invalidEndToEndItems} delay={0.46} />
            </section>
          </div>
        </article>

        <SectionCard title="Handling of BPC During Stabling" items={stablingItems} delay={0.5} />
      </div>
    </div>
  )
}

export default BrakePowerCertificatePage
