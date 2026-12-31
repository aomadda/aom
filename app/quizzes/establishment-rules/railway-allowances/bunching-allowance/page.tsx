import RailwayAllowancesQuiz from '@/components/quizzes/RailwayAllowancesQuiz'
import { bunchingAllowance } from '@/assets/quizzes/establishment-rules/railway-allowances/bunching-allowance'

export default function Page() {
  return (
    <RailwayAllowancesQuiz
      title="Bunching Allowance"
      quizId="bunching-allowance"
      questions={bunchingAllowance.questions ?? []}
    />
  )
}
