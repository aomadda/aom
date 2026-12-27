'use client'

import { participationOfRailwayEmployeesInManagementQuizzes } from '@/assets/quizzes/establishment-rules/participation-of-railway-employees-in-management'
import AomExamTest from '@/components/aom-tests/AomExamTest'

const QUIZ_ID = 'participation-of-railway-employees-in-management'
const CATEGORY_ID = 'participation-of-railway-employees-in-management'

export default function EstablishmentRulesQuizPage() {
  const questions =
    participationOfRailwayEmployeesInManagementQuizzes.quizzes[
      'participation-of-railway-employees-in-management'
    ] ?? []

  return (
    <AomExamTest
      title="Participation of Railway Employees in Management (PREM)"
      categoryId={CATEGORY_ID}
      quizId={QUIZ_ID}
      questions={questions}
      backHref="/quizzes/establishment-rules"
      backLabel="Back to Establishment Rules"
    />
  )
}
