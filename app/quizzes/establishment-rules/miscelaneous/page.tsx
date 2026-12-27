'use client'

import { miscelaneousQuizzes } from '@/assets/quizzes/establishment-rules/miscelaneous'
import AomExamTest from '@/components/aom-tests/AomExamTest'

const QUIZ_ID = 'miscelaneous'
const CATEGORY_ID = 'miscelaneous'

export default function MiscelaneousPage() {
  const questions = (miscelaneousQuizzes.quizzes['miscelaneous'] ?? []).filter(
    (q) => q.question && q.question.trim() !== '',
  )

  return (
    <AomExamTest
      title="Miscellaneous"
      categoryId={CATEGORY_ID}
      quizId={QUIZ_ID}
      questions={questions}
      backHref="/quizzes/establishment-rules"
      backLabel="Back to Establishment Rules"
    />
  )
}
