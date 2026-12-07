'use client'

import { authorizationPermissions } from '@/assets/quizzes/aom-special/authorization-permissions'
import AomSpecialQuizPage from '@/components/quizzes/AomSpecialQuizPage'

const QUIZ_ID = 'authorization-permissions'

export default function AuthorizationPermissionsQuizPage() {
  const questions = authorizationPermissions[QUIZ_ID] ?? []

  return (
    <AomSpecialQuizPage title="Authorization Permissions" quizId={QUIZ_ID} questions={questions} />
  )
}
