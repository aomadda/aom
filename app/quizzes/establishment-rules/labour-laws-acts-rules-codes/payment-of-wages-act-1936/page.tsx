'use client'

import { paymentOfWagesAct1936 } from '@/assets/quizzes/establishment-rules/labour-laws-acts-rules-codes/payment-of-wages-act-1936'
import AomExamTest from '@/components/aom-tests/AomExamTest'

const QUIZ_ID = 'payment-of-wages-act-1936'
const CATEGORY_ID = 'payment-of-wages-act-1936'

export default function PaymentOfWagesAct1936Page() {
  const questions = paymentOfWagesAct1936 ?? []

  return (
    <AomExamTest
      title="Payment of Wages Act 1936"
      categoryId={CATEGORY_ID}
      quizId={QUIZ_ID}
      questions={questions}
      backHref="/quizzes/establishment-rules/labour-laws-acts-rules-codes"
      backLabel="Back to Labour Laws, Acts, Rules and Codes"
    />
  )
}
