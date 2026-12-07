'use client'

import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import {
  Check,
  ChevronDown,
  ChevronRight,
  Clock,
  Trash2,
} from 'lucide-react'

import { formatExplanation, splitExplanationSentences } from '@/lib/format-explanation'
import { getNextQuiz } from '@/lib/next-quiz'
import { scopedQuizStorageKey } from '@/lib/quiz-browser-storage'
import {
  bindQuizSessionFlush,
  clearLocalQuizSession,
  clearServerQuizSession,
  fetchServerQuizSessions,
  persistQuizSession,
  readLocalQuizSession,
  type ClientQuizSession,
} from '@/lib/quiz-session-client'
import { getTimestamp } from '@/lib/timestamp'
import {
  type AomExamQuestion,
  type AomQuestionStatus,
  AOM_EXAM_NEGATIVE_MARK,
  AOM_EXAM_POSITIVE_MARK,
  AOM_EXAM_SECONDS_PER_QUESTION,
  formatExamMarks,
  formatExamTimer,
  getExamDurationSeconds,
  getQuestionStatus,
  scoreExam,
} from '@/lib/aom-exam'

type ExamSession = ClientQuizSession & {
  visited?: boolean[]
  markedForReview?: boolean[]
}

type StoredResult = {
  answers: (number | null)[]
}

export type AomExamPaperSection = {
  id: string
  title: string
  startIndex: number
  count: number
  attemptLimit?: number
}

type AomExamTestProps = {
  title: string
  categoryId: string
  quizId: string
  questions: AomExamQuestion[]
  sections?: AomExamPaperSection[]
  sectionNoun?: string
  backHref: string
  backLabel: string
  eyebrow?: string | null
}

const STATUS_STYLES: Record<AomQuestionStatus, string> = {
  'not-visited': 'bg-slate-200 text-slate-700',
  'not-answered': 'bg-red-500 text-white',
  answered: 'bg-emerald-500 text-white',
  review: 'bg-violet-600 text-white',
  'answered-review': 'bg-violet-600 text-white',
}

const LEGEND: { status: AomQuestionStatus; label: string }[] = [
  { status: 'not-visited', label: 'You have not visited the question yet' },
  { status: 'not-answered', label: 'You have not answered the question' },
  { status: 'answered', label: 'You have answered the question' },
  {
    status: 'review',
    label: 'You have NOT answered the question but have marked the question for review',
  },
  {
    status: 'answered-review',
    label: 'You have answered the question but marked it for review',
  },
]

function boolArray(length: number, fill = false, source?: boolean[]) {
  return Array.from({ length }, (_, index) => Boolean(source?.[index] ?? fill))
}

function answerArray(length: number, source?: (number | null)[]) {
  return Array.from({ length }, (_, index) => {
    const value = source?.[index]
    return typeof value === 'number' ? value : null
  })
}

function getSectionForIndex(sections: AomExamPaperSection[], index: number) {
  return (
    sections.find(
      (section) => index >= section.startIndex && index < section.startIndex + section.count,
    ) ?? sections[0]
  )
}

function countSectionAnswers(section: AomExamPaperSection, answers: (number | null)[]) {
  let answered = 0
  for (let offset = 0; offset < section.count; offset += 1) {
    if (answers[section.startIndex + offset] != null) answered += 1
  }
  return answered
}

function isAttemptBlocked(
  section: AomExamPaperSection,
  questionIndex: number,
  answers: (number | null)[],
) {
  if (section.attemptLimit == null) return false
  if (answers[questionIndex] != null) return false
  return countSectionAnswers(section, answers) >= section.attemptLimit
}

function collapseQuestionText(value: string) {
  return value.replace(/\s+/g, ' ').trim()
}

function splitStatementQuestion(raw: string) {
  const match = raw.match(
    /^([\s\S]*?)(?:^|\s)\([Aa]\)\s+([\s\S]*?)(?:^|\s)\([Bb]\)\s+([\s\S]*)$/,
  )
  if (!match) return null

  const lead = collapseQuestionText(match[1])
  const statementA = collapseQuestionText(match[2])
  let statementB = match[3]
  let tail = ''
  const tailMatch = statementB.match(/^([\s\S]*?[.])\s+(Provided\b[\s\S]*)$/i)
  if (tailMatch) {
    statementB = tailMatch[1]
    tail = collapseQuestionText(tailMatch[2])
  }
  statementB = collapseQuestionText(statementB)
  if (!statementA || !statementB) return null

  return {
    lead,
    statements: [
      { label: 'A', text: statementA },
      { label: 'B', text: statementB },
    ],
    tail,
  }
}

