import Link from 'next/link'

export const metadata = {
  title: 'Train Signal Register | AOM Adda',
}

const colors = ['bg-sky-600', 'bg-emerald-600', 'bg-amber-600', 'bg-violet-600', 'bg-rose-600', 'bg-cyan-600']

type Item = { mark: string; title?: string; text?: string; items?: Item[] }

function Badge({ mark, color }: { mark: string; color: string }) {
  return (
    <span
      className={`mt-0.5 inline-flex h-7 min-w-7 shrink-0 items-center justify-center rounded-full px-2 text-xs font-bold whitespace-nowrap text-white ${color}`}
    >
      {mark}
    </span>
  )
}

function Steps({ items, depth = 0 }: { items: Item[]; depth?: number }) {
  return (
    <ol className={depth === 0 ? 'space-y-4' : 'mt-3 space-y-3'}>
      {items.map((item, index) => (
        <li key={`${item.mark}-${item.title ?? ''}-${item.text ?? ''}`} className="flex items-start gap-3">
          <Badge mark={item.mark} color={colors[(depth + index) % colors.length]} />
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

const sections: Item[] = [
  {
    mark: '1',
    title: 'Register Maintenance',
    text: 'A Train Signal Register shall be kept by the Station Master or under his order in conjunction with each Block Instrument.',
  },
  {
    mark: '2',
    title: 'Signal Documentation',
    text: 'All signals received or sent on the electrical block instrument and the timings of receipt and despatch shall be entered therein immediately after acknowledgement, by the person operating the Block Instrument.',
  },
  {
    mark: '3',
    title: 'Timing Records',
    text: 'The timings entered in the register shall be the actual timings except that any fraction of a minute shall be counted as one.',
  },
  {
    mark: '4',
    title: 'Record Responsibility',
    text: 'The person who keeps the register for the time being shall be responsible for all entries made therein and for correct filling in each column thereof.',
  },
  {
    mark: '5',
    title: 'Handover Procedures',
    text: 'The time of relief and handing over the Block Instruments shall be recorded by the outgoing Station Master in the Train Signal Register along with the last number registered in the counters and signed by both the Station Masters (Relieved and Reliever).',
  },
  {
    mark: '6',
    title: 'Testing and Safety Procedures',
    items: [
      {
        mark: 'i',
        text: 'The Station Master taking over charge shall test the block instrument and make a record of the result then and there in the Train Signal Register.',
      },
      {
        mark: 'ii',
        items: [
          {
            mark: 'a',
            text: "On single line token sections, wherever despatch signals are not provided and the 'TGT' position of the Block Instrument is interlocked with 'Proceed' aspect of Main Home signal in the Multiple Aspect signalling Territory, the Main Home signal lever should be pulled without turning the 'operating handle' to 'TGT' position and if the signal can be taken off to 'proceed' , the block working shall be suspended, advising all concerned accordingly.",
          },
          {
            mark: 'b',
            text: "In the Lower Quadrant signalling territory, wherever departure signals are not provided and the 'TGT' position of the Block Instrument is interlocked with 'OFF' aspect of Warner signal, the Warner signal lever should be pulled without turning the 'operating handle' to TGT position and if the signal can be taken off, the block working shall be suspended, advising all concerned accordingly.",
          },
        ],
      },
      {
        mark: 'iii',
        text: "In the case of Neale's Token Instruments, the Station Master shall try to turn the 'operating handle' to the 'TGT' and 'TCF' positions without the co-operation of the Station Master at the other end. If the handle cannot be turned to these positions the instrument shall be considered to be in order.",
      },
      {
        mark: 'iv',
        text: 'In the case of block instruments provided with Galvanometers, the Station Master shall also satisfy himself that the deflection in the Galvanometer is correct.',
      },
      {
        mark: 'v',
        text: 'If the test conditions detailed above are not satisfied, the block instrument should be considered as defective and the token working suspended. If a token can be extracted during such test without the co-operation of the Station Master at the other end, the token working shall be suspended and all concerned shall be advised. The token so extracted, shall be secured safely and handed over to the Signal Inspector or any Authorized Official.',
      },
    ],
  },
  {
    mark: '7',
    title: 'Train Signal Register Entry Guidelines',
    items: [
      {
        mark: 'i',
        text: 'All entries in the Train Signal Register must be written using ink.',
      },
      {
        mark: 'ii',
        text: 'No erasures or overwriting are allowed.If a mistake is made, cross it out with a single line (so the original is still readable), write the correct entry above, and initial it.',
      },
      {
        mark: 'iii',
        text: 'At the end of each day, draw a line in red ink below the last entry of the date.',
      },
      {
        mark: 'iv',
        title: 'Special Red Ink Entries',
        text: 'Entries must be made in red ink in the following situations:',
        items: [
          { mark: '1', text: 'When a material train enters the block section.' },
          { mark: '2', text: "When a motor trolley, lorry, or trolley enters the block section on 'Line Clear'." },
          { mark: '3', text: 'When signals are being tested and signal exchange occurs.' },
          { mark: '4', text: 'When there is any interruption in block working.' },
          { mark: '5', text: 'During trolley movements (as per SR 15.26.2.1) and lorry movements (as per SR 15.27.6.1).' },
          { mark: '6', text: 'When a notification of line obstruction (Line Block) is received from the Engineering Branch.' },
          { mark: '7', text: 'For any other special occurrence related to block working.' },
          { mark: '8', text: 'When a running line at a station is blocked by stabled vehicles or trains.' },
        ],
      },
    ],
  },
]

export default function TrainSignalRegisterPage() {
  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10 text-slate-800 sm:px-6">
      <div className="mx-auto max-w-4xl">
        <Link href="/topics/block-working-manual" className="text-sm font-semibold text-sky-700 hover:text-sky-800">
          Block Working Manual
        </Link>

        <header className="mt-4 rounded-2xl bg-linear-to-r from-sky-600 via-indigo-600 to-violet-600 px-6 py-7 shadow-md sm:px-8">
          <h1 className="text-2xl font-bold leading-snug text-white sm:text-3xl">Train Signal Register</h1>
          <p className="mt-2 text-sm font-medium leading-6 text-sky-50">
            Documentation and record-keeping for block instrument operations
          </p>
        </header>

        <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <div className="flex items-start gap-3">
            <Badge mark="2.6" color={colors[0]} />
            <h2 className="text-[15px] font-semibold leading-7 text-slate-900">
              Train Signal Register (G.R.14.07) [TSR (T.14)]
            </h2>
          </div>
          <div className="mt-4">
            <Steps items={sections} />
          </div>
        </section>
      </div>
    </div>
  )
}
