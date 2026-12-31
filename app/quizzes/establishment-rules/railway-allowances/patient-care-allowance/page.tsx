import RailwayAllowancesQuiz from '@/components/quizzes/RailwayAllowancesQuiz'
import { patientCareAllowance } from '@/assets/quizzes/establishment-rules/railway-allowances/patient-care-allowance'

export default function Page() {
  return (
    <RailwayAllowancesQuiz
      title="Patient Care Allowance"
      quizId="patient-care-allowance"
      questions={patientCareAllowance.questions ?? []}
    />
  )
}
