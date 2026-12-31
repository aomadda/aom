import RailwayAllowancesQuiz from '@/components/quizzes/RailwayAllowancesQuiz'
import { travellingAllowance } from '@/assets/quizzes/establishment-rules/railway-allowances/travelling-allowance'

export default function Page() {
  return (
    <RailwayAllowancesQuiz
      title="Travelling Allowance"
      quizId="travelling-allowance"
      questions={travellingAllowance.questions ?? []}
    />
  )
}
