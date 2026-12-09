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

export function ItTopicPage({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10 text-slate-800 sm:px-6">
      <div className="mx-auto max-w-4xl">
        <Link
          href="/topics/information-technology-apps"
          className="text-sm font-semibold text-sky-700 hover:text-sky-800"
        >
          Information technology apps
        </Link>

        <header className="mt-4 rounded-2xl bg-linear-to-r from-sky-600 via-indigo-600 to-violet-600 px-6 py-7 shadow-md sm:px-8">
          <h1 className="text-2xl font-bold leading-snug text-white sm:text-3xl">{title}</h1>
        </header>

        <div className="mt-6 space-y-5">{children}</div>
      </div>
    </div>
  )
}

export function ItCard({ children }: { children: ReactNode }) {
  return <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">{children}</section>
}

export function ItH2({ children, tone = 0 }: { children: ReactNode; tone?: number }) {
  return (
    <h2 className={`text-[15px] font-semibold leading-7 ${headingTones[tone % headingTones.length]}`}>{children}</h2>
  )
}

export function ItH3({ children, tone = 1 }: { children: ReactNode; tone?: number }) {
  return (
    <h3 className={`mt-4 text-[15px] font-semibold leading-7 ${headingTones[tone % headingTones.length]}`}>
      {children}
    </h3>
  )
}

export function ItP({ children }: { children: ReactNode }) {
  return <p className="mt-3 text-[15px] leading-7 first:mt-0">{children}</p>
}

export function ItCallout({ children, tone = 'emerald' }: { children: ReactNode; tone?: 'emerald' | 'rose' | 'amber' | 'sky' }) {
  const styles = {
    emerald: 'border-emerald-500 bg-emerald-50',
    rose: 'border-rose-500 bg-rose-50',
    amber: 'border-amber-500 bg-amber-50',
    sky: 'border-sky-500 bg-sky-50',
  }
  return (
    <p className={`mt-3 rounded-xl border-l-4 px-4 py-3 text-[15px] leading-7 ${styles[tone]}`}>{children}</p>
  )
}

export function ItList({ items, color = 6 }: { items: string[]; color?: number }) {
  const badge = badgeColors[color % badgeColors.length]
  return (
    <ol className="mt-3 space-y-3">
      {items.map((text, index) => (
        <li key={`${index}-${text}`} className="flex items-start gap-2">
          <span
            className={`mt-0.5 inline-flex h-7 min-w-7 shrink-0 items-center justify-center rounded-full px-2 text-xs font-bold whitespace-nowrap text-white ${badge}`}
          >
            {index + 1}
          </span>
          <p className="text-[15px] leading-7">{text}</p>
        </li>
      ))}
    </ol>
  )
}

export function ItPairs({ rows }: { rows: Array<[string, string]> }) {
  return (
    <div className="mt-3 overflow-x-auto rounded-xl border border-slate-200">
      <table className="w-full min-w-160 border-collapse text-left">
        <tbody>
          {rows.map((row) => (
            <tr key={row[0]} className="border-t border-slate-200 first:border-t-0">
              <td className="px-4 py-3 align-top">
                <span className="inline-flex rounded-full bg-sky-100 px-3 py-1 text-sm font-semibold text-sky-900">
                  {row[0]}
                </span>
              </td>
              <td className="px-4 py-3 text-[15px] leading-7">{row[1]}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
