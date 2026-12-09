import { FinTopicPage, FinCard, FinP, FinList } from '@/components/topics/financial-rules/FinTopicShell'

export const metadata = {
  title: 'Charged expenditure | AOM Adda',
}

const chargedItems = [
  'President of India and its Office expenditure',
  'Pay & allowances of Vice President of India, Speaker, Dy. Speaker, C&AG, Supreme Court and High Court judges.',
  'Any sum required to satisfy any Judgment, Decree or Award or any Court or Arbitral Tribunal (not Awards by the Arbitrators appointed by GM)',
  'Debt charges for which the Govt of India is liable (inc: Interest & Repayment of Loans) - Examples are World Bank Loan & JICA (Japan International Cooperation Agency) loan taken for the construction of Dedicated Freight Corridor. Because the Govt cannot afford to delay the Loans repayment.',
  'Any other expenditure declared by the Constitution or by Parliament to be so charged.',
]

const corrections = [
  'Arbitration Award made by the Railway Arbitrator comes under Chargeable expenditure. - It is incorrect. The correct one is, comes under Voted Expenditure.',
  'Pay & Allowances of the Officers and Staff of Audit Dept comes under Chargeable Expenditure. The correct one is it comes under Voted expenditure duly allocated to the erstwhile Demand No.02 - Miscellaneous Expenditure (General) under Major Head 3001).',
  'However Pay & allowances of C&AG and its establishment (office) including Dy.C&AG comes under Chargeable Expenditure',
  'Chargeable expenditure is charged to the Contingency Fund of India. The correct one is the CFI Consolidated Fund of India (Authority: Article 302 of the Constitution of India)',
]

const ChargedExpenditurePage = () => {
  return (
    <FinTopicPage title="Charged expenditure">
      <FinCard>
        <FinP>Government expenditure is divided into 1. Voted expenditure & 2. Charged Expenditure</FinP>
        <FinP>Voted - Made from CFI – Consolidated Fund of India .</FinP>
        <FinP>Charged – Charged upon CFI - Consolidated Fund of India</FinP>
        <FinP>
          Para 302 of Finance Code & Article 112 (2) of Constitution of India prescribes estimates of
          expenditure embodied in the Annual financial statement i.e., Annual Budget shall show separately
          i.e.,
        </FinP>
        <FinP>
          Charged expenditure - the amounts required to meet expenditure charged upon the Consolidated Fund
          of India &
        </FinP>
        <FinP>
          Voted expenditure - the amounts required to meet other expenditure proposed to be made from the
          Consolidated Fund of India.
        </FinP>
        <FinP>
          Article 113 (1) the Constitution of India: The estimates of expenditure CHARGED upon the Consolidated
          Fund of India shall not be submitted to the Vote of Parliament&quot;. However Parliament may discuss it.
        </FinP>
        <FinP>
          <strong className="font-semibold">Rationale:</strong> The idea behind charging certain
          expenditures is to protect important constitutional offices and their functioning from being influenced
          by political considerations. By exempting them from the vote of Parliament, the Constitution ensures
          financial autonomy for key branches of government like the judiciary, the President’s office, and
          constitutional authorities like the CAG.
        </FinP>
        <FinP>
          The meaning of &quot;Charge&quot; (adjective) is &quot;to impose on&quot;. In reality too, Charged
          expenditure is imposed on the Consolidated Fund of India instead of obtaining the approval of
          Parliament.
        </FinP>
        <FinP>
          The concept of Charged expenditure and its specific privilege is operational in European countries too.
        </FinP>
        <FinList color={3} items={chargedItems.map((text, index) => ({ mark: String(index + 1), text }))} />
      </FinCard>
      <FinCard>
        {corrections.map((item) => (
          <FinP key={item}>{item}</FinP>
        ))}
      </FinCard>
    </FinTopicPage>
  )
}

export default ChargedExpenditurePage
