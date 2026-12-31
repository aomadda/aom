import RailwayAllowancesQuiz from '@/components/quizzes/RailwayAllowancesQuiz'
import { hostelSubsidyAllowance } from '@/assets/quizzes/establishment-rules/railway-allowances/hostel-subsidy-allowance'

export default function Page() {
  return (
    <RailwayAllowancesQuiz
      title="Hostel Subsidy Allowance"
      quizId="hostel-subisidy-allowance"
      questions={hostelSubsidyAllowance.questions ?? []}
    />
  )
}
