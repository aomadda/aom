'use client'

import { deputation } from '@/assets/quizzes/establishment-rules/deputation'
import AomExamTest from '@/components/aom-tests/AomExamTest'

const QUIZ_ID = 'deputation'
const CATEGORY_ID = 'deputation'

export default function DeputationQuizPage() {
  const questions = deputation.questions ?? []

  return (
    <AomExamTest
      title="Deputation"
      categoryId={CATEGORY_ID}
      quizId={QUIZ_ID}
      questions={questions}
      backHref="/quizzes/establishment-rules"
      backLabel="Back to Establishment Rules"
    />
  )
}
