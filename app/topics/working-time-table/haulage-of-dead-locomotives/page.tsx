import Link from 'next/link'

export const metadata = {
  title: 'Haulage of Dead Locomotives | AOM Adda',
}

const colors = ['bg-teal-700', 'bg-sky-700', 'bg-emerald-700', 'bg-amber-600', 'bg-violet-700', 'bg-rose-600']

type Node = { mark?: string; title?: string; text?: string; lines?: string[]; items?: Node[] }

function Badge({ mark, color }: { mark: string; color: string }) {
  return (
    <span
      className={`mt-0.5 inline-flex h-7 min-w-7 shrink-0 items-center justify-center rounded-full px-2 text-xs font-bold whitespace-nowrap text-white ${color}`}
    >
      {mark}
    </span>
  )
}

function Steps({ items, depth = 0 }: { items: Node[]; depth?: number }) {
  return (
    <ol className={depth === 0 ? 'space-y-4' : 'mt-3 space-y-3'}>
      {items.map((item, index) => {
        const key = `${item.mark ?? 'line'}-${item.title ?? ''}-${item.text ?? index}`
        if (!item.mark && !item.title && !item.text && !item.lines?.length) {
          return item.items ? <Steps key={key} items={item.items} depth={depth} /> : null
        }
        return (
          <li key={key} className="flex items-start gap-3">
            {item.mark ? <Badge mark={item.mark} color={colors[(depth + index) % colors.length]} /> : null}
            <div className="min-w-0">
              {item.title ? <p className="text-[15px] font-semibold leading-7 text-slate-900">{item.title}</p> : null}
              {item.text ? <p className={item.title ? 'mt-1 text-[15px] leading-7' : 'text-[15px] leading-7'}>{item.text}</p> : null}
              {item.items ? <Steps items={item.items} depth={depth + 1} /> : null}
              {item.lines?.map((line) => (
                <p key={line} className="mt-2 text-[15px] leading-7">
                  {line}
                </p>
              ))}
            </div>
          </li>
        )
      })}
    </ol>
  )
}

