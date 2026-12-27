'use client'

import { industrialDisputesAct1947 } from '@/assets/quizzes/establishment-rules/labour-laws-acts-rules-codes/industrial-disputes-act-1947'
import AomExamTest from '@/components/aom-tests/AomExamTest'

const QUIZ_ID = 'industrial-disputes-act-1947'
const CATEGORY_ID = 'industrial-disputes-act-1947'

export default function IndustrialDisputesAct1947Page() {
  const questions = industrialDisputesAct1947.industrialDisputesAct1947 ?? []

  return (
    <AomExamTest
      title="Industrial Disputes Act 1947"
      categoryId={CATEGORY_ID}
      quizId={QUIZ_ID}
      questions={questions}
      backHref="/quizzes/establishment-rules/labour-laws-acts-rules-codes"
      backLabel="Back to Labour Laws, Acts, Rules and Codes"
    />
  )
}
