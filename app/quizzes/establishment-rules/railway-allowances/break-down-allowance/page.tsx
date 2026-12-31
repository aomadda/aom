import RailwayAllowancesQuiz from '@/components/quizzes/RailwayAllowancesQuiz'
import { breakDownAllowance } from '@/assets/quizzes/establishment-rules/railway-allowances/break-down-allowance'

export default function Page() {
  return (
    <RailwayAllowancesQuiz
      title="Break Down Allowance"
      quizId="break-down-allowance"
      questions={breakDownAllowance.questions ?? []}
    />
  )
}
