import RailwayAllowancesQuiz from '@/components/quizzes/RailwayAllowancesQuiz'
import { houseRentAllowance } from '@/assets/quizzes/establishment-rules/railway-allowances/house-rent-allowance'

export default function Page() {
  return (
    <RailwayAllowancesQuiz
      title="House Rent Allowance"
      quizId="house-rent-allowance"
      questions={houseRentAllowance.questions ?? []}
    />
  )
}
