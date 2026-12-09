import Link from 'next/link'
import {
  BookMarked,
  BookOpenText,
  Building2,
  ClipboardCheck,
  Factory,
  FileSearch,
  Files,
  FileStack,
  Handshake,
  IndianRupee,
  KeyRound,
  Landmark,
  Layers,
  LayoutGrid,
  Library,
  ListChecks,
  NotebookPen,
  Package,
  PiggyBank,
  Receipt,
  Ruler,
  Scale,
  ScrollText,
  ShieldAlert,
  ShieldCheck,
  Warehouse,
} from 'lucide-react'

const financialRuleTopics = [
  {
    href: '/topics/financial-rules/audit-objections-and-draft-paras',
    title: 'Audit objections and draft paras',
    subtitle: 'Audit report and PAC',
    description:
      'Processing and finalising audit objections, inspection reports, and draft paras for the Audit Report and PAC.',
    icon: FileSearch,
    color: 'from-rose-500 to-amber-600',
  },
  {
    href: '/topics/financial-rules/charged-expenditure',
    title: 'Charged expenditure',
    subtitle: 'Charged upon CFI',
    description:
      'Government expenditure is divided into 1. Voted expenditure & 2. Charged Expenditure',
    icon: Scale,
    color: 'from-amber-500 to-emerald-600',
  },
  {
    href: '/topics/financial-rules/classification-of-railway-revenue',
    title: 'Classification of railway revenue',
    subtitle: 'Earnings',
    description:
      'Classification of railway earnings into coaching, goods, sundry, and other revenue heads.',
    icon: IndianRupee,
    color: 'from-cyan-500 to-emerald-600',
  },
  {
    href: '/topics/financial-rules/delegation-of-powers',
    title: 'Delegation of powers',
    subtitle: 'Schedule of powers',
    description:
      'Powers delegated for sanction of expenditure, and the role of finance concurrence before sanction.',
    icon: KeyRound,
    color: 'from-violet-500 to-indigo-600',
  },
  {
    href: '/topics/financial-rules/plan-heads',
    title: 'Plan heads',
    subtitle: 'Works classification',
    description:
      'Plan head codes, source of finance, coordinator details, and related reference tables in one place.',
    icon: BookOpenText,
    color: 'from-emerald-500 to-teal-600',
  },
  {
    href: '/topics/financial-rules/major-heads',
    title: 'Major heads',
    subtitle: 'Core classifications',
    description:
      'Major head references and top-level financial classifications for quick study and future expansion.',
    icon: Files,
    color: 'from-violet-500 to-fuchsia-600',
  },
  {
    href: '/topics/financial-rules/demands',
    title: 'Demands',
    subtitle: 'Grant categories',
    description:
      'Demand-wise financial references, grouped grant topics, and supporting material for study and revision.',
    icon: FileStack,
    color: 'from-amber-500 to-orange-600',
  },
  {
    href: '/topics/financial-rules/depreciation-reserve-fund',
    title: 'Depreciation reserve fund',
    subtitle: 'DRF',
    description: 'Established in 1924 (April 1st) - The Oldest Working Railway Fund',
    icon: PiggyBank,
    color: 'from-sky-500 to-emerald-600',
  },
  {
    href: '/topics/financial-rules/field-book',
    title: 'Field book',
    subtitle: 'Level books',
    description: 'For recording of earth work cross-sections levels by SSE',
    icon: Ruler,
    color: 'from-teal-500 to-sky-600',
  },
  {
    href: '/topics/financial-rules/financial-and-cost-control-in-railway-workshops-sheds-units',
    title: 'Financial and cost control in workshops, sheds and units',
    subtitle: 'Workshop costing',
    description:
      'Financial and cost control in railway workshops, sheds, and production units, including charges to WMS.',
    icon: Factory,
    color: 'from-orange-500 to-amber-600',
  },
  {
    href: '/topics/financial-rules/financial-control-over-stores-expenditure',
    title: 'Financial control over stores expenditure',
    subtitle: 'Inventory and ABC',
    description:
      'Purchase and stores-keeping procedure, inventory control, and ABC analysis of stores expenditure.',
    icon: Warehouse,
    color: 'from-teal-500 to-emerald-600',
  },
  {
    href: '/topics/financial-rules/general-financial-rules',
    title: 'General financial rules',
    subtitle: 'GFR',
    description:
      'General Financial Rules on government financial procedure, propriety, and procurement, including GeM.',
    icon: BookMarked,
    color: 'from-sky-500 to-blue-600',
  },
  {
    href: '/topics/financial-rules/government-accounts',
    title: 'Government accounts',
    subtitle: '3 parts',
    description: 'Consolidated Fund, Contingency Fund, Public Account',
    icon: Library,
    color: 'from-teal-500 to-sky-600',
  },
  {
    href: '/topics/financial-rules/history-book',
    title: 'History book',
    subtitle: 'Road vehicles',
    description: 'Maintained for Road vehicles',
    icon: ScrollText,
    color: 'from-amber-500 to-emerald-600',
  },
  {
    href: '/topics/financial-rules/internal-check',
    title: 'Internal check vs internal audit',
    subtitle: 'Internal audit',
    description: 'Internal Check Vs Internal Audit',
    icon: ClipboardCheck,
    color: 'from-emerald-500 to-amber-600',
  },
  {
    href: '/topics/financial-rules/log-book',
    title: 'Log book',
    subtitle: 'Vehicle maintenance',
    description:
      'Maintaining a vehicle maintenance log book is essential for ensuring the longevity, reliability, and value of your four-wheeler.',
    icon: NotebookPen,
    color: 'from-sky-500 to-teal-600',
  },
  {
    href: '/topics/financial-rules/losses-frauds-and-embezzlements',
    title: 'Losses, frauds and embezzlements',
    subtitle: 'Misappropriation',
    description:
      'Reporting and dealing with losses, frauds, and embezzlement — fraudulent misappropriation of government money.',
    icon: ShieldAlert,
    color: 'from-red-500 to-rose-600',
  },
  {
    href: '/topics/financial-rules/organization-of-cga-and-cag',
    title: 'Organization of CGA and C&AG',
    subtitle: 'Accounts and audit',
    description:
      'Controller General of Accounts maintains the accounts. Comptroller and Auditor General is the supreme audit institution.',
    icon: Building2,
    color: 'from-indigo-500 to-violet-600',
  },
  {
    href: '/topics/financial-rules/primary-units',
    title: 'Primary units',
    subtitle: 'Object heads',
    description:
      'Primary unit references, object head structure, and related financial classification material for study.',
    icon: LayoutGrid,
    color: 'from-pink-500 to-rose-600',
  },
  {
    href: '/topics/financial-rules/railway-budget',
    title: 'Railway budget',
    subtitle: 'Budget structure',
    description:
      'Budget preparation, grants, parliamentary control, propriety standards, and related budget concepts.',
    icon: Landmark,
    color: 'from-cyan-500 to-sky-600',
  },
  {
    href: '/topics/financial-rules/rashtriya-rail-sanraksha-kosh',
    title: 'Rashtriya rail sanraksha kosh',
    subtitle: 'RRSK',
    description: 'Dedicated fund for Railway Safety',
    icon: ShieldCheck,
    color: 'from-amber-500 to-teal-600',
  },
  {
    href: '/topics/financial-rules/revenue-expenditure',
    title: 'Revenue expenditure',
    subtitle: 'Deferred revenue',
    description:
      'Revenue in nature, but the firm derives benefits for a period of more than one year.',
    icon: Receipt,
    color: 'from-lime-500 to-emerald-600',
  },
  {
    href: '/topics/financial-rules/rules-of-allocation',
    title: 'Rules of allocation',
    subtitle: 'Classification of expenditure',
    description:
      'Rules of allocation, classification and control of expenditure, exchequer control, and re-appropriation.',
    icon: Layers,
    color: 'from-emerald-500 to-cyan-600',
  },
  {
    href: '/topics/financial-rules/tenders-and-contracts',
    title: 'Tenders and contracts',
    subtitle: 'Works and stores',
    description:
      'Tender and contract procedure for execution of works and procurement of stores, including M&P and RSP.',
    icon: Handshake,
    color: 'from-amber-500 to-sky-600',
  },
  {
    href: '/topics/financial-rules/two-packet-tender-system',
    title: 'Two packet tender system',
    subtitle: 'Clause No. 7 A',
    description:
      'Main Object: To assess the tenderers technically without being influenced by the financial bids',
    icon: Package,
    color: 'from-sky-500 to-emerald-600',
  },
  {
    href: '/topics/financial-rules/works-programme',
    title: 'Works programme',
    subtitle: 'PWP and FWP',
    description: 'The number of stages in Works Programme.',
    icon: ListChecks,
    color: 'from-emerald-500 to-sky-600',
  },
]


