import RailwayAllowancesQuiz from '@/components/quizzes/RailwayAllowancesQuiz'
import { houseBuildingAllowance } from '@/assets/quizzes/establishment-rules/railway-allowances/house-building-allowance'

export default function Page() {
  return (
    <RailwayAllowancesQuiz
      title="House Building Allowance"
      quizId="house-building-allowance"
      questions={houseBuildingAllowance.questions ?? []}
    />
  )
}
