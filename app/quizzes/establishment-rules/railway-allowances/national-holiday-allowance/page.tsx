import RailwayAllowancesQuiz from '@/components/quizzes/RailwayAllowancesQuiz'
import { nationalHolidayAllowance } from '@/assets/quizzes/establishment-rules/railway-allowances/national-holiday-allowance'

export default function Page() {
  return (
    <RailwayAllowancesQuiz
      title="National Holiday Allowance"
      quizId="national-holiday-allowance"
      questions={nationalHolidayAllowance.questions ?? []}
    />
  )
}