function StatementCards({
  parts,
  tone,
}: {
  parts: NonNullable<ReturnType<typeof splitStatementQuestion>>
  tone: 'exam' | 'answer'
}) {
  const onAnswer = tone === 'answer'
  return (
    <>
      <ul className="space-y-3">
        {parts.statements.map((statement) => (
          <li key={statement.label} className="flex items-start gap-3">
            <span
              className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-xs font-bold text-white ${
                onAnswer ? 'bg-white/10' : 'bg-indigo-600'
              }`}
            >
              {statement.label}
            </span>
            <p
              className={`min-w-0 text-sm leading-relaxed sm:text-base ${
                onAnswer ? 'text-slate-200' : 'text-slate-800'
              }`}
            >
              {statement.text}
            </p>
          </li>
        ))}
      </ul>
      {parts.tail ? (
        <p
          className={`mt-3 text-sm leading-relaxed ${onAnswer ? 'text-slate-300' : 'text-slate-700'}`}
        >
          {parts.tail}
        </p>
      ) : null}
    </>
  )
}

function ExamQuestionPrompt({ number, question }: { number: number; question: string }) {
  const parts = splitStatementQuestion(question)
  if (!parts) {
    return (
      <h2 className="mb-5 text-base leading-relaxed font-semibold text-slate-900 sm:text-lg">
        {number}. {question}
      </h2>
    )
  }

  return (
    <div className="mb-5">
      <h2 className="text-base leading-relaxed font-semibold text-slate-900 sm:text-lg">
        {number}.{parts.lead ? ` ${parts.lead}` : null}
      </h2>
      <div className="mt-4">
        <StatementCards parts={parts} tone="exam" />
      </div>
    </div>
  )
}

function AnswerQuestionBody({ question }: { question: string }) {
  const parts = splitStatementQuestion(question)
  if (!parts) {
    return <p className="mb-4 text-sm leading-relaxed text-slate-300 sm:text-base">{question}</p>
  }

  return (
    <div className="mb-4">
      {parts.lead ? (
        <p className="mb-4 text-sm leading-relaxed text-slate-200 sm:text-base">{parts.lead}</p>
      ) : null}
      <StatementCards parts={parts} tone="answer" />
    </div>
  )
}

function ExplanationSentences({ text, className }: { text: string; className: string }) {
  const sentences = splitExplanationSentences(text)
  if (sentences.length < 2) {
    return <p className={className}>{text}</p>
  }

  return (
    <div className="space-y-2">
      {sentences.map((sentence, index) => (
        <p key={index} className={`border-l-2 border-sky-400/70 pl-3 ${className}`}>
          {sentence}
        </p>
      ))}
    </div>
  )
}

function ExplanationBody({ text }: { text: string }) {
  const formatted = formatExplanation(text)

  if (formatted.kind === 'list') {
    return (
      <div className="mt-2">
        {formatted.lead ? (
          <ExplanationSentences text={formatted.lead} className="text-sm leading-relaxed text-sky-100" />
        ) : null}
        <ul className={`space-y-2 ${formatted.lead ? 'mt-3' : ''}`}>
          {formatted.items.map((item, index) => (
            <li
              key={`${item.label}-${index}`}
              className="flex items-start gap-3 rounded-xl border border-sky-400/30 bg-slate-950/35 px-3 py-2.5"
            >
              <span className="mt-0.5 flex h-7 min-w-7 shrink-0 items-center justify-center rounded-lg bg-sky-500 px-1.5 text-xs font-bold text-white">
                {item.label}
              </span>
              <div className="min-w-0">
                <ExplanationSentences
                  text={item.text}
                  className="text-sm leading-relaxed text-sky-50"
                />
              </div>
            </li>
          ))}
        </ul>
      </div>
    )
  }

  if (formatted.kind === 'sentences') {
    return (
      <div className="mt-2">
        <ExplanationSentences text={text} className="text-sm leading-relaxed text-sky-100" />
      </div>
    )
  }

  return <p className="mt-1 text-sm leading-relaxed text-sky-100">{formatted.text}</p>
}

function StatusSwatch({ status }: { status: AomQuestionStatus }) {
  return (
    <span
      className={`relative inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md text-[10px] font-bold ${STATUS_STYLES[status]}`}
    >
      {status === 'answered-review' ? <Check className="h-5 w-5 stroke-[2.5] text-emerald-300" /> : null}
    </span>
  )
}

function ExamToolsPanel({
  hasPaperNav,
  activeSection,
  currentQuestion,
  userAnswers,
  visited,
  markedForReview,
  counts,
  onOpenQuestion,
}: {
  hasPaperNav: boolean
  activeSection: AomExamPaperSection
  currentQuestion: number
  userAnswers: (number | null)[]
  visited: boolean[]
  markedForReview: boolean[]
  counts: {
    answered: number
    notAnswered: number
    notVisited: number
    review: number
  }
  onOpenQuestion: (index: number) => void
}) {
  return (
    <div className="space-y-4">
      <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
        <h3 className="text-sm font-bold text-slate-800">Question palette</h3>
        {hasPaperNav ? (
          <p className="mb-3 mt-1 text-xs text-slate-500">{activeSection.title}</p>
        ) : (
          <div className="mb-3" />
        )}
        <div className="grid grid-cols-5 gap-2 sm:grid-cols-6 lg:grid-cols-5">
          {Array.from({ length: activeSection.count }, (_, localIndex) => {
            const index = activeSection.startIndex + localIndex
            const status = getQuestionStatus(
              visited[index],
              userAnswers[index] !== null,
              markedForReview[index],
            )
            const locked = isAttemptBlocked(activeSection, index, userAnswers)
            return (
              <button
                key={index}
                type="button"
                onClick={() => onOpenQuestion(index)}
                title={locked ? 'Attempt limit reached' : undefined}
                aria-disabled={locked || undefined}
                className={`relative flex h-11 items-center justify-center rounded-lg text-sm font-bold ${STATUS_STYLES[status]} ${
                  locked ? 'cursor-not-allowed opacity-40' : ''
                } ${
                  currentQuestion === index ? 'ring-2 ring-indigo-600 ring-offset-2 ring-offset-white' : ''
                }`}
                aria-label={`Question ${localIndex + 1}, ${locked ? 'attempt limit reached' : status}`}
              >
                {localIndex + 1}
                {status === 'answered-review' ? (
                  <span className="absolute -right-1 -bottom-1 flex h-6 w-6 items-center justify-center rounded-full bg-emerald-500 text-white shadow-md ring-2 ring-white">
                    <Check className="h-4 w-4 stroke-3" />
                  </span>
                ) : null}
              </button>
            )
          })}
        </div>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
        <h3 className="mb-3 text-sm font-bold text-slate-800">Status legend</h3>
        <div className="space-y-2.5">
          {LEGEND.map((item) => (
            <div key={item.status} className="flex items-start gap-3 text-xs text-slate-700 sm:text-sm">
              <StatusSwatch status={item.status} />
              <p>{item.label}</p>
            </div>
          ))}
        </div>
        <div className="mt-4 grid grid-cols-2 gap-2 text-xs text-slate-600">
          <p>Answered: {counts.answered}</p>
          <p>Not answered: {counts.notAnswered}</p>
          <p>Not visited: {counts.notVisited}</p>
          <p>Marked for review: {counts.review}</p>
        </div>
        {hasPaperNav ? <p className="mt-3 text-xs text-slate-500">Counts are for the full test.</p> : null}
      </div>
    </div>
  )
}

export default function AomExamTest({
  title,
  categoryId,
  quizId,
  questions,
  sections,
  sectionNoun = 'paper',
  backHref,
  backLabel,
  eyebrow,
}: AomExamTestProps) {
  const router = useRouter()
  const pathname = usePathname()
  const resolvedEyebrow =
    eyebrow !== undefined ? eyebrow : pathname.startsWith('/quizzes') ? null : 'AOM Tests'
  const resultsKey = `${categoryId}_${quizId}_results`
  const sessionKey = `${categoryId}_${quizId}_session`

  const startedAtRef = useRef(0)
  const endsAtRef = useRef(0)
  const finishedRef = useRef(false)
  const answersRef = useRef<(number | null)[]>([])
  const visitedRef = useRef<boolean[]>([])
  const reviewRef = useRef<boolean[]>([])
  const currentQuestionRef = useRef(0)
  const restoredRef = useRef(false)

  const [phase, setPhase] = useState<'loading' | 'instructions' | 'exam' | 'results' | 'answer-key'>('loading')
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [userAnswers, setUserAnswers] = useState<(number | null)[]>(() =>
    new Array(questions.length).fill(null),
  )
  const [visited, setVisited] = useState<boolean[]>(() => boolArray(questions.length))
  const [markedForReview, setMarkedForReview] = useState<boolean[]>(() =>
    boolArray(questions.length),
  )
  const attemptableCount =
    sections &&
    sections.length > 0 &&
    sections.every((section) => typeof section.attemptLimit === 'number')
      ? sections.reduce((sum, section) => sum + (section.attemptLimit ?? 0), 0)
      : questions.length
  const [timeLeft, setTimeLeft] = useState(() => getExamDurationSeconds(attemptableCount || 1))
  const [acceptedRules, setAcceptedRules] = useState(false)
  const [showSubmitConfirm, setShowSubmitConfirm] = useState(false)
  const [sectionMenuOpen, setSectionMenuOpen] = useState(false)
  const [examToolsOpen, setExamToolsOpen] = useState(false)
  const [completed, setCompleted] = useState(false)
  const [hasResume, setHasResume] = useState(false)

  const durationSeconds = getExamDurationSeconds(attemptableCount || 1)
  const durationMinutes = Math.ceil(durationSeconds / 60)
  const paperSections = useMemo<AomExamPaperSection[]>(() => {
    if (sections && sections.length > 0) return sections
    return [{ id: 'paper', title, startIndex: 0, count: questions.length }]
  }, [questions.length, sections, title])
  const hasPaperNav = Boolean(sections && sections.length > 1)
  const compactSectionNav = hasPaperNav && paperSections.length > 4
  const sectionNounPlural = `${sectionNoun}s`
  const sectionsHeading = `${sectionNounPlural.charAt(0).toUpperCase()}${sectionNounPlural.slice(1)} in this test`
  const sectionCursorRef = useRef<Record<string, number>>({})

  useEffect(() => {
    answersRef.current = userAnswers
  }, [userAnswers])

  useEffect(() => {
    visitedRef.current = visited
  }, [visited])

  useEffect(() => {
    reviewRef.current = markedForReview
  }, [markedForReview])

  useEffect(() => {
    currentQuestionRef.current = currentQuestion
    const section = getSectionForIndex(paperSections, currentQuestion)
    if (section) sectionCursorRef.current[section.id] = currentQuestion
  }, [currentQuestion, paperSections])

  const saveSession = useCallback(() => {
    if (questions.length === 0 || finishedRef.current || !endsAtRef.current) return
    void persistQuizSession({
      storageKey: sessionKey,
      categoryId,
      quizId,
      session: {
        quizId,
        currentQuestion: currentQuestionRef.current,
        userAnswers: answersRef.current,
        endsAt: endsAtRef.current,
        startedAt: startedAtRef.current,
        visited: visitedRef.current,
        markedForReview: reviewRef.current,
      } as ExamSession,
    })
  }, [categoryId, quizId, questions.length, sessionKey])

  const clearSession = useCallback(() => {
    clearLocalQuizSession(sessionKey)
    void clearServerQuizSession(categoryId, quizId)
  }, [categoryId, quizId, sessionKey])

  const applySession = useCallback(
    (session: ExamSession) => {
      if (session.userAnswers.length !== questions.length) return false
      const remaining = Math.max(0, Math.floor((session.endsAt - Date.now()) / 1000))
      if (remaining <= 0) return false

      const nextVisited = boolArray(questions.length, false, session.visited)
      nextVisited[Math.min(session.currentQuestion, questions.length - 1)] = true
      session.userAnswers.forEach((answer, index) => {
        if (answer !== null) nextVisited[index] = true
      })

      finishedRef.current = false
      startedAtRef.current = session.startedAt
      endsAtRef.current = session.endsAt
      setCurrentQuestion(Math.min(Math.max(0, session.currentQuestion), questions.length - 1))
      setUserAnswers(answerArray(questions.length, session.userAnswers))
      setVisited(nextVisited)
      setMarkedForReview(boolArray(questions.length, false, session.markedForReview))
      setTimeLeft(remaining)
      setHasResume(true)
      return true
    },
    [questions.length],
  )

  useEffect(() => {
    if (phase !== 'exam') return
    return () => {
      saveSession()
    }
  }, [phase, saveSession])

  const startExam = useCallback(
    (resume: boolean) => {
      if (questions.length === 0) return
      finishedRef.current = false

      if (resume && endsAtRef.current > Date.now()) {
        setVisited((prev) => {
          const next = [...prev]
          next[currentQuestion] = true
          return next
        })
        setPhase('exam')
        return
      }

      const startedAt = getTimestamp()
      const endsAt = Date.now() + durationSeconds * 1000
      const nextVisited = boolArray(questions.length)
      nextVisited[0] = true
      const nextAnswers = answerArray(questions.length)
      const nextReview = boolArray(questions.length)

      startedAtRef.current = startedAt
      endsAtRef.current = endsAt
      setCurrentQuestion(0)
      setUserAnswers(nextAnswers)
      setVisited(nextVisited)
      setMarkedForReview(nextReview)
      setTimeLeft(durationSeconds)
      setHasResume(true)
      setPhase('exam')
      void persistQuizSession({
        storageKey: sessionKey,
        categoryId,
        quizId,
        session: {
          quizId,
          currentQuestion: 0,
          userAnswers: nextAnswers,
          endsAt,
          startedAt,
          visited: nextVisited,
          markedForReview: nextReview,
        } as ExamSession,
      })
    },
    [categoryId, currentQuestion, durationSeconds, questions.length, quizId, sessionKey],
  )

  const finishExam = useCallback(
    (answers: (number | null)[]) => {
      if (finishedRef.current || questions.length === 0) return
      finishedRef.current = true
      setShowSubmitConfirm(false)
      setHasResume(false)
      setCompleted(true)
      setPhase('results')
      clearSession()

      try {
        window.localStorage.setItem(
          scopedQuizStorageKey(resultsKey),
          JSON.stringify({ answers } satisfies StoredResult),
        )
      } catch {
        // ignore storage failures
      }

      const { correct, marks, maxMarks, percentage } = scoreExam(questions, answers)
      void fetch('/api/progress', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          categoryId,
          quizId,
          quizTitle: title,
          score: percentage,
          totalQuestions: questions.length,
          correctAnswers: correct,
          studyTime: Math.round((getTimestamp() - startedAtRef.current) / 1000 / 60),
          marks,
          maxMarks,
        }),
      }).catch(() => {})
    },
    [categoryId, clearSession, questions, quizId, resultsKey, title],
  )

  useEffect(() => {
    if (restoredRef.current) return
    restoredRef.current = true

    const params = new URLSearchParams(window.location.search)
    const reattempt = params.get('reattempt') === '1'
    if (reattempt) {
      try {
        window.localStorage.removeItem(scopedQuizStorageKey(resultsKey))
      } catch {
        // ignore storage failures
      }
      clearSession()
      params.delete('reattempt')
      const nextSearch = params.toString()
      window.history.replaceState(null, '', `${window.location.pathname}${nextSearch ? `?${nextSearch}` : ''}`)
    }
    const viewResult = !reattempt && params.get('view') === 'result'
    const viewAnswerKey = !reattempt && params.get('view') === 'answer-key'

    ;(async () => {
      if (viewAnswerKey) {
        try {
          const raw = window.localStorage.getItem(scopedQuizStorageKey(resultsKey))
          const parsed = raw ? (JSON.parse(raw) as StoredResult) : null
          if (parsed?.answers?.length === questions.length) {
            setUserAnswers(answerArray(questions.length, parsed.answers))
          }
        } catch {
          // show the key even if stored answers cannot be read
        }
        setCompleted(true)
        finishedRef.current = true
        setPhase('answer-key')
        return
      }

      if (reattempt) {
        setCompleted(false)
        setHasResume(false)
        setPhase('instructions')
        return
      }

      if (viewResult) {
        try {
          const raw = window.localStorage.getItem(scopedQuizStorageKey(resultsKey))
          const parsed = raw ? (JSON.parse(raw) as StoredResult) : null
          if (parsed?.answers?.length === questions.length) {
            setUserAnswers(answerArray(questions.length, parsed.answers))
            setCompleted(true)
            finishedRef.current = true
            setPhase('results')
            return
          }
        } catch {
          // fall through to the normal restore path
        }
      }

      let alreadyDone = false
      try {
        const response = await fetch('/api/progress')
        if (response.ok) {
          const data = (await response.json()) as {
            recentActivity?: { categoryId: string; quizId: string }[]
          }
          alreadyDone = Boolean(
            data.recentActivity?.some(
              (row) => row.categoryId === categoryId && row.quizId === quizId,
            ),
          )
          if (alreadyDone) setCompleted(true)
        }
      } catch {
        // keep going even if progress is unavailable
      }

      const local = readLocalQuizSession(sessionKey) as ExamSession | null
      const { session: serverSession } = await fetchServerQuizSessions(categoryId, quizId)
      const candidates = [local, serverSession].filter(
        (row): row is ExamSession =>
          Array.isArray(row?.userAnswers) && row.userAnswers.length === questions.length,
      )
      const liveSession = candidates.find((row) => row.endsAt > Date.now())
      const expiredSession = liveSession ? null : candidates[0]

      let hasStoredResult = false
      try {
        const raw = window.localStorage.getItem(scopedQuizStorageKey(resultsKey))
        const parsed = raw ? (JSON.parse(raw) as StoredResult) : null
        hasStoredResult = Boolean(parsed?.answers?.length === questions.length)
      } catch {
        hasStoredResult = false
      }
      if (hasStoredResult) {
        alreadyDone = true
        setCompleted(true)
      }

      if (liveSession && applySession(liveSession)) {
        setPhase('exam')
        return
      }

      if (alreadyDone) {
        clearSession()
        setPhase('instructions')
        return
      }

      if (expiredSession) {
        const answers = answerArray(questions.length, expiredSession.userAnswers)
        setUserAnswers(answers)
        finishExam(answers)
        return
      }

      setPhase('instructions')
    })()
  }, [applySession, categoryId, clearSession, finishExam, questions.length, quizId, resultsKey, sessionKey])

  const reattemptExam = useCallback(() => {
    try {
      window.localStorage.removeItem(scopedQuizStorageKey(resultsKey))
    } catch {
      // ignore storage failures
    }
    clearSession()
    finishedRef.current = false
    setCompleted(false)
    setHasResume(false)
    setAcceptedRules(false)
    setShowSubmitConfirm(false)
    setCurrentQuestion(0)
    setUserAnswers(answerArray(questions.length))
    setVisited(boolArray(questions.length))
    setMarkedForReview(boolArray(questions.length))
    setTimeLeft(durationSeconds)
    setPhase('instructions')
  }, [clearSession, durationSeconds, questions.length, resultsKey])

  const openStoredResults = useCallback(() => {
    try {
      const raw = window.localStorage.getItem(scopedQuizStorageKey(resultsKey))
      const parsed = raw ? (JSON.parse(raw) as StoredResult) : null
      if (parsed?.answers?.length === questions.length) {
        setUserAnswers(answerArray(questions.length, parsed.answers))
      }
    } catch {
      // show whatever answers we already have
    }
    finishedRef.current = true
    setPhase('results')
  }, [questions.length, resultsKey])

  const openAnswerKeyPage = useCallback(() => {
    const params = new URLSearchParams(window.location.search)
    params.delete('reattempt')
    params.set('view', 'answer-key')
    router.push(`${window.location.pathname}?${params.toString()}`)
    finishedRef.current = true
    setPhase('answer-key')
    window.scrollTo({ top: 0 })
  }, [router])

  useEffect(() => {
    if (phase !== 'exam') return
    const tick = () => {
      const remaining = Math.max(0, Math.floor((endsAtRef.current - Date.now()) / 1000))
      setTimeLeft(remaining)
    }
    tick()
    const interval = window.setInterval(tick, 1000)
    return () => window.clearInterval(interval)
  }, [phase])

  useEffect(() => {
    if (phase === 'exam' && timeLeft === 0 && endsAtRef.current > 0) {
      finishExam(answersRef.current)
    }
  }, [finishExam, phase, timeLeft])

  useEffect(() => {
    if (!showSubmitConfirm) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setShowSubmitConfirm(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [showSubmitConfirm])

  useEffect(() => {
    if (phase !== 'exam') return
    saveSession()
  }, [phase, currentQuestion, userAnswers, visited, markedForReview, saveSession])

  useEffect(() => {
    if (phase !== 'exam') return
    return bindQuizSessionFlush(saveSession)
  }, [phase, saveSession])

  const goToQuestion = (index: number) => {
    setCurrentQuestion(index)
    setVisited((prev) => {
      if (prev[index]) return prev
      const next = [...prev]
      next[index] = true
      return next
    })
  }

  const goToSection = (section: AomExamPaperSection) => {
    const saved = sectionCursorRef.current[section.id]
    const inRange =
      typeof saved === 'number' &&
      saved >= section.startIndex &&
      saved < section.startIndex + section.count
    goToQuestion(inRange ? saved : section.startIndex)
  }

  const selectAnswer = (optionIndex: number) => {
    setUserAnswers((prev) => {
      const section = getSectionForIndex(paperSections, currentQuestion)
      if (section && isAttemptBlocked(section, currentQuestion, prev)) return prev
      const next = [...prev]
      next[currentQuestion] = optionIndex
      return next
    })
  }

  const clearResponse = () => {
    setUserAnswers((prev) => {
      const next = [...prev]
      next[currentQuestion] = null
      return next
    })
  }

  const toggleReview = () => {
    setMarkedForReview((prev) => {
      const next = [...prev]
      next[currentQuestion] = !next[currentQuestion]
      return next
    })
  }

  const saveAndNext = () => {
    if (currentQuestion < questions.length - 1) {
      goToQuestion(currentQuestion + 1)
    }
  }

  const counts = useMemo(() => {
    const tally = {
      visited: 0,
      answered: 0,
      notAnswered: 0,
      notVisited: 0,
      review: 0,
    }
    questions.forEach((_, index) => {
      const status = getQuestionStatus(
        visited[index],
        userAnswers[index] !== null,
        markedForReview[index],
      )
      if (status === 'not-visited') tally.notVisited += 1
      else tally.visited += 1
      if (userAnswers[index] !== null) tally.answered += 1
      else if (visited[index]) tally.notAnswered += 1
      if (markedForReview[index]) tally.review += 1
    })
    return tally
  }, [markedForReview, questions, userAnswers, visited])

  if (phase === 'loading') {
    return (
      <div className="flex min-h-screen items-center justify-center bg-linear-to-br from-violet-50 via-purple-50 to-fuchsia-50 px-4">
        <div className="rounded-2xl bg-white px-8 py-10 text-center shadow-xl">
          <div className="mx-auto mb-4 h-8 w-8 animate-spin rounded-full border-b-2 border-violet-600" />
          <p className="text-sm text-gray-600">Preparing your test...</p>
        </div>
      </div>
    )
  }

  if (questions.length === 0) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-linear-to-br from-violet-50 via-purple-50 to-fuchsia-50 px-4">
        <div className="rounded-2xl bg-white p-8 text-center shadow-xl">
          <h1 className="mb-2 text-xl font-bold text-gray-800">{title}</h1>
          <p className="mb-6 text-gray-600">No questions found.</p>
          <Link
            href={backHref}
            className="inline-flex items-center justify-center rounded-full bg-linear-to-r from-violet-600 to-purple-600 px-6 py-2.5 text-center font-medium text-white"
          >
            <span className="w-full text-center">{backLabel}</span>
          </Link>
        </div>
      </div>
    )
  }

  if (phase === 'instructions') {
    return (
      <div className="min-h-screen bg-[#eef2f8] px-4 py-8 sm:py-12">
        <div className="mx-auto max-w-4xl">
          <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
            <div className="bg-indigo-600 px-6 py-8 text-center text-white sm:px-10">
              {resolvedEyebrow ? (
                <p className="text-xs font-semibold tracking-[0.2em] text-indigo-100 uppercase">
                  {resolvedEyebrow}
                </p>
              ) : null}
              <h1 className={`${resolvedEyebrow ? 'mt-2' : ''} text-2xl font-bold sm:text-3xl`}>{title}</h1>
              <p className="mx-auto mt-2 max-w-2xl text-sm text-indigo-100 sm:text-base">
                Read the instructions carefully before you start. The timer begins only after you
                begin the exam.
              </p>
            </div>

            <div className="grid gap-4 px-6 py-6 sm:grid-cols-3 sm:px-10">
              <div className="rounded-lg border border-indigo-100 bg-indigo-50 p-4 text-center">
                <p className="text-xs font-semibold tracking-wide text-indigo-600 uppercase">
                  Questions
                </p>
                <p className="mt-1 text-2xl font-bold text-slate-900">{attemptableCount}</p>
                {hasPaperNav ? (
                  <p className="text-xs text-indigo-700">
                    {paperSections.length} {sectionNounPlural} in one test
                  </p>
                ) : null}
              </div>
              <div className="rounded-lg border border-indigo-100 bg-indigo-50 p-4 text-center">
                <p className="text-xs font-semibold tracking-wide text-indigo-600 uppercase">
                  Duration
                </p>
                <p className="mt-1 text-2xl font-bold text-slate-900">{durationMinutes} min</p>
                <p className="text-xs text-indigo-700">
                  {AOM_EXAM_SECONDS_PER_QUESTION / 60} minute per question
                </p>
              </div>
              <div className="rounded-lg border border-rose-100 bg-rose-50 p-4 text-center">
                <p className="text-xs font-semibold tracking-wide text-rose-600 uppercase">
                  Marking
                </p>
                <p className="mt-1 text-2xl font-bold text-slate-900">
                  +{AOM_EXAM_POSITIVE_MARK} / −{AOM_EXAM_NEGATIVE_MARK}
                </p>
                <p className="text-xs text-rose-700">Unanswered questions carry 0 marks</p>
              </div>
            </div>

            <div className="space-y-3 px-6 pb-6 sm:px-10">
              <h2 className="text-lg font-bold text-slate-900">Exam instructions</h2>
              <ol className="list-decimal space-y-2 pl-5 text-sm leading-relaxed text-slate-700 marker:font-semibold marker:text-indigo-600">
                <li>The total time is based on the number of questions in this paper.</li>
                {hasPaperNav ? (
                  <li>
                    This test combines {paperSections.length} {sectionNounPlural}. You can open any{' '}
                    {sectionNoun} from the top bar at any time during the exam. The timer is shared
                    across all {sectionNounPlural}.
                  </li>
                ) : null}
                <li>
                  Each correct answer carries <strong>{AOM_EXAM_POSITIVE_MARK} mark</strong>. Each
                  wrong answer attracts a negative mark of <strong>{AOM_EXAM_NEGATIVE_MARK}</strong>.
                </li>
                <li>You may change your answer at any time before submitting the test.</li>
                <li>Use Mark for Review to come back to a question later.</li>
                <li>
                  The Marked for Review status simply acts as a reminder that you have set to look
                  at the question again. If an answer is selected for a question that is Marked for
                  Review, the answer will be considered in the final evaluation.
                </li>
                <li>The test is submitted automatically when the timer reaches 00:00.</li>
                <li>
                  Do not refresh or close the tab during the exam. If you refresh, close the tab, or
                  go to another page, your attempt is saved and the test will resume when you return.
                </li>
              </ol>
            </div>

            {hasPaperNav ? (
              <div className="mx-6 mb-6 overflow-hidden rounded-2xl border border-indigo-100 bg-white shadow-sm sm:mx-10">
                <div className="bg-linear-to-r from-indigo-600 via-violet-600 to-fuchsia-600 px-5 py-4">
                  <h3 className="text-sm font-bold tracking-wide text-white uppercase">
                    {sectionsHeading}
                  </h3>
                </div>
                <div className="grid gap-3 p-4 sm:grid-cols-3 sm:p-5">
                  {paperSections.map((section, index) => {
                    const accents = [
                      'from-indigo-500 to-indigo-600',
                      'from-violet-500 to-violet-600',
                      'from-fuchsia-500 to-fuchsia-600',
                    ]
                    const accent = accents[index % accents.length]
                    return (
                      <div
                        key={section.id}
                        className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-50"
                      >
                        <div className={`bg-linear-to-r ${accent} px-4 py-3 text-white`}>
                          <div className="flex items-center gap-3">
                            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/20 text-sm font-bold">
                              {index + 1}
                            </span>
                            <p className="text-sm font-bold leading-snug">{section.title}</p>
                          </div>
                        </div>
                        <div className="px-4 py-4">
                          <p className="text-3xl font-bold text-slate-900">{section.count}</p>
                          <p className="text-xs font-semibold tracking-wide text-slate-500 uppercase">
                            questions
                          </p>
                          {section.attemptLimit != null ? (
                            <p className="mt-3 inline-flex rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700">
                              Attempt any {section.attemptLimit} questions
                            </p>
                          ) : null}
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>
            ) : null}

            <div className="mx-6 mb-6 rounded-xl border border-slate-200 bg-slate-50 p-4 sm:mx-10 sm:p-5">
              <h3 className="mb-3 text-sm font-bold text-slate-800">Question palette</h3>
              <div className="space-y-2.5">
                {LEGEND.map((item) => (
                  <div key={item.status} className="flex items-start gap-3 text-sm text-slate-700">
                    <StatusSwatch status={item.status} />
                    <p>{item.label}</p>
                  </div>
                ))}
              </div>
            </div>

            {completed ? (
              <div className="mx-6 mb-6 rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800 sm:mx-10">
                You have already submitted this test. You can view your result and explanations.
              </div>
            ) : null}

            {!completed ? (
              <label className="mx-6 mb-6 flex items-start gap-3 rounded-xl border border-indigo-100 bg-indigo-50 px-4 py-3 text-sm text-slate-700 sm:mx-10">
                <input
                  type="checkbox"
                  checked={acceptedRules}
                  onChange={(event) => setAcceptedRules(event.target.checked)}
                  className="mt-0.5 h-4 w-4 rounded border-indigo-300 text-indigo-600"
                />
                I have read and understood the instructions, marking scheme, and timer rules.
              </label>
            ) : null}

            <div className="flex flex-col gap-3 border-t border-slate-200 px-6 py-5 sm:flex-row sm:px-10">
              <Link
                href={backHref}
                className="inline-flex w-full min-w-0 flex-1 items-center justify-center rounded-full border border-slate-300 bg-white px-6 py-2.5 text-center text-sm font-semibold text-slate-700"
              >
                <span className="w-full text-center">{backLabel}</span>
              </Link>
              {completed ? (
                <>
                  <button
                    type="button"
                    onClick={openStoredResults}
                    className="inline-flex flex-1 items-center justify-center rounded-full bg-indigo-600 px-6 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700"
                  >
                    View Result
                  </button>
                  <button
                    type="button"
                    onClick={reattemptExam}
                    className="inline-flex flex-1 items-center justify-center rounded-full border border-slate-300 bg-white px-6 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                  >
                    Re-attempt
                  </button>
                </>
              ) : (
                <button
                  type="button"
                  disabled={!acceptedRules}
                  onClick={() => startExam(hasResume)}
                  className="inline-flex flex-1 items-center justify-center rounded-full bg-indigo-600 px-6 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {hasResume ? 'Resume exam' : 'Start exam'}
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (phase === 'results') {
    const result = scoreExam(questions, userAnswers)
    const nextQuiz = getNextQuiz(categoryId, quizId)
    return (
      <div className="min-h-screen bg-slate-950 px-4 py-8 sm:py-12">
        <div className="mx-auto max-w-6xl">
          <div className="mb-6 rounded-xl border border-violet-500/20 bg-slate-950 p-6 shadow-xl sm:p-8">
            <div className="text-center">
              <p className="text-xs font-semibold tracking-[0.2em] text-violet-300 uppercase">
                Result
              </p>
              <h1 className="mt-2 text-2xl font-bold text-slate-100 sm:text-3xl">{title}</h1>
              <div className="mx-auto mt-6 flex h-28 w-28 items-center justify-center rounded-full bg-linear-to-br from-violet-600 to-fuchsia-600 text-white">
                <div>
                  <div className="text-2xl font-bold">{formatExamMarks(result.marks)}</div>
                  <div className="text-xs text-violet-100">/ {result.maxMarks}</div>
                </div>
              </div>
              <p className="mt-4 text-sm text-slate-400">
                Net marks after −{AOM_EXAM_NEGATIVE_MARK} for each wrong answer
              </p>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
              <div className="rounded-lg border border-emerald-500/30 bg-emerald-500/10 p-4 text-center">
                <div className="text-2xl font-bold text-emerald-200">{result.correct}</div>
                <div className="text-xs font-medium text-emerald-300">Correct</div>
              </div>
              <div className="rounded-lg border border-red-500/30 bg-red-500/10 p-4 text-center">
                <div className="text-2xl font-bold text-red-200">{result.wrong}</div>
                <div className="text-xs font-medium text-red-300">Wrong</div>
              </div>
              <div className="rounded-lg border border-amber-500/30 bg-amber-500/10 p-4 text-center">
                <div className="text-2xl font-bold text-amber-200">{result.unanswered}</div>
                <div className="text-xs font-medium text-amber-300">Unanswered</div>
              </div>
              <div className="rounded-lg border border-violet-500/30 bg-violet-500/10 p-4 text-center">
                <div className="text-2xl font-bold text-violet-200">{result.percentage}%</div>
                <div className="text-xs font-medium text-violet-300">Score</div>
              </div>
            </div>

            <p className="mt-4 text-center text-sm text-slate-400">
              {result.correct} × {AOM_EXAM_POSITIVE_MARK} − {result.wrong} × {AOM_EXAM_NEGATIVE_MARK}{' '}
              = {formatExamMarks(result.marks)} marks
            </p>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <Link
                href={backHref}
                className="inline-flex w-full min-w-0 flex-1 items-center justify-center rounded-full bg-linear-to-r from-violet-600 to-purple-600 px-6 py-2.5 text-center text-sm font-semibold text-white"
              >
                <span className="w-full text-center">{backLabel}</span>
              </Link>
              <button
                type="button"
                onClick={() => router.push('/dashboard')}
                className="inline-flex flex-1 items-center justify-center rounded-full border border-white/15 bg-white/5 px-6 py-2.5 text-sm font-semibold text-white"
              >
                View dashboard
              </button>
              <button
                type="button"
                onClick={reattemptExam}
                className="inline-flex flex-1 items-center justify-center rounded-full border border-white/15 bg-white/5 px-6 py-2.5 text-sm font-semibold text-white"
              >
                Re-attempt
              </button>
              {nextQuiz ? (
                <Link
                  href={nextQuiz.href}
                  className="relative inline-flex min-w-0 flex-1 items-center justify-center rounded-lg bg-linear-to-r from-violet-600 to-fuchsia-600 px-10 py-2.5 text-sm font-semibold text-white"
                >
                  <span className="min-w-0 text-center">
                    <span className="block text-[11px] font-medium tracking-wide text-violet-100 uppercase">
                      {nextQuiz.href.startsWith('/aom-tests') ? 'Next test' : 'Next quiz'}
                    </span>
                    <span className="block truncate">{nextQuiz.title}</span>
                  </span>
                  <ChevronRight className="absolute right-4 h-4 w-4 shrink-0" />
                </Link>
              ) : null}
            </div>
          </div>

          <button
            type="button"
            onClick={openAnswerKeyPage}
            className="relative flex w-full items-center justify-center rounded-lg border border-violet-400/30 bg-linear-to-r from-violet-950 via-slate-950 to-fuchsia-950 px-12 py-5 text-center shadow-xl transition hover:border-violet-300/60"
          >
            <span className="text-lg font-bold text-white sm:text-xl uppercase">View Solutions</span>
            <ChevronRight className="absolute right-6 h-5 w-5 shrink-0 text-violet-100" />
          </button>
        </div>
      </div>
    )
  }

  if (phase === 'answer-key') {
    const nextQuiz = getNextQuiz(categoryId, quizId)
    return (
      <div className="min-h-screen bg-slate-950 px-4 py-8 sm:py-12">
        <div className="mx-auto max-w-6xl">
          <button
            type="button"
            onClick={() => {
              const params = new URLSearchParams(window.location.search)
              params.set('view', 'result')
              router.push(`${window.location.pathname}?${params.toString()}`)
              openStoredResults()
            }}
            className="mb-4 inline-flex items-center rounded-full border border-white/15 bg-white/5 px-5 py-2.5 text-sm font-semibold text-white"
          >
            Back to result
          </button>
          <div
            id="aom-answer-key"
            className="overflow-hidden rounded-3xl border border-violet-500/20 bg-slate-950 shadow-xl"
          >
            <div className="bg-linear-to-r from-slate-950 via-violet-950 to-fuchsia-950 px-6 py-7 text-center text-white">
              <h2 className="text-2xl font-bold">Explanation</h2>
            </div>
            {paperSections.map((section) => (
              <div key={section.id}>
                {hasPaperNav ? (
                  <div className="border-t border-white/10 bg-slate-900 px-5 py-3 sm:px-8">
                    <h3 className="text-sm font-bold tracking-wide text-violet-200 uppercase">
                      {section.title}
                    </h3>
                  </div>
                ) : null}
                <ol className="divide-y divide-white/10">
                  {questions
                    .slice(section.startIndex, section.startIndex + section.count)
                    .map((question, localIndex) => {
                      const index = section.startIndex + localIndex
                      const userAnswer = userAnswers[index]
                      const hasKey = typeof question.correct === 'number'
                      const skipped = userAnswer === null || question.options[userAnswer] == null
                      const isCorrect = hasKey && userAnswer === question.correct
                      return (
                        <li
                          key={`${index}-${question.question.slice(0, 24)}`}
                          className="px-5 py-6 sm:px-8"
                        >
                          <div className="mb-3 flex items-start justify-between gap-3">
                            <h3 className="font-semibold text-slate-100">
                              Question {localIndex + 1}
                            </h3>
                            <span
                              className={`rounded-full px-3 py-1 text-xs font-semibold ${
                                !hasKey
                                  ? 'bg-slate-500/15 text-slate-200'
                                  : skipped
                                    ? 'bg-amber-500/15 text-amber-200'
                                    : isCorrect
                                      ? 'bg-emerald-500/15 text-emerald-200'
                                      : 'bg-red-500/15 text-red-200'
                              }`}
                            >
                              {!hasKey
                                ? 'Not scored'
                                : skipped
                                  ? 'Unanswered (0)'
                                  : isCorrect
                                    ? 'Correct (+1)'
                                    : 'Wrong (−0.33)'}
                            </span>
                          </div>
                          <AnswerQuestionBody question={question.question} />
                          <div className="space-y-2.5">
                            {question.options.map((option, optionIndex) => {
                              const isCorrectOption = hasKey && optionIndex === question.correct
                              const isUserOption = userAnswer === optionIndex
                              const rightLabel =
                                isCorrectOption && isCorrect
                                  ? 'Correct'
                                  : isUserOption && hasKey && !isCorrect
                                    ? 'Your answer'
                                    : null
                              return (
                                <div
                                  key={`${index}-${optionIndex}-${option}`}
                                  className={`flex items-center gap-3 rounded-xl border-2 px-3 py-3 ${
                                    !hasKey
                                      ? 'border-white/15 bg-white/5'
                                      : isCorrectOption
                                        ? 'border-emerald-500/40 bg-emerald-500/10'
                                        : 'border-rose-500/25 bg-rose-500/10'
                                  }`}
                                >
                                  <span
                                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-bold ${
                                      !hasKey
                                        ? 'bg-slate-600 text-white'
                                        : isCorrectOption
                                          ? 'bg-emerald-600 text-white'
                                          : 'bg-rose-500 text-white'
                                    }`}
                                  >
                                    {String.fromCharCode(65 + optionIndex)}
                                  </span>
                                  <span
                                    className={`min-w-0 text-sm font-medium sm:text-base ${
                                      !hasKey
                                        ? 'text-slate-100'
                                        : isCorrectOption
                                          ? 'text-emerald-100'
                                          : 'text-rose-100'
                                    }`}
                                  >
                                    {option}
                                  </span>
                                  {rightLabel ? (
                                    <span
                                      className={`ml-auto shrink-0 text-[11px] font-semibold tracking-wide uppercase ${
                                        isCorrectOption ? 'text-emerald-300' : 'text-rose-200'
                                      }`}
                                    >
                                      {rightLabel}
                                    </span>
                                  ) : null}
                                </div>
                              )
                            })}
                          </div>
                          {question.explanation ? (
                            <div className="mt-3 rounded-2xl border border-sky-500/30 bg-sky-500/10 p-4">
                              <p className="text-[11px] font-semibold tracking-wide text-sky-300 uppercase">
                                Explanation
                              </p>
                              <ExplanationBody text={question.explanation} />
                            </div>
                          ) : null}
                        </li>
                      )
                    })}
                </ol>
              </div>
            ))}
            {nextQuiz ? (
              <div className="flex justify-end border-t border-white/10 px-5 py-5 sm:px-8">
                <Link
                  href={nextQuiz.href}
                  className="inline-flex max-w-full items-center gap-2 rounded-lg bg-linear-to-r from-violet-600 to-fuchsia-600 px-5 py-2.5 text-sm font-semibold text-white"
                >
                  <span className="min-w-0 text-right">
                    <span className="block text-[11px] font-medium tracking-wide text-violet-100 uppercase">
                      Next
                    </span>
                    <span className="block">{nextQuiz.title}</span>
                  </span>
                  <ChevronRight className="h-4 w-4 shrink-0" />
                </Link>
              </div>
            ) : null}
          </div>
        </div>
      </div>
    )
  }

  const question = questions[currentQuestion]
  const selected = userAnswers[currentQuestion]
  const timerUrgent = timeLeft <= 5 * 60
  const activeSection = getSectionForIndex(paperSections, currentQuestion)
  const localQuestion = currentQuestion - activeSection.startIndex
  const isLastQuestion = currentQuestion === questions.length - 1

  if (!question || !activeSection) {
    return null
  }

  const attemptBlocked = isAttemptBlocked(activeSection, currentQuestion, userAnswers)

  return (
    <div className="min-h-screen bg-[#eef2f8] px-3 py-4 sm:px-4 sm:py-6">
      <div className="mx-auto max-w-7xl">
        <div className="mb-4 rounded-xl bg-indigo-600 px-4 py-4 text-white shadow-md sm:px-6">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <div>
              
              <h1 className="text-lg font-bold sm:text-xl text-center">{title}</h1>
            </div>
            <div className="hidden flex-wrap items-center gap-2 lg:flex">
              <span className="rounded-full bg-white/15 px-3 py-1 text-xs font-medium text-white">
                Q {localQuestion + 1} / {activeSection.count}
              </span>
              {hasPaperNav ? (
                <span className="rounded-full bg-white/15 px-3 py-1 text-xs font-medium text-indigo-50">
                  Total {currentQuestion + 1} / {questions.length}
                </span>
              ) : null}
              <span
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-sm font-bold ${
                  timerUrgent ? 'bg-rose-500 text-white' : 'bg-white text-indigo-700'
                }`}
                aria-live="polite"
              >
                <Clock className="h-4 w-4" />
                {formatExamTimer(timeLeft)}
              </span>
            </div>
          </div>

          <div className="mt-3 space-y-3 lg:hidden">
            <button
              type="button"
              onClick={() => setExamToolsOpen((open) => !open)}
              aria-expanded={examToolsOpen}
              className="flex w-full items-center justify-between rounded-lg border border-white/20 bg-white/10 px-4 py-3 text-left text-sm font-semibold text-white"
            >
              <span>{examToolsOpen ? 'Hide question palette' : 'Show question palette'}</span>
              <ChevronDown className={`h-4 w-4 shrink-0 transition ${examToolsOpen ? 'rotate-180' : ''}`} />
            </button>
            {examToolsOpen ? (
              <ExamToolsPanel
                hasPaperNav={hasPaperNav}
                activeSection={activeSection}
                currentQuestion={currentQuestion}
                userAnswers={userAnswers}
                visited={visited}
                markedForReview={markedForReview}
                counts={counts}
                onOpenQuestion={(index) => {
                  setExamToolsOpen(false)
                  goToQuestion(index)
                }}
              />
            ) : null}
            <div className="flex items-center justify-between gap-2">
              <div className="flex min-w-0 flex-wrap items-center gap-2">
                <span className="rounded-full bg-white/15 px-3 py-1 text-xs font-medium text-white">
                  Q {localQuestion + 1} / {activeSection.count}
                </span>
                {hasPaperNav ? (
                  <span className="rounded-full bg-white/15 px-3 py-1 text-xs font-medium text-indigo-50">
                    Total {currentQuestion + 1} / {questions.length}
                  </span>
                ) : null}
              </div>
              <span
                className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1 font-mono text-sm font-bold ${
                  timerUrgent ? 'bg-rose-500 text-white' : 'bg-white text-indigo-700'
                }`}
                aria-live="polite"
              >
                <Clock className="h-4 w-4" />
                {formatExamTimer(timeLeft)}
              </span>
            </div>
          </div>
        </div>

        {hasPaperNav ? (
          <>
            <div className="relative mb-4 lg:hidden">
              <button
                type="button"
                onClick={() => setSectionMenuOpen((open) => !open)}
                aria-expanded={sectionMenuOpen}
                aria-haspopup="listbox"
                className="flex w-full items-center justify-between gap-3 rounded-lg border border-indigo-600 bg-indigo-600 px-4 py-3 text-left text-white shadow-md"
              >
                <span>
                  <span className="block text-sm font-bold">{activeSection.title}</span>
                  <span className="mt-0.5 block text-xs text-indigo-100">
                    {activeSection.attemptLimit != null
                      ? `${countSectionAnswers(activeSection, userAnswers)}/${activeSection.attemptLimit} attempted`
                      : `${countSectionAnswers(activeSection, userAnswers)}/${activeSection.count} answered`}
                  </span>
                </span>
                <ChevronDown
                  className={`h-5 w-5 shrink-0 transition ${sectionMenuOpen ? 'rotate-180' : ''}`}
                />
              </button>
              {sectionMenuOpen ? (
                <div
                  role="listbox"
                  className="absolute z-30 mt-2 w-full overflow-hidden rounded-lg border border-slate-200 bg-white shadow-xl"
                >
                  {paperSections.map((section) => {
                    const isActive = section.id === activeSection.id
                    const answered = countSectionAnswers(section, userAnswers)
                    const attemptCap = section.attemptLimit
                    const limitReached = attemptCap != null && answered >= attemptCap
                    return (
                      <button
                        key={section.id}
                        type="button"
                        role="option"
                        aria-selected={isActive}
                        onClick={() => {
                          goToSection(section)
                          setSectionMenuOpen(false)
                        }}
                        className={`flex w-full flex-col px-4 py-3 text-left ${
                          isActive ? 'bg-indigo-50 text-indigo-950' : 'text-slate-800 hover:bg-slate-50'
                        }`}
                      >
                        <span className="text-sm font-bold">{section.title}</span>
                        <span className={`mt-0.5 text-xs ${isActive ? 'text-indigo-600' : 'text-slate-500'}`}>
                          {attemptCap != null
                            ? `${answered}/${attemptCap} attempted${limitReached ? ' · limit reached' : ''}`
                            : `${answered}/${section.count} answered`}
                        </span>
                      </button>
                    )
                  })}
                </div>
              ) : null}
            </div>
            <div
              className={
                compactSectionNav
                  ? 'mb-4 hidden flex-wrap gap-2 lg:flex'
                  : 'mb-4 hidden gap-2 lg:grid lg:grid-cols-3'
              }
            >
              {paperSections.map((section) => {
                const isActive = section.id === activeSection.id
                const answered = countSectionAnswers(section, userAnswers)
                const attemptCap = section.attemptLimit
                const limitReached = attemptCap != null && answered >= attemptCap
                return (
                  <button
                    key={section.id}
                    type="button"
                    onClick={() => goToSection(section)}
                    aria-current={isActive ? 'page' : undefined}
                    className={
                      compactSectionNav
                        ? `rounded-xl border px-3 py-2 text-left shadow-sm transition ${
                            isActive
                              ? 'border-indigo-600 bg-indigo-600 text-white shadow-md'
                              : 'border-slate-200 bg-white text-slate-800 hover:border-indigo-300'
                          }`
                        : `rounded-2xl border px-4 py-3 text-left shadow-sm transition ${
                            isActive
                              ? 'border-indigo-600 bg-indigo-600 text-white shadow-md'
                              : 'border-slate-200 bg-white text-slate-800 hover:border-indigo-300'
                          }`
                    }
                  >
                    <p className={`text-sm font-bold ${isActive ? 'text-white' : 'text-slate-800'}`}>
                      {section.title}
                    </p>
                    <p className={`mt-0.5 text-xs ${isActive ? 'text-indigo-100' : 'text-slate-500'}`}>
                      {attemptCap != null
                        ? `${answered}/${attemptCap} attempted${limitReached ? ' · limit reached' : ''}`
                        : `${answered}/${section.count} answered`}
                    </p>
                  </button>
                )
              })}
            </div>
          </>
        ) : null}

        <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_320px]">
          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6">
            {hasPaperNav ? (
              <p className="mb-2 text-xs font-semibold tracking-wide text-indigo-600 uppercase">
                {activeSection.title}
              </p>
            ) : null}
            <ExamQuestionPrompt number={localQuestion + 1} question={question.question} />
            {attemptBlocked ? (
              <p className="mb-3 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm font-medium text-amber-900">
                Attempt limit reached. You can attempt only {activeSection.attemptLimit} questions
                in {activeSection.title}. Clear one answer in this paper to attempt another
                question.
              </p>
            ) : null}
            <div className="space-y-2.5">
              {question.options.map((option, index) => {
                const isSelected = selected === index
                return (
                  <div key={`${index}-${option}`} className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => selectAnswer(index)}
                      disabled={attemptBlocked}
                      aria-pressed={isSelected}
                      className={`flex min-w-0 flex-1 items-center gap-3 rounded-xl border px-3 py-3 text-left transition disabled:cursor-not-allowed disabled:opacity-50 ${
                        isSelected
                          ? 'border-indigo-500 bg-indigo-50 text-indigo-950 shadow-sm'
                          : 'border-slate-200 bg-white text-slate-800 hover:border-indigo-300 hover:bg-indigo-50/50 disabled:hover:border-slate-200 disabled:hover:bg-white'
                      }`}
                    >
                      <span
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-bold ${
                          isSelected ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-600'
                        }`}
                      >
                        {String.fromCharCode(65 + index)}
                      </span>
                      <span className="text-sm font-medium sm:text-base">{option}</span>
                    </button>
                    {isSelected ? (
                      <button
                        type="button"
                        onClick={clearResponse}
                        aria-label="Clear selected answer"
                        className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-rose-200 bg-rose-50 text-rose-600 transition hover:bg-rose-100"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    ) : null}
                  </div>
                )
              })}
            </div>

            <div className="mt-6 flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => currentQuestion > 0 && goToQuestion(currentQuestion - 1)}
                  disabled={currentQuestion === 0}
                  className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 disabled:opacity-40"
                >
                  Previous
                </button>
                <button
                  type="button"
                  onClick={toggleReview}
                  className={`rounded-lg px-4 py-2 text-sm font-semibold ${
                    markedForReview[currentQuestion]
                      ? 'bg-indigo-600 text-white'
                      : 'border border-indigo-200 bg-indigo-50 text-indigo-700'
                  }`}
                >
                  Review
                </button>
              </div>
              {isLastQuestion ? (
                <button
                  type="button"
                  onClick={() => setShowSubmitConfirm(true)}
                  className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700"
                >
                  Submit test
                </button>
              ) : (
                <button
                  type="button"
                  onClick={saveAndNext}
                  className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700"
                >
                  Next
                </button>
              )}
            </div>
          </div>

          <aside className="hidden lg:block">
            <ExamToolsPanel
              hasPaperNav={hasPaperNav}
              activeSection={activeSection}
              currentQuestion={currentQuestion}
              userAnswers={userAnswers}
              visited={visited}
              markedForReview={markedForReview}
              counts={counts}
              onOpenQuestion={goToQuestion}
            />
          </aside>
        </div>
      </div>

      {showSubmitConfirm ? (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center bg-slate-950/55 px-4 py-6 backdrop-blur-sm sm:items-center"
          onClick={() => setShowSubmitConfirm(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="submit-test-title"
            className="w-full max-w-lg overflow-hidden rounded-2xl border border-white/70 bg-white shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="bg-linear-to-r from-indigo-600 via-violet-600 to-fuchsia-600 px-6 py-3 text-white">
              
              <div className="flex items-center gap-3 justify-center">
                
                <div className="text-center space-y-2">
                  <h2 id="submit-test-title" className="text-xl font-bold text-center">
                    Submit test ?
                  </h2>
                  <p className="text-sm text-indigo-100 text-center">{title}</p>
                </div>
              </div>
            </div>

            <div className="space-y-4 px-6 py-5">
              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-lg border border-emerald-100 bg-emerald-50 px-4 py-3">
                  <p className="text-[11px] font-semibold tracking-wide text-emerald-700 uppercase">
                    Answered
                  </p>
                  <p className="mt-1 text-2xl font-bold text-slate-900">{counts.answered}</p>
                </div>
                <div className="rounded-lg border border-amber-100 bg-amber-50 px-4 py-3">
                  <p className="text-[11px] font-semibold tracking-wide text-amber-700 uppercase">
                    Not answered
                  </p>
                  <p className="mt-1 text-2xl font-bold text-slate-900">
                    {counts.notAnswered + counts.notVisited}
                  </p>
                </div>
                <div className="rounded-lg border border-indigo-100 bg-indigo-50 px-4 py-3">
                  <p className="text-[11px] font-semibold tracking-wide text-indigo-700 uppercase">
                    Marked for review
                  </p>
                  <p className="mt-1 text-2xl font-bold text-slate-900">{counts.review}</p>
                </div>
                <div className="rounded-lg border border-slate-200 bg-slate-50 px-4 py-3">
                  <p className="text-[11px] font-semibold tracking-wide text-slate-500 uppercase">
                    Time left
                  </p>
                  <p className="mt-1 inline-flex items-center gap-1.5 font-mono text-2xl font-bold text-slate-900">
                    {formatExamTimer(timeLeft)}
                  </p>
                </div>
              </div>

              <p className="rounded-lg border border-rose-100 bg-rose-50 px-4 py-3 text-sm leading-relaxed text-rose-800">
                Answers cannot be changed after submit. Each wrong answer gets a negative mark of{' '}
                <strong>{AOM_EXAM_NEGATIVE_MARK}</strong>. Unanswered questions carry 0 marks.
              </p>

              <div className="flex flex-col-reverse gap-3 sm:flex-row">
                <button
                  type="button"
                  onClick={() => setShowSubmitConfirm(false)}
                  className="flex-1 rounded-full border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
                >
                  Continue exam
                </button>
                <button
                  type="button"
                  onClick={() => finishExam(userAnswers)}
                  className="flex-1 rounded-full bg-linear-to-r from-emerald-600 to-teal-600 px-4 py-2.5 text-sm font-semibold text-white shadow-md shadow-emerald-600/20 transition hover:from-emerald-700 hover:to-teal-700"
                >
                  Submit test
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  )
}
