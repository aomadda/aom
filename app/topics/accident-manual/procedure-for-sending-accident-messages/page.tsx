import type { ReactNode } from 'react'
import Link from 'next/link'

export const metadata = {
  title: 'Procedure for sending Accident Messages | AOM Adda',
}

const colors = [
  'bg-rose-600',
  'bg-sky-600',
  'bg-emerald-600',
  'bg-amber-600',
  'bg-violet-600',
  'bg-cyan-700',
  'bg-indigo-600',
  'bg-teal-600',
  'bg-orange-600',
  'bg-fuchsia-700',
]

type Item = { mark: string; text: string; points?: Item[] }

function Badge({ mark, color }: { mark: string; color: string }) {
  return (
    <span
      className={`mt-0.5 inline-flex h-7 min-w-7 shrink-0 items-center justify-center rounded-full px-2 text-xs font-bold whitespace-nowrap text-white ${color}`}
    >
      {mark}
    </span>
  )
}

function Items({ items, color }: { items: Item[]; color: string }) {
  return (
    <ol className="mt-3 space-y-3">
      {items.map((item) => (
        <li key={`${item.mark}-${item.text}`} className="flex items-start gap-2">
          <Badge mark={item.mark} color={color} />
          <div className="min-w-0">
            <p className="text-[15px] leading-7">{item.text}</p>
            {item.points ? <Items items={item.points} color={color} /> : null}
          </div>
        </li>
      ))}
    </ol>
  )
}

function Note({ children }: { children: string }) {
  return (
    <p className="mt-4 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-[15px] leading-7 text-amber-950">
      {children}
    </p>
  )
}

function Section({
  mark,
  title,
  color,
  children,
}: {
  mark: string
  title: string
  color: string
  children: ReactNode
}) {
  return (
    <section className="mt-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
      <div className="flex items-start gap-3">
        <Badge mark={mark} color={color} />
        <div className="min-w-0">
          <p className="text-[15px] font-semibold leading-7 text-slate-900">{title}</p>
          {children}
        </div>
      </div>
    </section>
  )
}

function OrLine() {
  return <p className="my-2 text-center text-sm font-semibold text-rose-700">or</p>
}

