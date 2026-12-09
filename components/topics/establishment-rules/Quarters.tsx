import { EstTopicPage, EstCard, EstH2, EstH3, EstP, EstList, EstTable } from './EstTopicShell'

const Quarters = () => {
  return (
    <EstTopicPage title={`QUARTERS`}>
      <EstCard>
        <EstP>{`Types of Accommodation and Eligibility`}</EstP>
        <EstTable headers={[`SI.No`, `Category of Staff`, `Entitlement`]} rows={[
          [`{row.slNo}`, `{row.category}`, `{row.entitlement}`],
        ]} />
        <EstList color={0} items={[
          { mark: `1`, text: `Up to GP 1800 / Level 1` },
          { mark: `2`, text: `Type I` },
          { mark: `3`, text: `GP 1900- 2400 / Level 2 - 4` },
          { mark: `4`, text: `Type II` },
          { mark: `5`, text: `GP 2800- 4200 / Level 5 - 6` },
          { mark: `6`, text: `Type III` },
          { mark: `7`, text: `Non gazetted above 4200 GP / Level 7-9` },
          { mark: `8`, text: `Type IV` },
          { mark: `9`, text: `Gazetted with less than GP 6600 / upto Level 10` },
          { mark: `10`, text: `Type IV` },
          { mark: `11`, text: `Gazetted with 6600 GP / Level 11` },
          { mark: `12`, text: `Type IV spl.` },
          { mark: `13`, text: `Gazetted with more than GP 6600 / above Level 12` },
          { mark: `14`, text: `Type V` },
        ]} />
      </EstCard>

      <EstCard>
        <EstH2 tone={1}>{`Retention of Railway quarter on transfer, deputation, retirement etc.`}</EstH2>
        <EstP>{`The instructions contained in Board's letter of even number dated 01.06.2001 (RBE No. 100/2001) regarding retention of Railway quarter on transfer, deputation, retirement etc. have been reviewed in Ministry of Railways and full Board have decided to partially modify provisions mentioned in para 1(a) and para 5.1 of the above-mentioned instructions as under.`}</EstP>
        <EstH3 tone={2}>{`1. Permanent Transfer`}</EstH3>
        <EstList color={3} items={[
          { mark: `i`, text: `A Railway employee on transfer from one station to another which necessitates change of residence, may be permitted to retain the railway accommodation at the former station of posting for a period of two months on payment of normal licence fee plus six months on payment of double licence fee.` },
          { mark: `ii`, text: `Further extension beyond the aforesaid period may be granted on educational ground only as mentioned below:` },
          { mark: `3`, text: `Academic session` },
        ]} />
        <EstP>{`To cover the current academic session (i.e. end of the academic/scholastic session) plus 15 days. The end of academic/scholastic session shall, in this case, mean "last paper of annual examination."`}</EstP>
        <EstList color={4} items={[
          { mark: `1`, text: `Class 9th / 11th` },
        ]} />
        <EstP>{`When the ward of the railway employee is studying in Class 9th or Class 11th, retention of railway accommodation may be allowed on educational ground to cover the current academic session and also the next academic session (examination) of the ward, till end of the academic/scholastic session of class 10th or 12th respectively plus 15 days.`}</EstP>
        <EstList color={5} items={[
          { mark: `iii`, text: `Beyond the permitted/permissible limits, however no further extension will be allowed on any ground whatsoever. Therefore, no request or representation on this score shall be entertained. For all occupations beyond the permitted period, immediate action should be taken to cancel the allotment, declare the occupation as unauthorised and initiate eviction proceedings, charging damage rent for the over-stay.` },
        ]} />
        <EstH3 tone={6}>{`2. Retirement`}</EstH3>
        <EstP>{`Railway employees on retirement, including voluntary retires and those retired compulsorily, may be permitted to retain non-earmarked Railway accommodation for a period of 4 months on payment of normal rent/flat rate of licence fee and the next 4 months on payment of special fee, i.e. double the normal rent or double the flat rate of licence fee. This is also applicable to audit staff doing Railway audit work. The cases of retirement on medical invalidation grounds are also to be treated at par with normal retirement.`}</EstP>
      </EstCard>
    </EstTopicPage>
  )
}

export default Quarters
