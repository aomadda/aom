'use client'

import Link from 'next/link'
import { useParams } from 'next/navigation'

import GeneralRuleArticle from '@/components/topics/general-and-subsidiary-rules/GeneralRuleArticle'
import { findGeneralRulePage } from '@/lib/general-rule-pages'

export default function GeneralRulePage() {
  const params = useParams()
  const slug = typeof params.slug === 'string' ? params.slug : ''
  const rule = findGeneralRulePage(slug)

  if (!rule) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50 px-4 text-center text-slate-800">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Rule not found</h1>
          <Link
            href="/acts/general-and-subsidiary-rules"
            className="mt-4 inline-flex text-sm font-semibold text-sky-800"
          >
            Back to General & Subsidiary Rules
          </Link>
        </div>
      </div>
    )
  }

  return <GeneralRuleArticle rule={rule} />
}
