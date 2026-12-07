'use client'

import { railwayItApplications } from '@/assets/quizzes/railway-it-applications'
import AomExamTest from '@/components/aom-tests/AomExamTest'
import type { AomExamQuestion } from '@/lib/aom-exam'

const QUIZ_ID = 'railway-it-applications'

export default function RailwayItApplicationsQuizPage() {
  const questions = railwayItApplications[QUIZ_ID] as AomExamQuestion[]

  return (
    <AomExamTest
      title="Railway IT Applications"
      categoryId="railway-it-applications"
      quizId={QUIZ_ID}
      questions={questions}
      backHref="/quizzes"
      backLabel="Back to Quizzes"
    />
  )
}