const sections: Node[] = [
  {
    mark: 'a',
    title: 'Need for haulage of dead locomotives',
    text: 'Locomotives may be required to be moved as dead:',
    items: [
      { mark: 'i', text: 'To clear a block section and take locomotive to its destination in case of failure or breakdown on the railroad.' },
      { mark: 'ii', text: 'For sending the locomotive to work shop/running shed for repairs and /or maintenance schedules.' },
      { mark: 'iii', text: 'For link balancing from Shed/station/division to another station/division.' },
      { mark: 'iv', text: 'Diesel loco bridging over made dead electric loco in Non-RE patch sections.' },
    ],
  },
  {
    mark: 'b',
    text: 'Movement of 2 dead locos + 2 working locos on coaching trains (Except Rajdhani, Duranto and Shatabdi trains) is permitted on the following sections of S.C.Railway',
    items: [
      { mark: '1', text: 'HYB Division: KCG-DHNE - 290 KM' },
      { mark: '2', text: 'HYB Division: MUE-NZB-KCG - 247 KM' },
      { mark: '3', text: 'NED Division: MMR-ANK-PAU-MUE - 371 KM' },
      { mark: '4', text: 'NED Division: MUE-ADB - 162 KM' },
      { mark: '5', text: 'NED Division: PAU-AK - 207 KM' },
      { mark: '6', text: 'NED Division: PBN-PRLI - 63 KM' },
      { mark: '7', text: 'SC Division: HYB/SC-WD - 184 KM' },
      { mark: '8', text: 'SC Division: VKB-PRLI - 267 KM' },
      { mark: '9', text: 'SC Division: PDPL-KRMR-NZB - 178 KM' },
      { mark: '10', text: 'SC Division: HYB/SC-KZJ* - 143 KM' },
      { mark: '11', text: 'GTL Division: DHNE-GY/GTL-RU - 337 KM' },
      { mark: '12', text: 'GTL Division: GTL-DMM-TPTY - 370 KM' },
      { mark: '13', text: 'GTL Division: GTL-WD - 230 KM' },
      { mark: '14', text: 'BZA Division: BZA-GDV - 43 KM' },
      { mark: '15', text: 'BZA Division: NS-BVRM-NDD - 76 KM' },
    ],
    lines: ['*Already permitted as per JPO dated 13-08-2015.'],
  },
  {
    mark: 'c',
    text: 'The following combination of dead locos along with working locos are permitted',
    items: [
      {
        mark: '1',
        title: 'For goods trains:',
        items: [
          { mark: 'i', text: 'One live/working loco + One dead loco.' },
          { mark: 'ii', text: 'One live/working loco + Two dead locos' },
          { mark: 'iii', text: 'Two live/working locos + One dead loco.' },
          { mark: 'iv', text: 'Two live/working locos + Two dead locos.' },
        ],
      },
      {
        mark: '2',
        title: 'For coaching/passenger carrying trains except Rajdhani/Shatabdi/Duranto:',
        items: [
          { mark: 'i', text: 'One live/working loco + One dead loco.' },
          { mark: 'ii', text: 'One live/working loco + Two dead locos' },
          { mark: 'iii', text: 'Two live/working locos + One dead loco.' },
          { mark: 'iv', text: 'Two live/working locos + Two dead locos.' },
        ],
      },
      {
        mark: '3',
        text: 'However, the movement of two dead locomotives with two live/working locomotives on coaching trains(except Rajdhani/Shatabdi/Duranto) is permitted only during exigencies/failure of train engine (MU/SH)in the sections of SCR mentioned above, up to next loco change station or where the failed / dead locos can be detached.',
      },
    ],
  },
  {
    mark: 'd',
    text: 'Movement of two dead locomotives with two live/working locomotives on coaching trains (except Rajdhani/Shatabdi/Duranto) is permitted in sections mentioned above subject to compliance of following conditions vide RDSO L.No.SD.DFM.A.7, dated 10.02.2015',
    items: [
      { mark: '1', text: 'Dead locomotives are attached next to working locomotives (train engine) and brakes on dead locomotives are functional.' },
      { mark: '2', text: 'Dead locomotives can be attached to a mail/express/passenger trains including superfast trains excluding Rajdhani/Shatabdi/Duranto trains.' },
      { mark: '3', text: 'As a result of attachment of dead locomotives, the maximum permissible length and maximum permissible load of the train should not be exceeded.' },
      { mark: '4', text: 'In case of maximum permissible speed of the dead locos is less than the maximum permissible speed of the train, suitable speed restriction shall be imposed on the train while attaching the dead locomotives.' },
      { mark: '5', text: 'Certificate for FIT to run shall be issued by Senior Section Engineer/Loco Inspector or power controller.' },
      { mark: '6', text: 'As a final check, the coupled locos should be run about 500meters and the Loco Pilot shall check for any abnormal rise in temperature of wheels/axle boxes of dead locomotives and shall also check it at subsequent stops / halts during journey.' },
      { mark: '7', text: 'Locomotives with defect(s) in under gear equipment should not be attached.' },
      { mark: '8', text: 'The other conditions mentioned in General and Subsidiary Rules for train operations are to be followed.' },
    ],
  },
  {
    mark: 'e',
    text: 'Other guidelines issued vide RDSO instruction bulletin No.MP.IB.BK.01.05.05, Rev-03, April-2010 insection-1 for recommended instructions to haul dead diesel & electric locomotives are to be complied in addition to the conditions mentioned in RDSO L.No.SD.DFM.A.4.7, dt.10.02.2015 as under',
    items: [
      {
        mark: '1',
        text: 'Basic requirements under para 2.3:',
        items: [
          { mark: 'a', text: 'As far as possible brakes should be applied on dead locomotives in synchronization with working locomotive.' },
          { mark: 'b', text: 'On dead locomotives all the circuit breakers and battery knife switch shall be off and such other steps taken to ensure that the dead locomotives cannot be started inadvertently.' },
          { mark: 'c', text: 'On diesel/electric locomotives it should be ensured that reverser handle placed in neutral position and removed.' },
          { mark: 'd', text: 'The locomotives brakes shall be released fully before starting.' },
          { mark: 'e', text: 'The brake pipe and main reservoir pressures shall be fully discharged. The MU2B or Lead trail switch should be placed in trail/dead position.' },
          { mark: 'f', text: 'The Loco Pilot shall be informed that he should work the train carefully as dead locomotives are attached.' },
        ],
      },
      {
        mark: '2',
        text: 'Haulage of dead locomotives by Goods and mail/express/passenger trains under para 2.5 & 2.6 of RDSO instruction bulletin No.MP.IB.BK.01.05.05, Rev-03, April-2010.',
        items: [
          { title: 'Haulage of dead locomotive by Goods train:' },
          { text: 'Para 2.5.1:' , lines: ['If the dead locos brakes are functional, it is attached next to working locomotive(s) and MR and BC equalizing pipes are connected so that the brake power of the dead locomotives can be utilized.'] },
          {
            text: 'Para 2.5.2: The dead locomotives to be treated as piped vehicle',
            items: [
              { mark: 'i', text: 'If the dead locos brake are functional but it is not attached next to working locomotive or.' },
              { mark: 'ii', text: 'MR & BC equalizing pipes are not connected.' },
              { mark: 'iii', text: 'Dead locomotives brakes are not functional.' },
            ],
            lines: ['The conditions to be satisfied in these cases are as under:'],
          },
          {
            items: [
              { mark: 'a', text: 'Only one dead diesel/electric locomotive is permitted to haul.' },
              {
                mark: 'b',
                text: 'If the dead locomotive is not placed next to train locomotive, It may be marshalled anywhere on the goods train provided that the distance between dead loco and the train loco/banking loco (if any) shall be equalled to the largest span of bridge in the section duly following the below given safety requirements from the point of view of brakes.',
                lines: ['Brake pipe of dead loco: -Brake pipe of dead locomotive shall be attached to brake pipe of the train and at least ten fully braked wagons shall be attached behind the locomotive.'],
              },
            ],
          },
          { title: 'Haulage of dead locomotive by mail/express/passenger/superfast trains:' },
          { text: 'Para 2.6.1:', lines: ['If the dead locos brakes are functional, it is attached next to working locomotive(s) and MR and BC equalizing pipes connected so that the brake power of the dead locomotives can be utilized.'] },
          { text: 'Para 2.6.1.2:', lines: ['Dead locomotive may be attached at originating station or enroute provided that the brake power of mail/express/passenger trains(excluding dead locos) is at least 90% when dead locomotive is attached.'] },
          {
            text: 'Para No.2.6.2: Dead locomotive brakes are not functional and it is hauled as piped vehicle.',
            items: [
              { mark: 'i', text: 'Only one dead diesel/electric locomotive is permitted to haul.' },
              { mark: 'ii', text: 'Brake power of mail/express/passenger trains (Excluding dead locos) is at least 90% when dead locomotive is attached.' },
            ],
          },
          {
            title: 'Note:',
            text: 'It should be ensured that the brakes of dead locomotive is functional/ piped (synchronization of brakes),when attached in rear of the train as last vehicle.',
            items: [
              { mark: 'i', text: 'Only one dead locomotive is permitted to haul.' },
              { mark: 'ii', text: 'Dead locomotive shall be accompanied by a competent person not less than ALP. This competent person should be provided with suitable equipment including walkie-talkie set, flags, detonators etc., The Guard of the train to which dead locomotive has been attached shall personally ensure that the dead locomotive is accompanied by such a competent person. It will be the duty and the responsibility of competent person to switch on the flasher light and secure in case uncouple occurs.' },
            ],
          },
        ],
      },
      {
        mark: '3',
        text: 'RDSO instruction Bulletin No.MP.IB.BK.01.05.05, Rev-03, April-2010 in section-2:',
        lines: ['Instructions concerning brake system for hauling dead locomotive should be notified to the crew through SOB for both diesel and electric locomotives separately.'],
      },
      {
        mark: '4',
        text: 'RDSO instruction bulletin No.MP.IB.BK.01.05.05, Rev-03, April-2010 in section-1 of Para 3.0:',
        lines: ['Bridges: Instructions if any, related to Bridges on SCR for haulage of dead locomotives (Two live and two dead) will be advised by Engineering department to CPTM for incorporation in WTT.'],
      },
    ],
  },
]

export default function HaulageOfDeadLocomotives() {
  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10 text-slate-800 sm:px-6">
      <div className="mx-auto max-w-4xl">
        <Link href="/topics/working-time-table" className="text-sm font-semibold text-teal-700 hover:text-teal-800">
          Working Time Table
        </Link>

        <header className="mt-4 rounded-2xl bg-linear-to-r from-teal-600 via-cyan-600 to-emerald-600 px-6 py-7 shadow-md sm:px-8">
          <h1 className="text-2xl font-bold leading-snug text-white sm:text-3xl">Haulage of Dead Locomotives</h1>
          <p className="mt-2 text-sm font-medium leading-6 text-teal-50">
            The following are the instructions to haul dead locomotives by goods train and passenger carrying trains except Rajdhani/Shatabdi/Duranto trains:
          </p>
        </header>

        <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <Steps items={sections} />
        </section>
      </div>
    </div>
  )
}
