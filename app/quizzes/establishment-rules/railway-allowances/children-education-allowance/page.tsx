import RailwayAllowancesQuiz from '@/components/quizzes/RailwayAllowancesQuiz'
import { childrenEducationAllowance } from '@/assets/quizzes/establishment-rules/railway-allowances/children-education-allowance'

export default function Page() {
  return (
    <RailwayAllowancesQuiz
      title="Children Education Allowance"
      quizId="children-education-allowance"
      questions={childrenEducationAllowance.questions ?? []}
    />
  )
}
