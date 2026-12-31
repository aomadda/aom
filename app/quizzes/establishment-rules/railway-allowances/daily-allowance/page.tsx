import RailwayAllowancesQuiz from '@/components/quizzes/RailwayAllowancesQuiz'
import { dailyAllowance } from '@/assets/quizzes/establishment-rules/railway-allowances/daily-allowance'

export default function Page() {
  return (
    <RailwayAllowancesQuiz
      title="Daily Allowance"
      quizId="daily-allowance"
      questions={dailyAllowance.questions ?? []}
    />
  )
}
