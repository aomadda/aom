import RailwayAllowancesQuiz from '@/components/quizzes/RailwayAllowancesQuiz'
import { nonPracticingAllowance } from '@/assets/quizzes/establishment-rules/railway-allowances/non-practicing-allowance'

export default function Page() {
  return (
    <RailwayAllowancesQuiz
      title="Non Practicing Allowance"
      quizId="non-practicing-allowance"
      questions={nonPracticingAllowance.questions ?? []}
    />
  )
}
