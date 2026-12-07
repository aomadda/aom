'use client'

import { distanceWise } from '@/assets/quizzes/aom-special/distance-wise'
import AomSpecialQuizPage from '@/components/quizzes/AomSpecialQuizPage'

const QUIZ_ID = 'distance-wise'

export default function DistanceWiseQuizPage() {
  const questions = distanceWise[QUIZ_ID] ?? []

  return <AomSpecialQuizPage title="Distance Wise" quizId={QUIZ_ID} questions={questions} />
}
