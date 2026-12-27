'use client'

import { factoriesAct1948 } from '@/assets/quizzes/establishment-rules/labour-laws-acts-rules-codes/factories-act-1948'
import AomExamTest from '@/components/aom-tests/AomExamTest'

const QUIZ_ID = 'factories-act-1948'
const CATEGORY_ID = 'factories-act-1948'

export default function FactoriesAct1948Page() {
  const questions = factoriesAct1948.factoriesAct1948 ?? []

  return (
    <AomExamTest
      title="Factories Act 1948"
      categoryId={CATEGORY_ID}
      quizId={QUIZ_ID}
      questions={questions}
      backHref="/quizzes/establishment-rules/labour-laws-acts-rules-codes"
      backLabel="Back to Labour Laws, Acts, Rules and Codes"
    />
  )
}
