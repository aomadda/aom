import Link from 'next/link'

import DescriptionBlock from '@/components/topics/general-and-subsidiary-rules/RuleDescription'
import {
  generalRuleNeighbors,
  type GeneralRulePage,
} from '@/lib/general-rule-pages'

function RuleLink({
  item,
  direction,
}: {
  item: GeneralRulePage
  direction: 'previous' | 'next'
}) {
  const isNext = direction === 'next'
  return (
    <Link
      href={`/acts/general-and-subsidiary-rules/${item.slug}`}
      className={`group flex min-w-0 flex-1 flex-col rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition hover:border-sky-300 hover:shadow-md ${
        isNext ? 'items-end text-right' : ''
      }`}
    >
      <span className="text-xs font-semibold tracking-wide text-sky-800 uppercase">
        {isNext ? 'Next rule' : 'Previous rule'}
      </span>
      <span className="mt-2 text-sm font-semibold text-indigo-700">{item.rule}</span>
      <span className="mt-1 line-clamp-2 text-sm text-slate-800">{item.title}</span>
    </Link>
  )
}

export default function GeneralRuleArticle({ rule }: { rule: GeneralRulePage }) {
  const { previous, next } = generalRuleNeighbors(rule.slug)

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10 text-slate-800 sm:px-6">
      <div className="mx-auto max-w-4xl">
        <header className="rounded-2xl bg-linear-to-r from-sky-600 via-indigo-600 to-violet-600 px-6 py-7 shadow-md sm:px-8">
          <div className="flex items-start justify-between gap-3">
            <h1 className="text-2xl font-bold leading-snug text-white sm:text-3xl">
              {rule.title}
            </h1>
            <span className="inline-flex h-8 min-w-8 shrink-0 items-center justify-center rounded-full bg-white/15 px-2 text-sm font-bold text-white">
              {rule.number}
            </span>
          </div>
        </header>

        <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <h2 className="text-[15px] font-semibold leading-7 text-sky-800">
            {rule.chapter}
          </h2>

          <h3 className="mt-4 text-[15px] font-semibold leading-7 text-slate-900">
            {rule.rule} - {rule.title}
          </h3>

          <DescriptionBlock description={rule.description} variant="chapters" />
        </section>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          {previous ? <RuleLink item={previous} direction="previous" /> : null}
          {next ? <RuleLink item={next} direction="next" /> : null}
        </div>

        <div className="mt-8 flex justify-center">
          <Link
            href="/acts/general-and-subsidiary-rules"
            className="inline-flex items-center justify-center rounded-full bg-linear-to-r from-sky-600 via-indigo-600 to-violet-600 px-6 py-3 text-center text-sm font-semibold text-white shadow-md transition hover:brightness-110"
          >
            Back to General & Subsidiary Rules
          </Link>
        </div>
      </div>
    </div>
  )
}
