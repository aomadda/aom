import RailwayAllowancesQuiz from '@/components/quizzes/RailwayAllowancesQuiz'
import { specialAllowance } from '@/assets/quizzes/establishment-rules/railway-allowances/special-allowance'

export default function Page() {
  return (
    <RailwayAllowancesQuiz
      title="Special Allowance"
      quizId="special-allowance"
      questions={specialAllowance.questions ?? []}
    />
  )
}
