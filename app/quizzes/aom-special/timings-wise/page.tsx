'use client'

import { timingsWise } from '@/assets/quizzes/aom-special/timings-wise'
import AomSpecialQuizPage from '@/components/quizzes/AomSpecialQuizPage'

const QUIZ_ID = 'timings-wise'

export default function TimingsWiseQuizPage() {
  const questions = timingsWise[QUIZ_ID] ?? []

  return <AomSpecialQuizPage title="Timings Wise" quizId={QUIZ_ID} questions={questions} />
}
