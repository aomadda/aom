'use client'

import { yearsWise } from '@/assets/quizzes/aom-special/years-wise'
import AomSpecialQuizPage from '@/components/quizzes/AomSpecialQuizPage'

const QUIZ_ID = 'years-wise'

export default function YearsWiseQuizPage() {
  const questions = yearsWise[QUIZ_ID] ?? []

  return <AomSpecialQuizPage title="Years Wise" quizId={QUIZ_ID} questions={questions} />
}
