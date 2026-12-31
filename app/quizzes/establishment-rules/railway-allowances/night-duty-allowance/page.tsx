import RailwayAllowancesQuiz from '@/components/quizzes/RailwayAllowancesQuiz'
import { nightDutyAllowance } from '@/assets/quizzes/establishment-rules/railway-allowances/night-duty-allowance'

export default function Page() {
  return (
    <RailwayAllowancesQuiz
      title="Night Duty Allowance"
      quizId="night-duty-allowance"
      questions={nightDutyAllowance.questions ?? []}
    />
  )
}
