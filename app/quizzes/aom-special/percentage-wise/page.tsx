'use client'

import { percentageWise } from '@/assets/quizzes/aom-special/percentage-wise'
import AomSpecialQuizPage from '@/components/quizzes/AomSpecialQuizPage'

const QUIZ_ID = 'percentage-wise'

export default function PercentageWiseQuizPage() {
  const questions = percentageWise[QUIZ_ID] ?? []

  return <AomSpecialQuizPage title="Percentage Wise" quizId={QUIZ_ID} questions={questions} />
}
