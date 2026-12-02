import Link from 'next/link'

export const metadata = {
  title: 'Private Number | AOM Adda',
}

const colors = ['bg-sky-600', 'bg-emerald-600', 'bg-amber-600', 'bg-violet-600', 'bg-rose-600', 'bg-cyan-600']

type Item = { mark: string; text?: string; note?: string; items?: Item[] }

const sheetRows = [
  ['25 24', '21 18', '32 15', '64 29'],
  ['29 16', '34 57', '37 27', '18 21'],
  ['23 39', '15 42', '12 43', '22 18'],
  ['31 58', '26 35', '10 14', '38 42'],
  ['14 10', '47 66', '56 11', '55 48'],
  ['18 17', '69 74', '44 32', '12 83'],
]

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
    <ol className={depth === 0 ? 'space-y-5' : 'mt-3 space-y-3'}>
      {items.map((item, index) => (
        <li key={`${depth}-${item.mark}-${item.text ?? index}`} className="flex items-start gap-3">
          <Badge mark={item.mark} color={colors[(depth + index) % colors.length]} />
          <div className="min-w-0">
            {item.text ? <p className="text-[15px] leading-7">{item.text}</p> : null}
            {item.note ? (
              <p className="mt-3 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-[15px] leading-7 text-amber-950">
                {item.note}
              </p>
            ) : null}
            {item.mark === 'a' ? <Specimen /> : null}
            {item.items ? <Steps items={item.items} depth={depth + 1} /> : null}
          </div>
        </li>
      ))}
    </ol>
  )
}

function Specimen() {
  return (
    <div className="mt-4 overflow-x-auto rounded-xl border border-slate-200">
      <table className="w-full min-w-xl border-collapse text-left text-[15px]">
        <thead>
          <tr className="bg-sky-600 text-white">
            {['Date', 'Date', 'Date', 'Date'].map((cell, index) => (
              <th key={`date-${index}`} className="border border-sky-500 px-3 py-2 font-semibold">
                {cell}
              </th>
            ))}
          </tr>
          <tr className="bg-sky-50 text-sky-950">
            {['PN TN', 'PN TN', 'PN TN', 'PN TN'].map((cell, index) => (
              <th key={`pn-${index}`} className="border border-slate-200 px-3 py-2 font-semibold">
                {cell}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {sheetRows.map((row) => (
            <tr key={row.join('-')} className="odd:bg-white even:bg-slate-50">
              {row.map((cell) => (
                <td key={cell} className="border border-slate-200 px-3 py-2 font-medium tabular-nums text-slate-800">
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

const sections: Item[] = [
  {
    mark: 'a',
    text: 'Two PN sheets shall be supplied to each Station Master. The PN sheets issued shall be numbered by the Traffic Inspector in the order in which they are to be used and shall bear the signature of Traffic Inspector. The PN sheets shall be kept under lock and key in the personal custody of the Station Master on duty to whom they are issued. A page of the PN sheet is given below as a specimen:',
    note: 'Note: Train Number is represented as TN.',
  },
  {
    mark: 'b',
    items: [
      {
        mark: '🔢',
        text: 'A Private Number (PN) must be allotted for each train when the Station Master grants Line Clear to the applying Station Master.',
      },
      {
        mark: '📝',
        text: 'Both Station Masters must record the given and received Private Number for every train in the Train Signal Register.',
      },
      {
        mark: '↪️',
        text: 'Numbers are allotted to trains in the order they appear on the PN sheet currently in use.',
      },
      {
        mark: '✏️',
        text: 'Once a Private Number has been allotted to a train, it should be scored out (crossed horizontally), and the corresponding train number and date entered in the appropriate columns.',
      },
      {
        mark: '🚫',
        text: 'If the run of a train is cancelled after a PN has already been allotted, the same Private Number must not be re-issued to any future train.',
      },
    ],
  },
  {
    mark: 'c',
    items: [
      {
        mark: '🔄',
        text: 'If the next Private Numberto be used is the same as the one last issued, the sender must cancel the number in the sheet, add a remark as "last", sign it, and issue the next number.',
      },
      {
        mark: '⚠️',
        text: 'If a duplicate number is already given before detection, the station which received it must be informed so the number can be cancelled and the next number issued.',
      },
      {
        mark: '🛡️',
        text: 'The Station Master receiving the Private Number is responsible for ensuring that no two consecutive Private Numbers are received from the same station granting Line Clear.',
      },
    ],
  },
  {
    mark: 'd',
    items: [
      {
        mark: '🔒',
        text: 'Access to the PN sheet is restricted: only Inspecting Officials are permitted to access it.',
      },
      {
        mark: '📦',
        text: 'When a PN sheet is exhausted, it must be sent in a sealed cover to the Traffic Inspector of the section, who will provide a new sheet as replacement.',
      },
    ],
  },
  {
    mark: 'e',
    items: [
      { mark: '📄', text: 'shall be in use at any given time.' },
      { mark: '🔢', text: 'Ensure that adjacent stations are supplied with sheets bearing different numbers.' },
      { mark: '🙅‍♂️', text: 'PN sheets shall not be issued to individuals but only to a post.' },
    ],
  },
  {
    mark: 'f',
    items: [
      { mark: '✌️', text: 'No more than two PN sheets shall be available with the staff on duty.' },
      { mark: '🔖', text: 'All PN sheets must be serially numbered before issue.' },
      {
        mark: '🕵️‍♂️',
        text: 'The Traffic Inspector or any other Inspecting Official visiting stations shall ensure that PNs are properly scored out and that the train number and date are entered against each entry.',
      },
    ],
  },
  {
    mark: 'g',
    items: [
      {
        mark: '❌',
        text: 'If a PN sheet is lost or mislaid while in use, the Station Master should, if available, use the PN sheet meant for future use.',
      },
      {
        mark: '✉️',
        text: 'The Station Master must immediately inform the Traffic Inspector in writing, stating the reason, and request a fresh PN sheet.',
      },
    ],
  },
  {
    mark: 'h',
    items: [
      {
        mark: '🗃️',
        text: 'All used PN sheets must be preserved for 6 months after the end of the half-year in which they are completed.',
      },
      {
        mark: '🗑️',
        text: 'After this retention period, used PN sheets should be treated as old records and disposed of as per guidelines.',
      },
    ],
  },
]

export default function PrivateNumbersPage() {
  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10 text-slate-800 sm:px-6">
      <div className="mx-auto max-w-4xl">
        <Link href="/topics/block-working-manual" className="text-sm font-semibold text-sky-700 hover:text-sky-800">
          Block Working Manual
        </Link>

        <header className="mt-4 rounded-2xl bg-linear-to-r from-sky-600 via-cyan-600 to-indigo-600 px-6 py-7 shadow-md sm:px-8">
          <h1 className="text-2xl font-bold leading-snug text-white sm:text-3xl">Private Number</h1>
        </header>

        <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <Steps items={sections} />
        </section>
      </div>
    </div>
  )
}
