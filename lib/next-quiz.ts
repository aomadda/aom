import { ACCIDENT_MANUAL_QUIZ_CHAPTERS } from '@/lib/accident-manual-quiz-chapters'
import { BLOCK_WORKING_MANUAL_QUIZ_CHAPTERS } from '@/lib/block-working-manual-quiz-chapters'
import { COMMERCIAL_DEPARTMENT_QUIZ_CHAPTERS } from '@/lib/commercial-department-quiz-chapters'
import { DISASTER_MANAGEMENT_QUIZ_CHAPTERS } from '@/lib/disaster-management-quiz-chapters'
import {
  formatGeneralAwarenessQuizLabel,
  GENERAL_AWARENESS_QUIZ_TOPICS,
} from '@/lib/general-awareness-quiz-topics'
import { GENERAL_SUBSIDIARY_RULES_QUIZ_CHAPTERS } from '@/lib/general-subsidiary-rules-quiz-chapters'
import { INDIAN_RAILWAYS_OPERATING_MANUAL_QUIZ_CHAPTERS } from '@/lib/indian-railways-operating-manual-quiz-chapters'
import { KAVACH_QUIZ_CHAPTERS } from '@/lib/kavach-quiz-chapters'
import { NATIONAL_RAIL_PLAN_QUIZ_CHAPTERS } from '@/lib/national-rail-plan-quiz-chapters'
import { OPERATING_DEPARTMENT_QUIZ_CHAPTERS } from '@/lib/operating-department-quiz-chapters'
import { RAILWAY_CURRENT_AFFAIRS_2026_QUIZ_MONTHS } from '@/lib/railway-current-affairs-2026-quiz-months'
import { LEAVE_RULES_1949_QUIZZES } from '@/lib/leave-rules-1949-quizzes'
import { LABOUR_LAWS_QUIZZES } from '@/lib/labour-laws-quizzes'
import { PASS_RULES_1986_QUIZZES } from '@/lib/pass-rules-1986-quizzes'
import { RAILWAY_ALLOWANCES_QUIZZES } from '@/lib/railway-allowances-quizzes'
import { RAJABHASHA_QUIZ_CHAPTERS } from '@/lib/rajabhasha-quiz-chapters'

export type NextQuiz = {
  href: string
  title: string
}

type QuizLink = NextQuiz & {
  categoryId: string
  quizId: string
}

type ChapterLike = {
  slug: string
  quizId: string
  title: string
}

function chapters(base: string, categoryId: string, items: readonly ChapterLike[]): QuizLink[] {
  return items.map((item) => ({
    href: `${base}/${item.slug}`,
    title: item.title,
    categoryId,
    quizId: item.quizId,
  }))
}

function numberedTests(folder: string, slugPrefix: string, titlePrefix: string, count: number): QuizLink[] {
  return Array.from({ length: count }, (_, index) => {
    const number = String(index + 1).padStart(2, '0')
    const slug = `${slugPrefix}${number}`
    return {
      href: `/aom-tests/${folder}/${slug}`,
      title: `${titlePrefix} ${number}`,
      categoryId: folder,
      quizId: slug.replace(/test(\d{2})$/, 'test-$1'),
    }
  })
}

const FINANCIAL_RULES: QuizLink[] = [
  ['accounts', 'Accounts'],
  ['budget', 'Budget'],
  ['contracts', 'Contracts'],
  ['demands', 'Demands'],
  ['finance', 'Finance'],
  ['government-e-marketplace', 'Government e-Marketplace'],
  ['plan-head', 'Plan Heads'],
  ['primary-units', 'Primary Units'],
  ['tenders', 'Tenders'],
].map(([slug, title]) => ({
  href: `/quizzes/financial-rules/${slug}`,
  title,
  categoryId: slug,
  quizId: slug,
}))

