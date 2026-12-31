import RailwayAllowancesQuiz from '@/components/quizzes/RailwayAllowancesQuiz'
import { fixedMedicalAllowance } from '@/assets/quizzes/establishment-rules/railway-allowances/fixed-medical-allowance'

export default function Page() {
  return (
    <RailwayAllowancesQuiz
      title="Fixed Medical Allowance"
      quizId="fixed-medical-allowance"
      questions={fixedMedicalAllowance.questions ?? []}
    />
  )
}
