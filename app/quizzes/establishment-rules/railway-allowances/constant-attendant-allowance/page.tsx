import RailwayAllowancesQuiz from '@/components/quizzes/RailwayAllowancesQuiz'
import { constantAttendantAllowance } from '@/assets/quizzes/establishment-rules/railway-allowances/constant-attendant-allowance'

export default function Page() {
  return (
    <RailwayAllowancesQuiz
      title="Constant Attendant Allowance"
      quizId="constant-attendant-allowance"
      questions={constantAttendantAllowance.questions ?? []}
    />
  )
}
