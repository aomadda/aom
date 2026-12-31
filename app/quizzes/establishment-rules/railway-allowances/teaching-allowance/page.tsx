import RailwayAllowancesQuiz from '@/components/quizzes/RailwayAllowancesQuiz'
import { teachingAllowance } from '@/assets/quizzes/establishment-rules/railway-allowances/teaching-allowance'

export default function Page() {
  return (
    <RailwayAllowancesQuiz
      title="Teaching Allowance"
      quizId="teaching-allowance"
      questions={teachingAllowance.questions ?? []}
    />
  )
}
