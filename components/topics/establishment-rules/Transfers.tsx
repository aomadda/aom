import { EstTopicPage, EstCard, EstH2, EstP, EstList, EstTable } from './EstTopicShell'

const Transfers = () => {
  return (
    <EstTopicPage title={`TRANSFERS`}>
      <EstCard>
        <EstP>{`Types, privileges, policy exemptions and joining time`}</EstP>
        <EstList color={0} items={[
          { mark: `1`, text: `Temporary Transfer` },
          { mark: `2`, text: `When the transfer is temporary the same should be mentioned in the transfer order. In such cases the employee is entitled to TA/DA for a period of 180 days after which the transfer will become permanent. The employee will continue to draw HRA/CCA at the rates admissible in respect of his old headquarters. He can retain the Railway quarters at the old station.` },
          { mark: `3`, text: `Permanent Transfer` },
          { mark: `4`, text: `In the case of permanent transfer ordered on administrative ground the employee is eligible for Composite transfer grant, joining time, pass on transfer account, advance of pay equal to one month basic pay. Staff are also transferred to other seniority units on administrative grounds on complaints from Vig/CBI/SPE etc.` },
          { mark: `5`, text: `Request Transfer` },
          { mark: `6`, text: `When a transfer is ordered at the request of the employee, transfer privileges are not admissible. However, in the case of periodical transfer where request of the employee is accepted composite transfer grant is paid. If the order is silent about the nature of the order, it will be construed that it is ordered on administrative grounds. In respect of request transfer from one station to another within the same seniority unit, transfer orders are issued on priority basis.` },
          { mark: `7`, text: `Periodical Transfer` },
          { mark: `8`, text: `Staff occupying sensitive posts and who come in contact with the public, contractors etc. are to be transferred once in every 4 years. In case of clerical staff working in sensitive posts rotational transfer from one section to another or one seat to another will meet the requirement of the periodical transfer.` },
          { mark: `9`, text: `Mutual Transfer` },
          { mark: `10`, text: `Mutual transfer may be allowed even in the intermediate grade where there is no element of direct recruitment. In mutual transfer the employees are given the seniority of the junior. Mutual Transfer if permitted only between the same Communities.` },
          { mark: `11`, text: `Transfer of Trade Union Officials` },
          { mark: `12`, text: `Proposal for transfer of an office bearer should be advised to the union concerned to make alternative arrangements. Union should be allowed to bring the proposal to the notice of DRM/CWM or GM later, if necessary.` },
        ]} />
        <EstList color={1} items={[
          { mark: `1`, text: `In the case of periodical transfer where GM decides not to cancel the order the transfer may be kept pending till next election, subject to a maximum period of one year. If an office bearer is transferred from one section/department within the same office there is no need to inform union.` },
          { mark: `2`, text: `Transfer of union officials on the recommendation of CBI/SPE, can be decided only if the GM has seen the papers.` },
          { mark: `3`, text: `The procedure of advising union about transfer is not necessary in the case of request transfer.` },
          { mark: `4`, text: `Information as usual is to be given to the union in the case of promotional transfer.` },
        ]} />
      </EstCard>

      <EstCard>
        <EstH2 tone={2}>{`Comprehensive Transfer Policy - Exemption from 5 years service condition - [RBE No.12/2017 / PBC No.17/2017]`}</EstH2>
        <EstP>{`No inter railway transfer requests will be considered till completion of five (05) years of joining Railway for non-gazetted employees.`}</EstP>
        <EstP>{`The following categories of transfers in the case of non-gazetted staff will be exempted from the condition of a minimum of five (05) years service.`}</EstP>
        <EstList color={3} items={[
          { mark: `1`, text: `Transfers sought on mutual exchange basis;` },
          { mark: `2`, text: `ii` },
          { mark: `3`, text: `Transfers sought on spouse ground;` },
          { mark: `4`, text: `iii` },
          { mark: `5`, text: `Railway servants who are care-givers to a disabled child and` },
          { mark: `6`, text: `iv` },
          { mark: `7`, text: `Physically handicapped Railway servants.` },
        ]} />
      </EstCard>

      <EstCard>
        <EstH2 tone={4}>{`JOINING TIME`}</EstH2>
        <EstP>{`Joining time is granted to Railway servants on transfer to enable them to join a new post.`}</EstP>
        <EstList color={5} items={[
          { mark: `1`, text: `It is not admissible for temporary transfer.` },
          { mark: `2`, text: `Railway servants are eligible for joining time to take up employment on reduction of establishment or on discharge provided the orders are received while working in old post, otherwise the break will be treated as joining time without pay up to 30 days.` },
          { mark: `3`, text: `Serving Railway servants, State and Central Government employees are entitled for joining time on appointment to Railways through competitive examinations. Temporary Railway servants with less than 3 years of service are eligible for joining time without pay.` },
          { mark: `4`, text: `Joining time commences from the date of relief if the charges are handed over in the forenoon and from the next day if the charges are handed over in the afternoon.` },
          { mark: `5`, text: `The joining time is calculated from old head quarters or tour station for all purposes.` },
          { mark: `6`, text: `Not more than one day joining time is admissible for transfer within the same station or where no change of residence is involved. Same station for this purpose includes areas falling within the localities of Municipality, Corporation, Suburban limits, Cantonment and other notified areas.` },
          { mark: `7`, text: `Joining time on account of transfer is admissible provided if change of residence is involved with reference to the distance between old and new station. It is allowed at the following rate.` },
        ]} />
        <EstP>{`Joining Time Rate:`}</EstP>
        <EstTable headers={[`Distance`, `Days`]} rows={[
          [`{row.distance}`, `{row.days}`],
        ]} />
        <EstP>{`* In the case of travel by air, joining time will be limited to 12 days.`}</EstP>
        <EstP>{`Additional Rules:`}</EstP>
        <EstList color={6} items={[
          { mark: `1`, text: `Distance means the actual distance and not the weighted distance for the joining time.` },
          { mark: `2`, text: `Extension of joining time is allowed in special circumstances to Gr. C & D employees up to 30 days by DRM/HOD. Railway Board can allow extension beyond 30 days.` },
          { mark: `3`, text: `Extensions are calculated by adding eight days for preparation plus reasonable transit time, holidays, allowance for unavoidable detention due to disruption to transport, strike, natural calamities and time spent for catching connecting trains etc.` },
          { mark: `4`, text: `When holidays follow joining time, it is deemed as extended one.` },
          { mark: `5`, text: `When transfer order is modified by posting the Railway servant to a new station during transit, a fresh spell of joining time from the following day of the receipt of revised order is admissible.` },
          { mark: `6`, text: `Unavailed joining time can be credited to the LAP subject to the restrictions on the accumulation of LAP.` },
          { mark: `7`, text: `Joining time can be combined with all kinds of leave, vacation and holidays. It cannot be combined with CL and SCL.` },
          { mark: `8`, text: `Joining time is regarded as duty. Railway servants on joining time are eligible for Pay, DA, HRA, and CCA etc. as drawn in the old post.` },
          { mark: `9`, text: `The old station is the head quarters of the Railway servant during joining time.` },
          { mark: `10`, text: `At the time of deputation joining time will be allowed as provided in the Department / Organisation of joining unless different provisions are agreed mutually. (Rul 1101 to 1115 of IREC - 1)` },
        ]} />
      </EstCard>
    </EstTopicPage>
  )
}

export default Transfers
