import Link from 'next/link'

export const metadata = {
  title: 'Brake Continuity Test | AOM Adda',
}

const colors = ['bg-teal-700', 'bg-sky-700', 'bg-emerald-700', 'bg-amber-600', 'bg-violet-700', 'bg-rose-600']

type Node = { mark?: string; title?: string; text?: string; items?: Node[] }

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
      {items.map((item, index) => (
        <li key={`${item.mark ?? 'line'}-${item.title ?? ''}-${index}`} className="flex items-start gap-3">
          {item.mark ? <Badge mark={item.mark} color={colors[(depth + index) % colors.length]} /> : null}
          <div className="min-w-0">
            {item.title ? <p className="text-[15px] font-semibold leading-7 text-slate-900">{item.title}</p> : null}
            {item.text ? <p className={item.title ? 'mt-1 text-[15px] leading-7' : 'text-[15px] leading-7'}>{item.text}</p> : null}
            {item.items ? <Steps items={item.items} depth={depth + 1} /> : null}
          </div>
        </li>
      ))}
    </ol>
  )
}

const sections: Node[] = [
  {
    mark: '1',
    text: 'The Brake Continuity Test must be carried out on the train in the following circumstances without exception.',
    items: [
      { mark: '1.0', text: 'Locomotive or additional locomotive is attached to the front of the train.' },
      { mark: '1.1', text: 'One or more coaches attached in any position of the train.' },
      { mark: '1.2', text: 'One or more coaches detached from any position other than extreme rear.' },
      {
        mark: '1.3',
        text: 'After any brake defect or irregularity attended by closing Angle Cock or detaching BP or FP hose of any coach or locomotive on the train, which has affected the continuity.',
      },
      {
        mark: '1.4',
        text: 'Loco Pilot and Guard should ensure the removal of safety dummy plug provided in the Air Hoses before fitment /coupling of Air Hoses, whenever replacement is required in the reroute/mid-section.',
      },
    ],
  },
  {
    mark: '2',
    text: 'The Brake Continuity Test need not be carried out on the train in the following circumstances.',
    items: [
      { mark: '2.1', text: 'When locomotive other than train locomotive is detached from the extreme front of the train.' },
      {
        mark: '2.2',
        text: "When train locomotive is used for 'complete' brake test of the whole train and is not there after detached before starting.",
      },
      { mark: '2.3', text: 'When the train locomotive or coach is detached from the extreme rear of the train.' },
    ],
  },
  {
    mark: '3',
    text: 'The following procedure shall be followed for carrying out the Continuity Test:',
    items: [
      {
        mark: '3.1',
        text: 'First of all it must be ensured that all angle cocks of BP & FP are in open position. However, rear end angle cocks of rear most coach and free end angle cocks of locomotive should be kept in closed position.',
      },
      { mark: '3.2', text: 'The Loco Pilot and Guard must confirm for the test by means of communication.' },
      {
        mark: '3.3',
        text: 'The Loco Pilot must charge the BP & FP pressure of the train and check that 5.0+0.1Kg/sq.cm & 6.0+0.1Kg/sq.cm pressure is registered respectively in BP & FP Guage in the leading driving compartment and confirm from the Guard that minimum 4.8 Kg/sq.cm and 5.8 Kg/ sq.cm pressure is registered respectively in BP & FP Gauges in the rear SLR.',
      },
      {
        mark: '3.4',
        text: 'The loco pilot must then without delay carryout the following: The loco pilot must reduce BP pressure to 4.0 Kg/sq.cm by moving the A- 9 Automatic brake valve handle towards application position and confirm that the guard that the pressure registered in BP Gauge in the rear SLR within the range of 3.6 to 4.0 Kg/sq.cm, otherwise it indicated discontinuity in brake pipe which should be attended by the SSE/C&W staff. After correction any fault a further brake continuity test commencing at step 3.3 must be carried out.',
      },
      {
        mark: '3.5',
        text: 'After step at 3.4, the loco pilot must then recharge the BP pressure by moving A- 9 automatic brake valve handle to "RELAESE" position and check that 5.0 + 0.1Kg/sq.cm pressure is registered in BP Gauge in the loco motive and confirm from the Guard that minimum pressure is registered in BP Gauge in the rear SLR.',
      },
      {
        mark: '3.6',
        text: 'After the brake pipe pressure has stabilized in the locomotive and rear SLR/Last vehicle the loco pilot must then cut off air supply for the brake pipe either by moving the automatic brake valve handle to "HANDLE OFF/NEUTRAL" position if available or by closing the brake pipe isolating cock handle providing between additional C- 2 relay valve and brake pipe of the locomotive. The Guard must then without delay carryout the following:',
        items: [
          {
            mark: '3.6.1',
            text: 'If SLR is rear vehicle, the guard must then open the Emergency brake valve handle in the rear SLR to reduce the BP pressure to 3.6 Kg/sq.cm. As soon the pressure in the BP Gauge of the rear SLR is dropped to the specified limit 3.6 kg/sq.cm the guard must then close the Emergency brake valve.',
          },
          {
            mark: '3.6.2',
            text: 'If SLR is not the rear vehicle, the guard must open the cut off angle cock of the BP on the last vehicle to reduce the BP pressure to 3.6Kg/sq.cm. As soon as the pressure in the BP Gauge is dropped to the specified limit 3.6 kg/sq.cm, the guard must then close the cut off angle cock of last vehicle. Wherever SSE/C&W staff is posted they should assist the Guard in this',
          },
          {
            mark: '3.6.3',
            text: 'After step 3.6.1 (or) 3.6.2, the guard must then confirm from the loco pilot that the pressure is registered in BP Gauge in the locomotive is within the range of 3.6 to 4.0 Kg/Sq.cm, otherwise it indicates discontinuity in the brake pipe, which should be attended by the SSE/C&W staff. After correction of any fault, Brake continuity test commencing at step 3.3 to 3.6 must be repeated.',
          },
        ],
      },
      {
        mark: '3.7',
        text: "When continuity is assured and Guard's emergency brake valve in rear SLR/Cut off angle cock of last vehicle is closed, the loco pilot must open the air supply of brake pipe to recharge the air pressure and check that 5.0 + 0.1 Kg/Sq.cm pressure is registered in BP Gauge in leading driving compartment and confirm from the Guard that minimum 4.8 Kg/Sq.cm, pressure is registered in BP Gauge in rear SLR.",
      },
    ],
  },
  {
    mark: '4.0',
    title: 'Originating Trains',
    items: [
      {
        mark: 'a',
        title: 'For the originating trains after Primary/Secondary maintenance',
        text: "The Continuity Test will be done after attachment of locomotives by the Loco Pilot and Guard in the presence of SSE/SE/C&W. (SSE/SE/C&W will remain near SLR) The SSE/SE/C&W, after being satisfied with the Continuity, will issue BPC to the Loco Pilot and Guard. Guard's copy will have the signature of only SSE/SE/C&W & Guard whereas Loco Pilot's copy will have the signatures of Guard, SSE/SE/C&W & Loco Pilot.",
      },
      {
        mark: 'b',
        title: 'For Originating trains after turn round attention.',
        items: [
          {
            mark: 'b.1',
            title: 'Where SSE/SE/C&W is Posted:',
            text: "Continuity check will be done by the Loco Pilot and Guard in the presence of SSE/SE/C&W and SSE/SE/C&W will make the endorsement on the reverse of the original BPC of both Loco Pilot & Guard's copy.",
          },
          {
            mark: 'b.2',
            title: 'Where SSE/SE/C&W is not Posted:',
            text: 'For Stations, like CT, SRUR, SHNR, TEL, RAL, MCLA, NDKD, BVRM, NDD, etc, Loco Pilot and Guard will check the Continuity as per the procedure and they will also make the endorsement on the reverse of original BPC of their copies.',
          },
        ],
      },
    ],
  },
  {
    mark: '5.0',
    title: 'Brake feel test',
    text: `After starting the train, when train attains the speed around 15 kmph Loco Pilot should apply A9 value and feel the brake power. 'BRAKE FEEL TEST" to be conducted at crew changing points, after crew changing, and also if train is detained en-route (for more than 30 mts.)`,
  },
  {
    title: 'Note',
    items: [
      {
        mark: '1',
        text: 'In case VHF/Walkie-Talkie sets are not available; the Loco Pilot shall sound one long whistle before step 3.4 and as a confirmation of step 3.6.3',
      },
      {
        mark: '2',
        text: `Only during recharging/recreation of BP after brake application, initial charging or resetting of ACP/TP/GVA, the "RELEASE/RUN" Push button switch must be kept in "RELEASE" position otherwise it should always be kept in 'RUN' position.`,
      },
    ],
  },
]

export default function BrakeContinuityTest() {
  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10 text-slate-800 sm:px-6">
      <div className="mx-auto max-w-4xl">
        <Link href="/topics/working-time-table" className="text-sm font-semibold text-teal-700 hover:text-teal-800">
          Working Time Table
        </Link>

        <header className="mt-4 rounded-2xl bg-linear-to-r from-teal-600 via-cyan-600 to-emerald-600 px-6 py-7 shadow-md sm:px-8">
          <h1 className="text-2xl font-bold leading-snug text-white sm:text-3xl">Brake Continuity Test</h1>
          <p className="mt-2 text-sm font-medium leading-6 text-teal-50">(Authority RDSO Lr.No.MC/AB dt.18/19-04-2006)</p>
        </header>

        <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <p className="text-[15px] leading-7">
            Before starting the train either from originating station or after any attachment/detachment of coaches/loco change of locomotive (from diesel to electric or vice versa en-route, the Loco Pilot and Guard must carry out this test as soon as possible after the locomotive or coaches are coupled or re-coupled to ensure continuity of the brake pipes throughout fitted portion of the train when all shunting work has been completed.
          </p>
          <div className="mt-5">
            <Steps items={sections} />
          </div>
        </section>
      </div>
    </div>
  )
}
