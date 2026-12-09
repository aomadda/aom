import Link from 'next/link'

export const metadata = {
  title: 'Authority to proceed (G.R. 14.08) | AOM Adda',
}

const colors = ['bg-sky-600', 'bg-emerald-600', 'bg-amber-600', 'bg-violet-600', 'bg-rose-600']

type Item = { mark: string; text: string; after?: string; items?: Item[] }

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
        <li key={`${item.mark}-${item.text}`} className="flex items-start gap-3">
          <Badge mark={item.mark} color={colors[(depth + index) % colors.length]} />
          <div className="min-w-0">
            <p className="text-[15px] leading-7">{item.text}</p>
            {item.items ? <Steps items={item.items} depth={depth + 1} /> : null}
            {item.after ? <p className="mt-3 text-[15px] font-semibold leading-7 text-amber-800">{item.after}</p> : null}
          </div>
        </li>
      ))}
    </ol>
  )
}

const points: Item[] = [
  {
    mark: 'a',
    text: "The Driver shall not take his train from a block station unless he has been given an 'Authority to proceed' on single line, either,",
    items: [
      {
        mark: 'i',
        text: 'by a token for the block section taken from an electrical block instrument,',
        after: 'or',
      },
      {
        mark: 'ii',
        text: 'by Paper Line Clear Ticket duly signed by Station Master,',
        after: 'or',
      },
      {
        mark: 'iii',
        text: 'by an authority prescribed in S.R. 6.02.',
      },
    ],
  },
  {
    mark: 'b',
    text: "Once the train returns to the block station from which it was started and clears the block section, the currency of the token, or Paper Line Clear Ticket or an authority prescribed in S.R. 6.02, with which the Driver entered the block section ceases. If this train is required to enter the block section, a fresh 'Authority to proceed' under the rules shall be delivered to the Driver.",
  },
]

export default function AuthorityToProceedPage() {
  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10 text-slate-800 sm:px-6">
      <div className="mx-auto max-w-4xl">
        <Link href="/topics/block-working-manual" className="text-sm font-semibold text-sky-700 hover:text-sky-800">
          Block Working Manual
        </Link>

        <header className="mt-4 rounded-2xl bg-linear-to-r from-sky-600 via-indigo-600 to-violet-600 px-6 py-7 shadow-md sm:px-8">
          <h1 className="text-2xl font-bold leading-snug text-white sm:text-3xl">Authority to proceed (G.R. 14.08)</h1>
        </header>

        <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <Steps items={points} />
        </section>
      </div>
    </div>
  )
}
