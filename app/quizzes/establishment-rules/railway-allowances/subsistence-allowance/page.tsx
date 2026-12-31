import RailwayAllowancesQuiz from '@/components/quizzes/RailwayAllowancesQuiz'
import { subsistenceAllowance } from '@/assets/quizzes/establishment-rules/railway-allowances/subsistence-allowance'

export default function Page() {
  return (
    <RailwayAllowancesQuiz
      title="Subsistence Allowance"
      quizId="subsistence-allowance"
      questions={subsistenceAllowance.questions ?? []}
    />
  )
}
