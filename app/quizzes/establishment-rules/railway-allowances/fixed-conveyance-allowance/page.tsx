import RailwayAllowancesQuiz from '@/components/quizzes/RailwayAllowancesQuiz'
import { fixedConveyanceAllowance } from '@/assets/quizzes/establishment-rules/railway-allowances/fixed-conveyance-allowance'

export default function Page() {
  return (
    <RailwayAllowancesQuiz
      title="Fixed Conveyance Allowance"
      quizId="fixed-conveyance-allowance"
      questions={fixedConveyanceAllowance.questions ?? []}
    />
  )
}
