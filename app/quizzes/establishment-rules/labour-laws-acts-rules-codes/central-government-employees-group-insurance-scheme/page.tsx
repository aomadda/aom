'use client'

import { centralGovernmentEmployeeGroupInsuranceScheme } from '@/assets/quizzes/establishment-rules/labour-laws-acts-rules-codes/central-government-employees-group-insurance-scheme'
import AomExamTest from '@/components/aom-tests/AomExamTest'

const QUIZ_ID = 'central-government-employees-group-insurance-scheme'
const CATEGORY_ID = 'central-government-employees-group-insurance-scheme'

export default function CentralGovernmentEmployeesGroupInsuranceSchemePage() {
  const questions =
    centralGovernmentEmployeeGroupInsuranceScheme.centralGovernmentEmployeeGroupInsuranceScheme ?? []

  return (
    <AomExamTest
      title="Central Government Employees Group Insurance Scheme (CGEGIS)"
      categoryId={CATEGORY_ID}
      quizId={QUIZ_ID}
      questions={questions}
      backHref="/quizzes/establishment-rules/labour-laws-acts-rules-codes"
      backLabel="Back to Labour Laws, Acts, Rules and Codes"
    />
  )
}