const ESTABLISHMENT_RULES: QuizLink[] = [
  ['railway-servants-discipline-appeal-rules-1968', 'Railway  Servants (Discipline & Appeal) Rules 1968'],
  ['railway-servants-rest-rules-2005', 'Railway Servants (Rest) Rules 2005'],
  ['railway-services-conduct-rules-1966', 'Railway Servants (Conduct) Rules 1966'],
  ['compassionate-grounds-appointment', 'Compassionate Grounds Appointment (CGA)'],
  ['deputation', 'Deputation'],
  ['annual-performance-appraisal-report', 'Annual Performance Appraisal Report (APAR)'],
  ['central-pay-commission', 'Central Pay Commission (CPC)'],
  ['centralised-public-grievance-redress-monitoring-system', 'Centralised Public Grievance Redress Monitoring System'],
  ['indian-railway-establishment-code', 'Indian Railway Establishment Code'],
  ['indian-railway-establishment-manual', 'Indian Railway Establishment Manual'],
  ['modified-assured-career-progression', 'Modified Assured Career Progression'],
  ['participation-of-railway-employees-in-management', 'Participation of Railway Employees in Management (PREM)'],
  ['permanent-negotiating-machinery', 'Permanent Negotiating Machinery'],
  ['railway-online-services', 'Railway Online Services'],
  ['railway-quarters', 'Railway Quarters'],
  ['railway-recruitment-posting-promotion', 'Railway Recruitment Posting Promotion'],
  ['railway-services-pension-rules-1993', 'Railway Services Pension Rules 1993'],
  ['staff-benefit-fund', 'Staff Benefit Fund'],
  ['linke-holfmann-busch', 'Linke Hofmann Busch (LHB)'],
  ['human-resource-management-system', 'Human Resource Management System (HRMS)'],
  ['scouts-and-guides-activities', 'Scouts and Guides Activities'],
  ['national-and-restricted-holiday', 'National and Restricted Holiday'],
  ['general-departmental-competitive-exam', 'General Departmental Competitive Exam'],
  ['temporary-railway-servant', 'Temporary Railway Servant'],
  ['miscelaneous', 'Miscellaneous'],
]
  .map(([slug, title]) => ({
    href: `/quizzes/establishment-rules/${slug}`,
    title: title.replace(/\s+/g, ' ').trim(),
    categoryId: slug === 'annual-performance-appraisal-report' ? 'apar' : slug,
    quizId: slug,
  }))
  .sort((a, b) => a.title.localeCompare(b.title, 'en', { sensitivity: 'base' }))

const PROFESSIONAL_SUBJECT_TOPICS: { href: string; title: string }[] = [
  ['accident-inquiries', 'Accident Inquiries'],
  ['accidents-classification', 'Accidents Classification'],
  ['bell-whistle-codes', 'Bell Whistle Codes'],
  ['brake-power-certificate', 'Brake Power Certificate'],
  ['coaches-data', 'Coaches Data'],
  ['dedicated-freight-corridors', 'Dedicated Freight Corridors'],
  ['gati-shakti-cargo-terminal', 'Gati Shakti Cargo Terminal'],
  ['indian-railway-act-1989', 'Indian Railway Act 1989'],
  ['kavach', 'Kavach'],
  ['locos-data', 'Locos Data'],
  ['marshalling', 'Marshalling'],
  ['national-rail-plan', 'National Rail Plan'],
  ['operating-statistics', 'Operating Statistics'],
  ['over-dimensional-consignment', 'Over Dimensional Consignment'],
  ['preferential-traffic-order', 'Preferential Traffic Order'],
  ['premium-special-trains', 'Premium Special Trains'],
  ['registers-records-preserved', 'Registers Records Preserved'],
  ['station-working-rules', 'Station Working Rules'],
  ['wagon-turn-round', 'Wagon Turn Round'],
  ['wagons-data', 'Wagons Data'],
]
  .map(([slug, title]) => ({
    href: `/quizzes/professional-subject/${slug}`,
    title,
  }))
  .sort((a, b) => a.title.localeCompare(b.title, 'en', { sensitivity: 'base' }))

