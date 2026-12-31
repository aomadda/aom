import RailwayAllowancesQuiz from '@/components/quizzes/RailwayAllowancesQuiz'
import { transportAllowance } from '@/assets/quizzes/establishment-rules/railway-allowances/transport-allowance'

export default function Page() {
  return (
    <RailwayAllowancesQuiz
      title="Transport Allowance"
      quizId="transport-allowance"
      questions={transportAllowance.questions ?? []}
    />
  )
}