const FinancialRulesPage = () => {
  return (
    <div className="min-h-screen bg-linear-to-br from-emerald-50 via-teal-50 to-cyan-50 py-8 sm:py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 text-center sm:mb-12">
          <h1 className="mb-4 bg-linear-to-r from-emerald-600 via-teal-600 to-cyan-600 bg-clip-text text-3xl font-bold text-transparent sm:mb-6 sm:text-4xl md:text-5xl lg:text-6xl">
            Financial rules
          </h1>

          <div className="mx-auto max-w-3xl rounded-xl border border-white/20 bg-white/80 p-4 shadow-lg backdrop-blur-sm sm:rounded-2xl sm:p-6">
            <p className="mb-3 text-sm text-gray-600 sm:mb-4 sm:text-base md:text-lg">
              Browse the available financial rule topics below. More sections can be added to this grid later without changing the layout.
            </p>
            <p className="text-xs text-gray-500 sm:text-sm">Choose a topic below</p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 sm:gap-6 lg:gap-8">
          {financialRuleTopics.map((topic) => {
            const Icon = topic.icon

            return (
              <div key={topic.href}>
                <div className="flex h-full flex-col overflow-hidden rounded-xl border border-white/20 bg-white/90 shadow-lg backdrop-blur-sm transition-all duration-300 hover:shadow-2xl sm:rounded-2xl">
                  <div className={`relative overflow-hidden bg-linear-to-r ${topic.color} p-4 sm:p-6`}>
                    <div className="absolute inset-0 bg-black/5" />
                    <div className="relative z-10 flex items-start justify-between">
                      <div className="flex-1">
                        <Icon className="mb-2 h-9 w-9 text-white sm:h-10 sm:w-10" strokeWidth={1.75} />
                        <h3 className="mb-1 text-lg font-bold text-white sm:text-xl">{topic.title}</h3>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col p-4 sm:p-6">
                    <p className="mb-2 text-xs font-semibold tracking-wide text-gray-500 uppercase">
                      {topic.subtitle}
                    </p>
                    <p className="mb-4 flex-1 text-sm text-gray-600 sm:text-base">{topic.description}</p>

                    <div className="mt-auto border-t border-gray-200 pt-4">
                      <Link
                        href={topic.href}
                        className={`inline-flex items-center bg-linear-to-r ${topic.color} bg-clip-text text-sm font-semibold text-transparent`}
                      >
                        Open topic
                        <svg className="ml-2 h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M9 5l7 7-7 7"
                          />
                        </svg>
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        <div className="mt-12 text-center">
          <div className="inline-block rounded-xl border border-white/20 bg-white/60 p-6 shadow-lg backdrop-blur-sm">
            <p className="text-sm text-gray-600">
              <span className="font-semibold text-emerald-600">{financialRuleTopics.length}</span> Financial rules{' '}
              topics available
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default FinancialRulesPage
