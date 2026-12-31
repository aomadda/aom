import RailwayAllowancesQuiz from '@/components/quizzes/RailwayAllowancesQuiz'
import { overTimeAllowance } from '@/assets/quizzes/establishment-rules/railway-allowances/over-time-allowance'

export default function Page() {
  return (
    <RailwayAllowancesQuiz
      title="Over Time Allowance"
      quizId="over-time-allowance"
      questions={overTimeAllowance.questions ?? []}
    />
  )
}
