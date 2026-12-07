'use client'

import { numbersWise } from '@/assets/quizzes/aom-special/numbers-wise'
import AomSpecialQuizPage from '@/components/quizzes/AomSpecialQuizPage'

const QUIZ_ID = 'numbers-wise'

export default function NumbersWiseQuizPage() {
  const questions = numbersWise[QUIZ_ID] ?? []

  return <AomSpecialQuizPage title="Numbers Wise" quizId={QUIZ_ID} questions={questions} />
}
