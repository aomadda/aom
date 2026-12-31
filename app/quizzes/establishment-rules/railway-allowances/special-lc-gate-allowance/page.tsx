import RailwayAllowancesQuiz from '@/components/quizzes/RailwayAllowancesQuiz'
import { specialLcGateAllowance } from '@/assets/quizzes/establishment-rules/railway-allowances/special-lc-gate-allowance'

export default function Page() {
  return (
    <RailwayAllowancesQuiz
      title="Special LC Gate Allowance"
      quizId="special-lc-gate-allowance"
      questions={specialLcGateAllowance.questions ?? []}
    />
  )
}
