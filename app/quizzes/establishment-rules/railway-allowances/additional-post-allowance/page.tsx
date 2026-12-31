import RailwayAllowancesQuiz from '@/components/quizzes/RailwayAllowancesQuiz'
import { additionalPostAllowance } from '@/assets/quizzes/establishment-rules/railway-allowances/additional-post-allowance'

export default function Page() {
  return (
    <RailwayAllowancesQuiz
      title="Additional Post Allowance"
      quizId="additional-post-allowance"
      questions={additionalPostAllowance.questions ?? []}
    />
  )
}
