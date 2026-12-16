import Link from 'next/link'
import {
  Award,
  BookOpen,
  GraduationCap,
  Laptop,
  Scale,
  ScrollText,
  Target,
  Users,
  Gavel,
} from 'lucide-react'

const officialLanguageTopics = [
  {
    href: '/acts/official-language-act-1963/official-language-constitutional-chapters',
    title: 'Constitutional Chapters',
    icon: BookOpen,
    color: 'from-rose-500 to-orange-600',
  },
  {
    href: '/acts/official-language-act-1963/sections-of-official-language',
    title: 'Sections of Official Language Act 1963',
    icon: ScrollText,
    color: 'from-sky-500 to-indigo-600',
  },
  {
    href: '/acts/official-language-act-1963/official-language-resolution',
    title: 'Official Language Resolution',
    icon: Gavel,
    color: 'from-amber-500 to-orange-600',
  },
  {
    href: '/acts/official-language-act-1963/official-language-rules-1976',
    title: 'Official Languages Rules, 1976',
    icon: Scale,
    color: 'from-emerald-500 to-teal-600',
  },
  {
    href: '/acts/official-language-act-1963/official-language-implementation-targets-for-the-year',
    title: 'Official Language Implementation Targets for the Year',
    icon: Target,
    color: 'from-violet-500 to-fuchsia-600',
  },
  {
    href: '/acts/official-language-act-1963/official-language-hindi-learning-softwares',
    title: 'Official Language Hindi Learning Softwares',
    icon: Laptop,
    color: 'from-cyan-500 to-sky-600',
  },
  {
    href: '/acts/official-language-act-1963/official-language-committees',
    title: 'Official Language Committees',
    icon: Users,
    color: 'from-orange-500 to-amber-600',
  },
  {
    href: '/acts/official-language-act-1963/official-language-incentive-schemes',
    title: 'Official Language Incentive Schemes',
    icon: Award,
    color: 'from-fuchsia-500 to-rose-600',
  },
  {
    href: '/acts/official-language-act-1963/target-for-completion-of-hindi-training-2035',
    title: 'Target for Completion of Hindi Training 2035',
    icon: GraduationCap,
    color: 'from-teal-500 to-emerald-600',
  },
]

export const metadata = {
  title: 'Official Language Act 1963 | AOM Adda',
}

export default function OfficialLanguageAct1963Page() {
  return (
    <div className="min-h-screen bg-linear-to-br from-indigo-50 via-violet-50 to-amber-50 py-8 sm:py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 text-center sm:mb-12">
          <h1 className="mb-4 bg-linear-to-r from-indigo-600 via-violet-600 to-amber-600 bg-clip-text text-3xl font-bold text-transparent sm:mb-6 sm:text-4xl md:text-5xl lg:text-6xl">
            Official Language Act 1963
          </h1>

          <div className="mx-auto max-w-3xl rounded-xl border border-white/20 bg-white/80 p-4 shadow-lg backdrop-blur-sm sm:rounded-2xl sm:p-6">
            <p className="mb-3 text-sm text-gray-600 sm:mb-4 sm:text-base md:text-lg">Topics</p>
            <p className="text-xs text-gray-500 sm:text-sm">Choose a topic below</p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {officialLanguageTopics.map((topic, index) => {
            const Icon = topic.icon

            return (
              <div key={topic.href}>
                <div className="flex h-full flex-col overflow-hidden rounded-xl border border-white/20 bg-white/90 shadow-lg backdrop-blur-sm transition-all duration-300 hover:shadow-2xl sm:rounded-2xl">
                  <div className={`relative overflow-hidden bg-linear-to-r ${topic.color} p-4 sm:p-6`}>
                    <div className="absolute inset-0 bg-black/5" />
                    <div className="relative z-10 flex items-start justify-between gap-3">
                      <div className="flex-1">
                        <Icon className="mb-2 h-9 w-9 text-white sm:h-10 sm:w-10" strokeWidth={1.75} />
                        <h2 className="text-lg font-bold text-white sm:text-xl">{topic.title}</h2>
                      </div>
                      <span className="inline-flex h-9 min-w-9 shrink-0 items-center justify-center rounded-full bg-white/20 px-2 text-sm font-bold text-white">
                        {index + 1}
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col p-4 sm:p-6">
                    <div className="mt-auto border-t border-gray-200 pt-4">
                      <Link href={topic.href} className="inline-flex items-center text-sm font-semibold">
                        <span className={`bg-linear-to-r ${topic.color} bg-clip-text text-transparent`}>
                          Open topic
                        </span>
                        <svg className="ml-2 h-4 w-4 stroke-gray-700" fill="none" viewBox="0 0 24 24">
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M9 5l7 7-7 7"
                          />
                        </svg>
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        <div className="mt-12 text-center">
          <div className="inline-block rounded-xl border border-white/20 bg-white/60 p-6 shadow-lg backdrop-blur-sm">
            <p className="text-sm text-gray-600">
              <span className="font-semibold text-indigo-600">{officialLanguageTopics.length}</span> Official
              Language topics available
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
