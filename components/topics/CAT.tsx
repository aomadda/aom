import { EstTopicPage, EstCard, EstH2, EstH3, EstP } from '@/components/topics/establishment-rules/EstTopicShell'

const CentralAdministrativeTribunal = () => {
  return (
    <EstTopicPage title={`CENTRAL ADMINISTRATIVE TRIBUNAL`}>
      <EstCard>
        <EstH3 tone={0}>{`Introduction:`}</EstH3>
        <EstP>{`Article 323 A (1) of the Constitution, added in 1976, empowers Parliament to establish Tribunals for disputes related to recruitment and service conditions of public service personnel. The Administrative Tribunal Act 1985 was enacted, outlining the Tribunal's composition, qualifications, and appointment of officers. The Administrative Tribunal acts as an alternative, not supplementary, to the High Court.`}</EstP>
        <EstH3 tone={1}>{`Jurisdiction & Functioning:`}</EstH3>
        <EstP>{`After its constitution, the Tribunal assumed the role of the final arbiter for government servant recruitment and service matters, excluding civil court jurisdiction (including High Courts). It was set up to expedite case disposal and enhance justice quality. Justice V.S. Malimath noted that courts previously viewed cases "With a legalistic angle alone, without proper understanding of the Administrative angle." This issue was addressed by including an Administrative member in each Bench.`}</EstP>
        <EstP>{`The document stresses that administrative orders should be clearly presented in reply statements to explain why an applicant's prayer cannot be granted.`}</EstP>
      </EstCard>

      <EstCard>
        <EstH2 tone={2}>{`Application:`}</EstH2>
        <EstH3 tone={3}>{`Filing an Application:`}</EstH3>
        <EstP>{`Any person aggrieved by an order can apply to the Tribunal to redress grievances. The Tribunal's jurisdiction covers both actual employment and recruitment-related matters.`}</EstP>
        <EstH3 tone={4}>{`Admissibility:`}</EstH3>
        <EstP>{`An application is generally not admitted unless the applicant has exhausted all available remedies under relevant service rules. However, this rule is not absolute, and the Tribunal may accept applications in extraordinary circumstances.`}</EstP>
        <EstH3 tone={5}>{`Deemed Availment of Remedies:`}</EstH3>
        <EstP>{`A person is considered to have exhausted remedies if a final order has been issued by the Government, authority, officer, or other competent person, rejecting an appeal or representation related to their grievances under applicable rules.`}</EstP>
        <EstH3 tone={6}>{`Limitation Period:`}</EstH3>
        <EstP>{`If no final order has been made by the Government or other authority, an application can be made, but if a period of six months has expired since the appeal or representation was made, it will not be entertained. The Act also specifies a limitation period beyond which applications are not entertained under normal circumstances.`}</EstP>
      </EstCard>

      <EstCard>
        <EstH2 tone={7}>{`Procedure:`}</EstH2>
        <EstH3 tone={8}>{`Procedural Guidelines:`}</EstH3>
        <EstP>{`The Tribunal is not bound by the Civil Procedure Code 1908 but is guided by the principles of Natural Justice. It has the power to regulate its own procedure and aims to decide applications expeditiously. Parties can appear in person or be represented by a lawyer.`}</EstP>
        <EstH3 tone={9}>{`Judicial Review:`}</EstH3>
        <EstP>{`The Supreme Court, in the case of Union of India Vs. Parmananda, held that the Tribunal must adhere to the limits of judicial review. Appeals against the Tribunal's decisions are prescribed under Article 136 of the Constitution.`}</EstP>
        <EstH3 tone={0}>{`Interim Orders:`}</EstH3>
        <EstP>{`Interim orders (injunctions, stays, or other) require a copy of the application and other documents to be furnished to the opposing party, who must be given an opportunity to be heard. However, in exceptional cases, the Tribunal can waive this procedure.`}</EstP>
        <EstH3 tone={1}>{`Ex-parte Interim Orders:`}</EstH3>
        <EstP>{`Despite legal provisions to the contrary, ex-parte interim orders (staying administrative actions) are frequently issued. Such orders are valid for 14 days. The law requires the administration to approach the CAT within 14 days to present their viewpoint and seek vacation of these interim stay orders.`}</EstP>
      </EstCard>
    </EstTopicPage>
  )
}

export default CentralAdministrativeTribunal
