'use client'

import Link from 'next/link'
import type { ReactNode } from 'react'
import type { LucideIcon } from 'lucide-react'

type OperatingTopicPageProps = {
  title: string
  icon: LucideIcon
  children: ReactNode
}

export function OperatingTopicPage({ title, icon: Icon, children }: OperatingTopicPageProps) {
  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10 text-slate-800 sm:px-6">
      <div className="mx-auto max-w-4xl">
        <Link
          href="/topics/operating-material"
          className="text-sm font-semibold text-sky-700 hover:text-sky-800"
        >
          Operating material
        </Link>

        <header className="mt-4 rounded-2xl bg-linear-to-r from-sky-600 via-indigo-600 to-violet-600 px-6 py-7 shadow-md sm:px-8">
          <Icon className="mb-3 h-6 w-6 text-white" strokeWidth={1.75} aria-hidden />
          <h1 className="text-2xl font-bold leading-snug text-white sm:text-3xl">{title}</h1>
        </header>

        <div className="mt-6 space-y-5">{children}</div>
      </div>
    </div>
  )
}
