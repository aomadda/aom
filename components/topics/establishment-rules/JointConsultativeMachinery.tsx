import { EstTopicPage, EstCard, EstH2, EstP, EstList } from './EstTopicShell'

const JointConsultativeMachinery = () => {
  return (
    <EstTopicPage title={`What is Joint Consultative Machinery?`}>
      <EstCard>
        <EstP>{`The scheme of Joint Consultative Machinery is a platform for constructive dialogue between the representatives of the staff side and the official side for peaceful resolution of all disputes between the Government as employer and the employees.`}</EstP>
        <EstP>{`The scheme was introduced in 1966 with the objectives of promoting harmonious relations and securing the greatest measure of cooperation between the Central 1 Government as the employer and the employees in matters of common concern and with the object of further increasing the efficiency of the public service combined with the well being of those employed.`}</EstP>
        <EstP>{`The scheme is a non statutory one mutually agreed upon between the staff side and the official side.`}</EstP>
      </EstCard>

      <EstCard>
        <EstH2 tone={0}>{`What is the applicability of the JCM Scheme?`}</EstH2>
        <EstP>{`The scheme covers all regular civil employees of the Central Government, except:`}</EstP>
        <EstList color={1} items={[
          { mark: `a`, text: `The Class -I services;` },
          { mark: `b`, text: `The Class-II services, other than the Central Secretariat Services and the other comparable services in the headquarters organisation of the Government;` },
          { mark: `c`, text: `Persons in industrial establishments employed mainly in managerial or administrative capacity, and those who being employed in supervisory capacity drawing salary going beyond grade pay of Rs.4200/- per month;` },
          { mark: `d`, text: `Employees of the Union Territories; and` },
          { mark: `e`, text: `Police personnel.` },
        ]} />
      </EstCard>

      <EstCard>
        <EstH2 tone={2}>{`What is the structure of the Joint Councils under the JCM Scheme?`}</EstH2>
        <EstP>{`The scheme provides for setting up of Joint Councils at the National, Departmental and Regional / Office levels. The National Council, chaired by the Cabinet Secretary, is the apex body.`}</EstP>
      </EstCard>

      <EstCard>
        <EstH2 tone={3}>{`How are staff side members selected for various Joint Councils?`}</EstH2>
        <EstP>{`The representatives of the staff side for various Joint Councils are chosen / selected from members of the recognized service associations/ unions.`}</EstP>
      </EstCard>

      <EstCard>
        <EstH2 tone={4}>{`What is the time schedule for holding meetings of the National/Departmental Councils?`}</EstH2>
        <EstP>{`As per the JCM Scheme, ordinary meeting of the National Council/ Departmental Council may be held as often as necessary as but not less than once in four months.`}</EstP>
      </EstCard>

      <EstCard>
        <EstH2 tone={5}>{`How recognition is granted to the staff associations?`}</EstH2>
        <EstP>{`The Department of Personnel & Training being the nodal department for matters relating to Joint Consultative Machinery and Compulsory Arbitration, has notified Central Civil Services (Recognition of Associations) Rules, 1993 for the purpose of granting recognition to various service associations. Recognition is actually granted by the concerned Ministry/ Department in accordance with the CCS (RSA) Rules, 1993. In case of any doubt or confusion, the matter is referred to the JCA Section of the Department of Personnel & Training for clarification/ advice.`}</EstP>
      </EstCard>

      <EstCard>
        <EstH2 tone={6}>{`What are the facilities available to recognised associations?`}</EstH2>
        <EstP>{`The recognized associations/ unions enjoy certain facilities like:`}</EstP>
        <EstList color={7} items={[
          { mark: `a`, text: `Negotiations with the employer;` },
          { mark: `c`, text: `Provision of accommodation for the associations subject to availability;` },
          { mark: `d`, text: `Facility of special casual leave up to 20 days in a year to the office bearers of the associations.` },
          { mark: `e`, text: `Payment of T.A/ D.A for attending officially sponsored meetings; and` },
          { mark: `f`, text: `Facility of seeking transfer of Chief Executive of the Union / association to the Headquarters of the appropriate head of administration.` },
        ]} />
      </EstCard>

      <EstCard>
        <EstH2 tone={8}>{`What will happen if there is no agreement between the staff and the official side?`}</EstH2>
        <EstP>{`If there is no agreement between the staff and the official side on an arbitrable issue, then the matter is to be referred to the Board of Arbitration if so desired by the staff side.`}</EstP>
      </EstCard>

      <EstCard>
        <EstH2 tone={9}>{`What are the issues on which arbitration is possible?`}</EstH2>
        <EstP>{`The arbitration is limited to the following issues:`}</EstP>
        <EstList color={0} items={[
          { mark: `a`, text: `Pay and allowances;` },
          { mark: `b`, text: `Weekly hours of work ; and` },
          { mark: `c`, text: `Leave` },
        ]} />
      </EstCard>

      <EstCard>
        <EstH2 tone={1}>{`Is the award given by the Board of Arbitration binding on the parties?`}</EstH2>
        <EstP>{`The award given by the Board of Arbitration is binding on the Government as well as the staff side subject to the overriding authority of the Parliament. The award can be modified/ rejected only with the approval of the Parliament through a formal resolution on grounds affecting national economy or social justice.`}</EstP>
      </EstCard>
    </EstTopicPage>
  )
}

export default JointConsultativeMachinery