function professionalSubjectQuizzes(): QuizLink[] {
  return PROFESSIONAL_SUBJECT_TOPICS.flatMap((topic) => {
    if (topic.href.endsWith('/kavach')) {
      return chapters('/quizzes/professional-subject/kavach', 'kavach', KAVACH_QUIZ_CHAPTERS)
    }
    if (topic.href.endsWith('/national-rail-plan')) {
      return chapters(
        '/quizzes/professional-subject/national-rail-plan',
        'national-rail-plan',
        NATIONAL_RAIL_PLAN_QUIZ_CHAPTERS,
      )
    }
    const quizId = topic.href.split('/').pop() || ''
    return [
      {
        href: topic.href,
        title: topic.title,
        categoryId: 'professional-subject',
        quizId,
      },
    ]
  })
}

const PREVIOUS_PAPERS: QuizLink[] = [
  ['aom-30-percent-ldce-2022', 'aom-30%-ldce-2022', 'AOM 30% LDCE 2022'],
  ['aom-30-percent-ldce-2023', 'aom-30%-ldce-2023', 'AOM 30% LDCE 2023'],
  ['aom-70-percent-ldce-2023', 'aom-70%-ldce-2023', 'AOM 70% LDCE 2023'],
  ['aom-70-percent-ldce-2023-supplementary', 'aom-70%-ldce-2023-supplementary', 'AOM 70% LDCE 2023 Supplementary'],
  ['aom-30-percent-ldce-2024', 'aom-30%-ldce-2024', 'AOM 30% LDCE 2024'],
  ['aom-70-percent-ldce-2024', 'aom-70%-ldce-2024', 'AOM 70% LDCE 2024'],
  ['aom-70-percent-ldce-2025-first-batch', 'aom-70%-ldce-2025-first-batch', 'AOM 70% LDCE 2025 First Batch'],
  ['aom-70-percent-ldce-2025-second-batch', 'aom-70%-ldce-2025-second-batch', 'AOM 70% LDCE 2025 Second Batch'],
  ['aom-70-percent-ldce-2025-supplementary', 'aom-70%-ldce-2025-supplementary', 'AOM 70% LDCE 2025 Supplementary'],
  ['aom-30-percent-ldce-2026', 'aom-30%-ldce-2026', 'AOM 30% LDCE 2026'],
].map(([slug, quizId, title]) => ({
  href: `/aom-tests/aom-previous-years-papers/${slug}`,
  title,
  categoryId: quizId,
  quizId,
}))

