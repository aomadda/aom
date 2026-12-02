'use client'

import { primaryUnits } from '@/assets/quizzes/financial-rules/primary-units'
import AomExamTest from '@/components/aom-tests/AomExamTest'

const QUIZ_ID = 'primary-units'
const CATEGORY_ID = 'primary-units'

export default function PrimaryUnitsPage() {
  const questions = primaryUnits.primaryUnits ?? []

  return (
    <AomExamTest
      title="Primary Units"
      categoryId={CATEGORY_ID}
      quizId={QUIZ_ID}
      questions={questions}
      backHref="/quizzes/financial-rules"
      backLabel="Back to Financial Rules"
    />
  )
}
