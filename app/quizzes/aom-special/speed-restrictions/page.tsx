'use client'

import { speedRestrictions } from '@/assets/quizzes/aom-special/speed-restrictions'
import AomSpecialQuizPage from '@/components/quizzes/AomSpecialQuizPage'

const QUIZ_ID = 'speed-restrictions'

export default function SpeedRestrictionsQuizPage() {
  const questions = speedRestrictions[QUIZ_ID] ?? []

  return <AomSpecialQuizPage title="Speed Restrictions" quizId={QUIZ_ID} questions={questions} />
}
