import RailwayAllowancesQuiz from '@/components/quizzes/RailwayAllowancesQuiz'
import { compositeTransferGrant } from '@/assets/quizzes/establishment-rules/railway-allowances/composite-transfer-grant'

export default function Page() {
  return (
    <RailwayAllowancesQuiz
      title="Composite Transfer Grant"
      quizId="composite-transfer-grant"
      questions={compositeTransferGrant.questions ?? []}
    />
  )
}
