'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

import QuizAttemptFooter from '@/components/quizzes/QuizAttemptFooter'
import { RAILWAY_ALLOWANCES_QUIZZES } from '@/lib/railway-allowances-quizzes'

export default function RailwayAllowancesPage() {
  const pathname = usePathname()
  const totalQuestions = RAILWAY_ALLOWANCES_QUIZZES.reduce(
    (sum, quiz) => sum + quiz.questions,
    0,
  )

  return (
    <div className="min-h-screen bg-linear-to-br from-lime-50 via-emerald-50 to-teal-50 py-8 sm:py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-6">
          <Link
            href="/quizzes/establishment-rules"
            className="inline-flex items-center text-sm font-semibold text-emerald-700 hover:text-emerald-900"
          >
            ← Back to Establishment Rules
          </Link>
        </div>

        <div className="mb-8 text-center sm:mb-12">
          <p className="mb-3 text-xs font-semibold tracking-[0.2em] text-emerald-700 uppercase">
            Establishment Rules
          </p>
          <h1 className="mb-4 bg-linear-to-r from-lime-600 via-emerald-600 to-teal-600 bg-clip-text text-3xl font-bold text-transparent sm:mb-6 sm:text-4xl md:text-5xl lg:text-6xl">
            Railway Allowances
          </h1>

          <div className="mx-auto max-w-3xl rounded-xl border border-white/20 bg-white/80 p-4 shadow-lg backdrop-blur-sm sm:rounded-2xl sm:p-6">
            <p className="mb-3 text-sm text-gray-600 sm:mb-4 sm:text-base md:text-lg">
              Practice HRA, NDA, CEA, TA, DA, and other railway allowance questions by topic
            </p>
            <p className="text-xs text-gray-500 sm:text-sm">
              Choose an allowance below and attempt it with timer, palette, and answer key
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 sm:gap-6 lg:gap-8">
          {RAILWAY_ALLOWANCES_QUIZZES.map((quiz) => {
            const href = `/quizzes/establishment-rules/railway-allowances/${quiz.slug}`
            const isActive = pathname === href
            return (
              <div key={quiz.slug}>
                <div
                  className={`flex h-full flex-col overflow-hidden rounded-xl border border-white/20 bg-white/90 shadow-lg backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl sm:rounded-2xl ${
                    isActive ? 'ring-2 ring-emerald-500 ring-offset-2' : ''
                  }`}
                >
                  <div className={`relative overflow-hidden bg-linear-to-r ${quiz.color} p-4 sm:p-6`}>
                    <div className="absolute inset-0 bg-black/5" />
                    <div className="absolute -right-6 -bottom-8 h-24 w-24 rounded-full bg-white/10" />
                    <div className="relative z-10 flex items-start justify-between gap-3">
                      <div className="flex-1">
                        <div className="mb-2 text-3xl sm:text-4xl">{quiz.icon}</div>
                        <h3 className="mb-2 line-clamp-2 text-lg font-bold text-white sm:text-xl">
                          {quiz.title}
                        </h3>
                        <span className="inline-block rounded-md bg-white/20 px-2 py-1 text-xs font-semibold text-white/90 backdrop-blur-sm">
                          {quiz.short}
                        </span>
                      </div>
                      <span className="rounded-full bg-white/20 px-2.5 py-1 text-xs font-semibold text-white backdrop-blur-sm">
                        {quiz.questions} Qs
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col p-4 sm:p-6">
                    <p className="mb-4 flex-1 line-clamp-3 text-sm text-gray-600 sm:text-base">
                      {quiz.description}
                    </p>
                    <QuizAttemptFooter href={href} colorClass={quiz.color} />
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        <div className="mt-12 text-center">
          <div className="inline-block rounded-xl border border-white/20 bg-white/60 p-6 shadow-lg backdrop-blur-sm">
            <p className="text-sm text-gray-600">
              <span className="font-semibold text-emerald-600">
                {RAILWAY_ALLOWANCES_QUIZZES.length}
              </span>{' '}
              Railway Allowances quizzes ·{' '}
              <span className="font-semibold text-emerald-600">{totalQuestions}</span> questions
              available
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
