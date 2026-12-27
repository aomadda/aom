'use client'

import Link from 'next/link'
import { useParams } from 'next/navigation'

import { indianRailwaysOperatingManualQuizzes } from '@/assets/quizzes/indian-railways-operating-manual'
import AomExamTest from '@/components/aom-tests/AomExamTest'
import { getIndianRailwaysOperatingManualQuizChapter } from '@/lib/indian-railways-operating-manual-quiz-chapters'

export default function IndianRailwaysOperatingManualChapterQuizPage() {
  const params = useParams<{ slug: string }>()
  const slug = typeof params.slug === 'string' ? params.slug : ''
  const chapter = getIndianRailwaysOperatingManualQuizChapter(slug)

  if (!chapter) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-linear-to-br from-sky-50 via-blue-50 to-indigo-50 px-4">
        <div className="rounded-2xl bg-white p-8 text-center shadow-xl">
          <h1 className="mb-2 text-xl font-bold text-gray-800">Chapter not found</h1>
          <p className="mb-6 text-gray-600">This Indian Railways Operating Manual quiz does not exist.</p>
          <Link
            href="/quizzes/indian-railways-operating-manual"
            className="inline-flex rounded-full bg-linear-to-r from-sky-600 to-indigo-600 px-6 py-2.5 font-medium text-white"
          >
            Back to Indian Railways Operating Manual
          </Link>
        </div>
      </div>
    )
  }

  const questions =
    indianRailwaysOperatingManualQuizzes.quizzes[
      chapter.quizId as keyof typeof indianRailwaysOperatingManualQuizzes.quizzes
    ] ?? []

  return (
    <AomExamTest
      title={chapter.title}
      categoryId="indian-railways-operating-manual"
      quizId={chapter.quizId}
      questions={questions}
      backHref="/quizzes/indian-railways-operating-manual"
      backLabel="Back to Indian Railways Operating Manual"
    />
  )
}
