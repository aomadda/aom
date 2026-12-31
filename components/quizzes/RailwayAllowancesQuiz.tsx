'use client'

import AomExamTest from '@/components/aom-tests/AomExamTest'
import { toAomExamQuestions, type AomExamQuestionInput } from '@/lib/aom-exam'

export default function RailwayAllowancesQuiz({
  title,
  quizId,
  questions,
}: {
  title: string
  quizId: string
  questions: readonly AomExamQuestionInput[]
}) {
  return (
    <AomExamTest
      title={title}
      categoryId="railway-allowances"
      quizId={quizId}
      questions={toAomExamQuestions(questions)}
      backHref="/quizzes/establishment-rules/railway-allowances"
      backLabel="Back to Railway Allowances"
    />
  )
}
