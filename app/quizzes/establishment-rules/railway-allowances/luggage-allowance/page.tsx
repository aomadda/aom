import RailwayAllowancesQuiz from '@/components/quizzes/RailwayAllowancesQuiz'
import { luggageAllowance } from '@/assets/quizzes/establishment-rules/railway-allowances/luggage-allowance'

export default function Page() {
  return (
    <RailwayAllowancesQuiz
      title="Luggage Allowance"
      quizId="luggage-allowance"
      questions={luggageAllowance.questions ?? []}
    />
  )
}
