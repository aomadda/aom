'use client'

import QuizAttemptFooter from '@/components/quizzes/QuizAttemptFooter'

import React from 'react'
import { usePathname } from 'next/navigation'

const aomSpecialQuizzes = [
  {
    href: '/quizzes/aom-special/authority-forms',
    title: 'Authority Forms',
    icon: '📄',
    color: 'from-sky-500 to-blue-600',
    description:
      'Practice authority form questions for the AOM exam — written authorities, paper line clear, and related forms.',
  },
  {
    href: '/quizzes/aom-special/authorization-permissions',
    title: 'Authorization Permissions',
    icon: '🛡️',
    color: 'from-rose-500 to-red-600',
    description:
      'Practice who may permit, sanction, or authorise railway operations — permissions and authorised procedures.',
  },
  {
    href: '/quizzes/aom-special/numbers-wise',
    title: 'Numbers Wise',
    icon: '🔢',
    color: 'from-amber-500 to-orange-600',
    description:
      'Practice important Indian Railways numbers — wagon limits, dead engines, support wagons, and related figures.',
  },
  {
    href: '/quizzes/aom-special/distance-wise',
    title: 'Distance Wise',
    icon: '📏',
    color: 'from-cyan-500 to-sky-600',
    description:
      'Practice Indian Railways distances — signal overlap, detonators, ODC clearance, gradients, and related figures.',
  },
  {
    href: '/quizzes/aom-special/gradients-wise',
    title: 'Gradients Wise',
    icon: '⛰️',
    color: 'from-teal-500 to-emerald-600',
    description:
      'Practice steep-gradient limits used in shunting and train working — roller bearings and related figures.',
  },
  {
    href: '/quizzes/aom-special/percentage-wise',
    title: 'Percentage Wise',
    icon: '📈',
    color: 'from-emerald-500 to-green-600',
    description:
      'Practice important Indian Railways percentages — brake power, allowances, and related figures.',
  },
  {
    href: '/quizzes/aom-special/speed-restrictions',
    title: 'Speed Restrictions',
    icon: '🚦',
    color: 'from-orange-500 to-red-600',
    description:
      'Practice temporary and permanent speed restrictions, caution orders, and related speed limits.',
  },
  {
    href: '/quizzes/aom-special/timings-wise',
    title: 'Timings Wise',
    icon: '⏱️',
    color: 'from-violet-500 to-purple-600',
    description:
      'Practice important Indian Railways timings — notice periods, validity, and operational time limits.',
  },
  {
    href: '/quizzes/aom-special/years-wise',
    title: 'Years Wise',
    icon: '📅',
    color: 'from-fuchsia-500 to-pink-600',
    description:
      'Practice important years and time periods — acts, rules, and railway operational timelines.',
  },
]

const AomSpecialPage = () => {
  const pathname = usePathname()

  return (
    <div className="min-h-screen bg-linear-to-br from-fuchsia-50 via-pink-50 to-violet-50 py-8 sm:py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 text-center sm:mb-12">
          <h1 className="mb-4 bg-linear-to-r from-fuchsia-600 via-pink-600 to-violet-600 bg-clip-text text-3xl font-bold text-transparent sm:mb-6 sm:text-4xl md:text-5xl lg:text-6xl">
            AOM Special
          </h1>

          <div className="mx-auto max-w-3xl rounded-xl border border-white/20 bg-white/80 p-4 shadow-lg backdrop-blur-sm sm:rounded-2xl sm:p-6">
            <p className="mb-3 text-sm text-gray-600 sm:mb-4 sm:text-base md:text-lg">
              Practice AOM Special questions topic-wise in exam mode
            </p>
            <p className="text-xs text-gray-500 sm:text-sm">
              Choose a topic below and attempt it with timer, palette, and answer key
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 sm:gap-6 lg:gap-8">
          {aomSpecialQuizzes.map((quiz) => {
            const isActive = pathname === quiz.href
            return (
              <div key={quiz.href}>
                <div
                  className={`flex h-full flex-col overflow-hidden rounded-xl border border-white/20 bg-white/90 shadow-lg backdrop-blur-sm transition-all duration-300 hover:shadow-2xl sm:rounded-2xl ${
                    isActive ? 'ring-2 ring-fuchsia-500 ring-offset-2' : ''
                  }`}
                >
                  <div className={`relative overflow-hidden bg-linear-to-r ${quiz.color} p-4 sm:p-6`}>
                    <div className="absolute inset-0 bg-black/5" />
                    <div className="relative z-10 flex items-start justify-between">
                      <div className="flex-1">
                        <div className="mb-2 text-3xl sm:text-4xl">{quiz.icon}</div>
                        <h3 className="mb-1 line-clamp-2 text-lg font-bold text-white sm:text-xl">
                          {quiz.title}
                        </h3>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col p-4 sm:p-6">
                    <p className="mb-4 flex-1 line-clamp-3 text-sm text-gray-600 sm:text-base">
                      {quiz.description}
                    </p>

                    <QuizAttemptFooter href={quiz.href} colorClass={quiz.color} />
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        <div className="mt-12 text-center">
          <div className="inline-block rounded-xl border border-white/20 bg-white/60 p-6 shadow-lg backdrop-blur-sm">
            <p className="text-sm text-gray-600">
              <span className="font-semibold text-fuchsia-600">{aomSpecialQuizzes.length}</span> AOM
              Special quizzes available
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AomSpecialPage