const QUIZ_SERIES: QuizLink[][] = [
  chapters('/quizzes/accident-manual', 'accident-manual', ACCIDENT_MANUAL_QUIZ_CHAPTERS),
  chapters('/quizzes/block-working-manual', 'block-working-manual', BLOCK_WORKING_MANUAL_QUIZ_CHAPTERS),
  chapters('/quizzes/commercial-department', 'commercial-department', COMMERCIAL_DEPARTMENT_QUIZ_CHAPTERS),
  chapters('/quizzes/disaster-management', 'disaster-management', DISASTER_MANAGEMENT_QUIZ_CHAPTERS),
  chapters('/quizzes/general-subsidiary-rules', 'general-subsidiary-rules', GENERAL_SUBSIDIARY_RULES_QUIZ_CHAPTERS),
  chapters('/quizzes/indian-railways-operating-manual', 'indian-railways-operating-manual', INDIAN_RAILWAYS_OPERATING_MANUAL_QUIZ_CHAPTERS),
  chapters('/quizzes/operating-department', 'operating-department', OPERATING_DEPARTMENT_QUIZ_CHAPTERS),
  [
    {
      href: '/quizzes/railway-gk',
      title: 'Railway GK',
      categoryId: 'railway-gk',
      quizId: 'railway-gk',
    },
  ],
  [
    {
      href: '/quizzes/railway-it-applications',
      title: 'Railway IT Applications',
      categoryId: 'railway-it-applications',
      quizId: 'railway-it-applications',
    },
  ],
  [
    {
      href: '/quizzes/model-schedule-of-powers',
      title: 'Model Schedule of Powers',
      categoryId: 'model-schedule-of-powers',
      quizId: 'model-schedule-of-powers',
    },
  ],
  [
    {
      href: '/quizzes/railway-statistics',
      title: 'Railway Statistics',
      categoryId: 'railway-statistics',
      quizId: 'railway-statistics',
    },
  ],
  chapters('/quizzes/rajabhasha', 'rajabhasha', RAJABHASHA_QUIZ_CHAPTERS),
  chapters(
    '/quizzes/railway-current-affairs-2026',
    'railway-current-affairs-2026',
    RAILWAY_CURRENT_AFFAIRS_2026_QUIZ_MONTHS,
  ),
  ...GENERAL_AWARENESS_QUIZ_TOPICS.map((topic) =>
    topic.quizIds.map((quizId) => ({
      href: `/quizzes/general-awareness/${topic.slug}/${quizId}`,
      title: `${topic.examTitle} — ${formatGeneralAwarenessQuizLabel(quizId)}`,
      categoryId: topic.categoryId,
      quizId,
    })),
  ),
  FINANCIAL_RULES,
  ESTABLISHMENT_RULES,
  LABOUR_LAWS_QUIZZES.map((quiz) => ({
    href: `/quizzes/establishment-rules/labour-laws-acts-rules-codes/${quiz.slug}`,
    title: quiz.title,
    categoryId: quiz.slug,
    quizId: quiz.slug,
  })),
  LEAVE_RULES_1949_QUIZZES.map((quiz) => ({
    href: `/quizzes/establishment-rules/railway-servants-leave-rules-1949/${quiz.slug}`,
    title: quiz.title,
    categoryId: 'railway-servants-leave-rules-1949',
    quizId: quiz.slug,
  })),
  PASS_RULES_1986_QUIZZES.map((quiz) => ({
    href: `/quizzes/establishment-rules/railway-servants-pass-rules-1986/${quiz.slug}`,
    title: quiz.title,
    categoryId: 'railway-servants-pass-rules-1986',
    quizId: quiz.slug,
  })),
  RAILWAY_ALLOWANCES_QUIZZES.map((quiz) => ({
    href: `/quizzes/establishment-rules/railway-allowances/${quiz.slug}`,
    title: quiz.title,
    categoryId: 'railway-allowances',
    quizId: quiz.slug,
  })),
  [
    ['authority-forms', 'Authority Forms'],
    ['authorization-permissions', 'Authorization Permissions'],
    ['numbers-wise', 'Numbers Wise'],
    ['distance-wise', 'Distance Wise'],
    ['gradients-wise', 'Gradients Wise'],
    ['percentage-wise', 'Percentage Wise'],
    ['speed-restrictions', 'Speed Restrictions'],
    ['timings-wise', 'Timings Wise'],
    ['years-wise', 'Years Wise'],
  ].map(([slug, title]) => ({
    href: `/quizzes/aom-special/${slug}`,
    title,
    categoryId: 'aom-special',
    quizId: slug,
  })),
  professionalSubjectQuizzes(),
  numberedTests(
    'aom-finance-establishment-rules-tests',
    'aom-finance-establishment-rules-test',
    'Finance & Establishment Rules Test',
    50,
  ),
  numberedTests(
    'aom-gk-rajabhasha-tests',
    'aom-gk-rajabhasha-test',
    'AOM GK & Rajabhasha Test',
    50,
  ),
  numberedTests(
    'aom-professional-subject-tests',
    'aom-professional-subject-test',
    'AOM Professional Subject Test',
    50,
  ),
  PREVIOUS_PAPERS,
]

export function getNextQuiz(categoryId: string, quizId: string): NextQuiz | null {
  for (const series of QUIZ_SERIES) {
    const index = series.findIndex((item) => item.categoryId === categoryId && item.quizId === quizId)
    if (index < 0) continue
    const next = series[index + 1]
    return next ? { href: next.href, title: next.title } : null
  }
  return null
}
