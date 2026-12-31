import RailwayAllowancesQuiz from '@/components/quizzes/RailwayAllowancesQuiz'
import { dearnessAllowance } from '@/assets/quizzes/establishment-rules/railway-allowances/dearness-allowance'

export default function Page() {
  return (
    <RailwayAllowancesQuiz
      title="Dearness Allowance"
      quizId="dearness-allowance"
      questions={dearnessAllowance.questions ?? []}
    />
  )
}
