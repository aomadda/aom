'use client'

import { authorityForms } from '@/assets/quizzes/aom-special/authority-forms'
import AomSpecialQuizPage from '@/components/quizzes/AomSpecialQuizPage'

const QUIZ_ID = 'authority-forms'

export default function AuthorityFormsQuizPage() {
  const questions = authorityForms[QUIZ_ID] ?? []

  return <AomSpecialQuizPage title="Authority Forms" quizId={QUIZ_ID} questions={questions} />
}
