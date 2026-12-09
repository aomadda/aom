import Link from 'next/link'
import type { ReactNode } from 'react'

const badgeColors = [
  'bg-rose-600',
  'bg-sky-600',
  'bg-emerald-600',
  'bg-amber-600',
  'bg-violet-600',
  'bg-cyan-700',
  'bg-indigo-600',
  'bg-orange-600',
  'bg-teal-700',
  'bg-fuchsia-700',
]

const headingTones = [
  'text-sky-800',
  'text-indigo-800',
  'text-emerald-800',
  'text-amber-800',
  'text-violet-800',
  'text-rose-800',
  'text-cyan-800',
  'text-orange-800',
  'text-teal-800',
  'text-fuchsia-800',
]

export function EstTopicPage({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10 text-slate-800 sm:px-6">
      <div className="mx-auto max-w-4xl">
        <Link
          href="/topics/establishment-rules"
          className="text-sm font-semibold text-sky-700 hover:text-sky-800"
        >
          Establishment rules
        </Link>

        <header className="mt-4 rounded-2xl bg-linear-to-r from-sky-600 via-indigo-600 to-violet-600 px-6 py-7 shadow-md sm:px-8">
          <h1 className="text-2xl font-bold leading-snug text-white sm:text-3xl">{title}</h1>
        </header>

        <div className="mt-6 space-y-5">{children}</div>
      </div>
    </div>
  )
}

export function EstCard({ children }: { children: ReactNode }) {
  return <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">{children}</section>
}

export function EstH2({ children, tone = 0 }: { children: ReactNode; tone?: number }) {
  return (
    <h2 className={`text-[15px] font-semibold leading-7 ${headingTones[tone % headingTones.length]}`}>{children}</h2>
  )
}

export function EstH3({ children, tone = 1 }: { children: ReactNode; tone?: number }) {
  return (
    <h3 className={`mt-4 text-[15px] font-semibold leading-7 ${headingTones[tone % headingTones.length]}`}>
      {children}
    </h3>
  )
}

export function EstP({ children }: { children: ReactNode }) {
  return <p className="mt-3 text-[15px] leading-7 first:mt-0">{children}</p>
}

export function EstList({ items, color = 6 }: { items: Array<{ mark: string; text: string }>; color?: number }) {
  const badge = badgeColors[color % badgeColors.length]
  return (
    <ol className="mt-3 space-y-3">
      {items.map((item, index) => (
        <li key={`${item.mark}-${index}-${item.text.slice(0, 24)}`} className="flex items-start gap-2">
          <span
            className={`mt-0.5 inline-flex h-7 min-w-7 shrink-0 items-center justify-center rounded-full px-2 text-xs font-bold whitespace-nowrap text-white ${badge}`}
          >
            {item.mark}
          </span>
          <p className="text-[15px] leading-7">{item.text}</p>
        </li>
      ))}
    </ol>
  )
}

export function EstTable({ headers, rows }: { headers: string[]; rows: string[][] }) {
  return (
    <div className="mt-3 overflow-x-auto rounded-xl border border-slate-200">
      <table className="w-full min-w-160 border-collapse text-left">
        {headers.length > 0 ? (
          <thead>
            <tr className="bg-linear-to-r from-amber-600 to-orange-600 text-white">
              {headers.map((header) => (
                <th key={header} className="px-4 py-3 text-sm font-semibold">
                  {header}
                </th>
              ))}
            </tr>
          </thead>
        ) : null}
        <tbody>
          {rows.map((row, index) => (
            <tr key={index} className="border-t border-slate-200 first:border-t-0">
              {row.map((cell, cellIndex) => (
                <td key={cellIndex} className="px-4 py-3 align-top text-[15px] leading-7">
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

export function EstLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className="font-semibold text-sky-700 underline">
      {children}
    </a>
  )
}
