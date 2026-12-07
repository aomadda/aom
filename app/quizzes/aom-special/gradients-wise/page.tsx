'use client'

import { gradientsWise } from '@/assets/quizzes/aom-special/gradients-wise'
import AomSpecialQuizPage from '@/components/quizzes/AomSpecialQuizPage'

const QUIZ_ID = 'gradients-wise'

export default function GradientsWiseQuizPage() {
  const questions = gradientsWise[QUIZ_ID] ?? []

  return <AomSpecialQuizPage title="Gradients Wise" quizId={QUIZ_ID} questions={questions} />
}