export default function ProcedureForSendingAccidentMessagesPage() {
  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10 text-slate-800 sm:px-6">
      <div className="mx-auto max-w-4xl">
        <Link href="/topics/accident-manual" className="text-sm font-semibold text-sky-700 hover:text-sky-800">
          Accident Manual
        </Link>

        <header className="mt-4 rounded-2xl bg-linear-to-r from-fuchsia-600 via-rose-600 to-orange-500 px-6 py-7 shadow-md sm:px-8">
          <h1 className="text-2xl font-bold leading-snug text-white sm:text-3xl">
            Procedure for sending Accident Messages
          </h1>
        </header>

        <Section mark="408.1" title="To the State / Central Government:" color={colors[0]}>
          <p className="mt-2 text-[15px] leading-7">
            The accident message as required by section 113 of the Railways Act-1989, shall be sent without delay by
            the Divisional Railway Administration to the state Government.
          </p>
          <Items
            color={colors[0]}
            items={[
              {
                mark: 'a',
                text: 'By Telephone / Fax in the case of -',
                points: [
                  { mark: 'i', text: 'Accidents resulted in loss of human life;' },
                  {
                    mark: 'ii',
                    text: 'Accidents by reason of which the permanent way is likely to be blocked for more than twenty four hours; and',
                  },
                  { mark: 'iii', text: 'Train wrecking or attempted train-wrecking;' },
                ],
              },
              { mark: 'b', text: 'By letter in all other cases.' },
            ]}
          />
        </Section>

        <Section mark="408.1.1" title="To Commissioner for Workmen's Compensation:" color={colors[1]}>
          <p className="mt-2 text-[15px] leading-7">
            Accident Report to the Commissioner for Workmen&apos;s Compensation under section 10-A of the Workmen&apos;s
            Compensation Act;
          </p>
          <Items
            color={colors[1]}
            items={[
              {
                mark: 'a',
                text: "In case of accidents which result in the death of or serious injuries to railway servants, or contractors' servants doing work for the railway, employed otherwise than in a clerical capacity within railway premises, the DRM shall, within 7 days of the death or serious injuries, send a report to the Commissioner for Workmen's Compensation, in Form Acc.5 (given in Appendix-VI)",
              },
              {
                mark: 'b',
                text: "This report shall always be sent irrespective of whether the deceased or injured workman was on duty or not at the time. If the deceased or injured workman was not on duty at the time, the Commissioner's attention shall be drawn to it specifically.",
              },
              {
                mark: 'c',
                text: 'Copy of such reports shall be sent to the Heads of the Departments concerned and Chief Safety Officer.',
              },
            ]}
          />
          <Note>
            Note:Failure to send the report within the stipulated time is punishable under Section 18-A of the Workmen&apos;s
            Compensation Act with a fine.
          </Note>
        </Section>

        <Section mark="408.1.2" title="To Chief Inspector of Explosives:" color={colors[2]}>
          <p className="mt-2 text-[15px] leading-7">
            Accident Report to the Chief Inspector of Explosives, New Delhi under Section 8 of the Indian Explosives
            Act, 1884, and Section 27 of the Petroleum Act, 1934.
          </p>
          <Items
            color={colors[2]}
            items={[
              {
                mark: 'a',
                text: 'All accidents involving explosion or by fire, in connection with the storage, handling or transport of explosives, occurring in trains or vehicles or elsewhere within railway limits and all accidents by explosion or by fire attended with loss of human life or serious injury to person or serious damage to property resulting from the ignition of petroleum or petroleum vapour, which occurs in trains or vehicles or elsewhere within the railway limits, shall be promptly reported to the Chief Inspector of Explosives, New Delhi. The report shall be in the form of a special report and submitted in duplicate by DRM with a copy to the Heads of the Departments concerned and Chief Safety Officer within 24 hours.',
              },
            ]}
          />
          <Note>
            Note: The number of copies of special report, referred to in this rule, is in addition to the two copies
            required to be sent to Chief Safety Officer.
          </Note>
          <Items
            color={colors[2]}
            items={[
              {
                mark: 'b',
                text: 'Further, pending the visit of the Chief Inspector of Explosives or his representatives or until the instruction is received from the Chief Inspector of Explosives that he does not wish any further investigation or enquiry to be made, all wreckage and debris shall be left untouched except in so far as its removal may be necessary for the rescue of the persons injured and recovery of the bodies of any persons killed by the accident.',
              },
            ]}
          />
        </Section>

        <Section mark="408.1.3" title="To Military Authorities:" color={colors[3]}>
          <Items
            color={colors[3]}
            items={[
              {
                mark: 'a',
                text: 'In all cases of accidents where the Military personnel are killed / injured, the DRM shall advise, by telephonic / fax message to -',
                points: [
                  {
                    mark: '•',
                    text: "Embarkation Headquarters, Nearest R.T.O. concerned, Army Headquarters, Quarter Master General's Branch, Q. Mov. S(1), New Delhi, and Milrail, New Delhi. -110011.",
                  },
                  {
                    mark: '•',
                    text: 'Secunderabad, Hyderabad and Nanded Divisions come under Embarkation headquarters, Mumbai.',
                  },
                  {
                    mark: '•',
                    text: 'Vijayawada, Guntakal and Guntur Divisions come under Embarkation headquarters, Chennai.',
                  },
                ],
              },
            ]}
          />
          <p className="mt-4 text-[15px] leading-7">
            The telephonic / fax message shall contain the location of accident, the extent of the damage, the effect
            of the damage on movement, details of military traffic held up or delayed, time by which railway expects to
            restore traffic and whether alternative routes are available or if any arrangements have been made for
            transshipment.
          </p>
          <p className="mt-4 text-[15px] leading-7">
            Any of the above details which cannot be advised at the time of incident shall have to be advised as soon
            as possible, in addition to the usual accident message.
          </p>
          <Items
            color={colors[3]}
            items={[
              {
                mark: 'b',
                text: 'In case the railway employees working on line sustain injuries as a result of articles thrown from Military Special trains, the Station Master or other Railway Officials present at the scene of occurrence, shall at once, report the matter to the Divisional control indicating, if possible, the vehicle from which the article was thrown.',
              },
            ]}
          />
          <p className="mt-4 text-[15px] leading-7">
            The DRM shall at once report the matter by telephonic message to Officer Commanding of the train, when it
            is possible to communicate with him en- route,
          </p>
          <OrLine />
          <p className="text-[15px] leading-7">The Officer Commanding the station of destination.</p>
          <OrLine />
          <p className="text-[15px] leading-7">
            The Headquarters base Sub-area / Embarkation Commandant of the port in respect of trains conveying details
            for embarkation, to enable him to take necessary disciplinary action against those responsible.
          </p>
          <p className="mt-4 text-[15px] leading-7">All such telephonic messages shall be repeated to:-</p>
          <Items
            color={colors[4]}
            items={[
              { mark: '•', text: 'Milrail, New Delhi 110011;' },
              {
                mark: '•',
                text: "Army Headquarters, Quarter – Master General's Branch, Q.Mov. S(1), New Delhi 110011; and",
              },
              {
                mark: '•',
                text: 'The Heads of the Departments concerned with a copy to the Chief Safety Officer.',
              },
            ]}
          />
        </Section>

        <Section mark="408.1.4" title="To Postal Authorities:" color={colors[5]}>
          <p className="mt-2 text-[15px] leading-7">When an accident causes or is likely to cause –</p>
          <Items
            color={colors[5]}
            items={[
              { mark: 'a', text: 'delay of more than 6 hours to any train carrying mails or mail bags, or' },
              { mark: 'b', text: 'any detention to any train carrying foreign mails or mail bags, or' },
              { mark: 'c', text: 'diversion or transshipment or loss of or damage to mails or mail bags, or' },
              { mark: 'd', text: 'loss of life or injury to the mail service staff,' },
            ]}
          />
          <Note>
            NP: Copy of the accident message / fax message shall be sent to the superintendent, Railway Mail Service of
            the division concerned.
          </Note>
          <p className="mt-4 text-[15px] leading-7">
            When a train carrying mails is involved in an accident, irrespective of the fact whether the mail van is
            involved or not, information should be furnished immediately to the concerned Post Master General and the
            Superintendent, R.M.S. in advance of any accident message / fax message. The Central Control of the
            Headquarters office will inform the Regional Director, RMS telephonically. The information to the Post
            Master General and the Superintendent, R.M.S. concerned shall be conveyed by the DRM on the telephone.
          </p>
        </Section>

        <Section mark="408.1.5" title="To State Government Officials:" color={colors[6]}>
          <Items
            color={colors[6]}
            items={[
              {
                mark: 'a',
                text: 'The following State Government officials shall be advised at once telephonically in case of train accidents involving casualties (death / injuries), heavy damages to railway and public properties or trains marooned or in other circumstances, where the immediate need to extend relief measures to the victims is necessary.',
              },
            ]}
          />
          <div className="mt-4 flex items-start gap-3">
            <Badge mark="408.1.5.1" color={colors[7]} />
            <div className="min-w-0">
              <p className="text-[15px] font-semibold leading-7 text-slate-900">By Station Master to:</p>
              <Items
                color={colors[7]}
                items={[
                  { mark: 'a', text: 'District Collector' },
                  { mark: 'b', text: 'District Superintendent of Police' },
                  { mark: 'c', text: 'Mandal Revenue Officer' },
                  { mark: 'd', text: 'Superintendent of Railway Police' },
                  { mark: 'e', text: 'Officer in-charge of nearest Police Station' },
                  { mark: 'f', text: 'Hospitals, Doctors including Private Doctors' },
                ]}
              />
            </div>
          </div>
          <div className="mt-4 flex items-start gap-3">
            <Badge mark="408.1.5.2" color={colors[8]} />
            <div className="min-w-0">
              <p className="text-[15px] font-semibold leading-7 text-slate-900">By Dy.CHC (Punctuality) to:</p>
              <Items
                color={colors[8]}
                items={[
                  { mark: 'a', text: 'District Collector' },
                  { mark: 'b', text: 'District Superintendent of Police or Dy. Superintendent' },
                  { mark: 'c', text: 'Superintendent of Railway Police' },
                ]}
              />
              <p className="mt-4 text-[15px] leading-7">
                The Dy.CHC (Punctuality) shall ensure that the above mentioned officials are intimated without any loss
                of time. He shall also co-ordinate with the SM of such station, where telephone communication is not
                available/not working, to inform various non-railway officials.
              </p>
            </div>
          </div>
        </Section>

        <Section mark="408.1.6" title="By Divisional Officers:" color={colors[9]}>
          <p className="mt-2 text-[15px] leading-7">
            (DRM/ADRM/Emergency Officer/any Officer nominated by DRM for this purpose)
          </p>
          <Items
            color={colors[9]}
            items={[
              { mark: 'a', text: 'Chief Secretary' },
              { mark: 'b', text: 'Principal Secretary (Revenue)' },
              { mark: 'c', text: 'Commissioner (Relief)' },
              { mark: 'd', text: 'Director General of Police' },
              {
                mark: 'e',
                text: 'Chief Engineer (Irrigation), in case of breaches of tanks and other related matters involved',
              },
            ]}
          />
        </Section>

        <Section mark="408.1.7" title="Advice to Other Railways by Zonal Headquarters:" color={colors[0]}>
          <Items
            color={colors[0]}
            items={[
              {
                mark: 'a',
                text: 'A telephonic / fax message shall be sent by the Chief Operations Manager to all railways, if traffic is likely to be stopped for over a week owing to an accident.',
              },
              {
                mark: 'b',
                text: 'If stock belonging to another railway is likely to be detained in consequence of an accident, telephonic / fax advice shall be sent by the DRM to the Chief Operations Manager who shall advise the other railways concerned.',
              },
            ]}
          />
          <div className="mt-4 flex items-start gap-3">
            <Badge mark="408.1.7.1" color={colors[1]} />
            <div className="min-w-0">
              <p className="text-[15px] font-semibold leading-7 text-slate-900">Advice to the Chambers of Commerce:</p>
              <p className="mt-2 text-[15px] leading-7">
                On receipt of advice of an accident involving serious interruption to traffic, the Divisional Railway
                Manager must immediately advise, by telephone / fax, the Chambers of Commerce in their respective
                jurisdictions.
              </p>
            </div>
          </div>
        </Section>
      </div>
    </div>
  )
}
