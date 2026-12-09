import { EstTopicPage, EstCard, EstH2, EstH3, EstP, EstList } from './EstTopicShell'

const HumanResourceManagementSystem = () => {
  return (
    <EstTopicPage title={`HRMS`}>
      <EstCard>
        <EstP>{`Human Resource Management System`}</EstP>
        <EstList color={0} items={[
          { mark: `1`, text: `On 21st February 2020, the Chairman, Railway Board launched the Human Resource Management System (HRMS) Mobile App. Indian Railways Department Accounting Information and Management System (AIMS) and Centre for Railway Information System (CRIS) have jointly developed the HRMS Mobile App.` },
          { mark: `2`, text: `It provides self-service to 13 lakh employees of Indian Railways, which is the 8th largest employer in the world and 4th largest railway network.` },
          { mark: `3`, text: `Indian Railways employees can view their monthly pay slip, tax forms, Form 16, payment of bills, career development search, Provident Fund, Loans & Advances, Income Tax details and more.` },
        ]} />
      </EstCard>

      <EstCard>
        <EstH2 tone={1}>{`AIMS HRMS Portal - Registration Process:`}</EstH2>
        <EstList color={2} items={[
          { mark: `1`, text: `AIMS has initiated the online registration process for AIMS HRMS portal. Indian Railways employees who wish to use AIMS services are advised to follow the process given below.` },
          { mark: `2`, text: `Visit the official AIMS portal using the URL link as- 'aims.indianrailways.gov.in'.` },
          { mark: `3`, text: `After the Railway employee HRMS page loads, click on "Employee Self Service".` },
        ]} />
      </EstCard>

      <EstCard>
        <EstH2 tone={3}>{`Process:`}</EstH2>
        <EstList color={4} items={[
          { mark: `1`, text: `Unit Admin:` },
          { mark: `2`, text: `Unit Admin creates Grievance Incharge Officer (GIO), who becomes the Personal Branch Officer.` },
          { mark: `3`, text: `GIO:` },
          { mark: `4`, text: `GIO creates Grievance Welfare Members (GWM), who are staff personnel in the Personal Branch Department, and are responsible for managing the Grievance Cell of their unit.` },
          { mark: `5`, text: `QWM:` },
          { mark: `6`, text: `QWM will create the necessary roles for grievance management at the unit level.` },
          { mark: `7`, text: `a) Dept. Dealing Clerks (DDC):` },
          { mark: `8`, text: `Creates Department Dealing Clerks (DDC) for handling grievances pertaining to various departments.` },
          { mark: `9`, text: `b) Welfare Inspector:` },
          { mark: `10`, text: `Assigns stations/offices/bill-units ('Beat Combination') to each Welfare Inspector in the unit.` },
        ]} />
      </EstCard>

      <EstCard>
        <EstH2 tone={5}>{`Grievance Process:`}</EstH2>
        <EstList color={6} items={[
          { mark: `1`, text: `Employee grievance registration and history: Employee can login and register his grievance through "Register Grievances" menu. They can also view the history of all grievances submitted by them and withdraw the grievance using this menu.` },
          { mark: `2`, text: `Grievance reaching Welfare Inspector: After the employee submits his grievance, based on 'Beat Combination', it reaches the concerned Welfare Inspector for processing.` },
          { mark: `3`, text: `Forwarding by Welfare Inspector to GDC: Welfare Inspector reviews the grievance and forwards it to the concerned Grievance Dealing Clerk (GDC) for redressal. At this level, the employee has the option to return the grievance, and grievances can also be returned through GDCs.` },
          { mark: `4`, text: `Grievance processing and closure by GDC: Grievance Dealing Clerk (GDC) processes the grievance and records the closure details. Required closure document can be uploaded and the grievance can be closed or forwarded to the next level.` },
          { mark: `5`, text: `Levels of forwarding: Maximum of 3 levels of forwarding are allowed.` },
          { mark: `6`, text: `Grievance pertaining to other department: If the grievance pertains to another department, GWI (Grievance Welfare Inspector) selects the concerned department and forwards it to the same.` },
          { mark: `7`, text: `Grievance reaching Dept. Dealing Clerk: This grievance reaches the Department Dealing Clerk already created by Grievance Welfare Member.` },
          { mark: `8`, text: `Further forwarding by Dept. Dealing Clerk: Department Dealing Clerk can process the case by forwarding to the next level Dealing Clerks.` },
          { mark: `9`, text: `Grievance pertaining to other unit: If the grievance pertains to another unit, GWI (Grievance Welfare Inspector) selects the concerned unit and forwards it to the same.` },
          { mark: `10`, text: `Grievance reaching Welfare Cell login: This grievance reaches the Welfare Cell login of that particular unit, where any Welfare Cell member can further process it for scrutiny and redressal.` },
          { mark: `11`, text: `Grievances not assigned to Welfare Inspector: Grievances submitted by employees for whom Beat Combination is not assigned are available in the Welfare Cell. In-charge Officer or Welfare Cell member can assign such grievance to the concerned Welfare Inspector or Dealing Clerk of Establishment Section.` },
          { mark: `12`, text: `Grievance Cell members and reports: All Grievance Cell members, Unit Admin, Grievance Dealing Clerks (Unit Admin and Grievance Cell members only those they handle) can view the following reports for the entire unit and Dealing Clerk and Welfare Inspector:` },
          { mark: `13`, text: `Dashboard Report: It gives total grievances submitted for that unit, total pending, total closed - which can be further drilled down to individual grievance level based on grievance type.` },
          { mark: `14`, text: `Grievance Status Report: It gives total grievances, closed in time, not closed in time, pending 15 days, pending 15 to 30 days, pending 30 to 45 days, pending 45 to 60 days, pending more than 60 days.` },
        ]} />
      </EstCard>

      <EstCard>
        <EstH2 tone={7}>{`IPAS ID:`}</EstH2>
        <EstP>{`IPAS ID is our PF number or Employee number, which is available in the salary slip. It can also be asked from the Accounts Section. Enter your IPAS ID in the box and click on the "Go" button.`}</EstP>
      </EstCard>

      <EstCard>
        <EstH2 tone={8}>{`To get Salary Slip in HRMS:`}</EstH2>
        <EstP>{`Click on the Pay Slip link and it will take you to the Pay Slip browser window. In the Pay Slip browser window we find the Year and Month dropdown menu, select the desired year and month, and click Submit. After submitting it will show you the Pay Slip row and click on View to take the Pay Slip printout.`}</EstP>
      </EstCard>

      <EstCard>
        <EstH2 tone={9}>{`HRMS FOR RAILWAY EMPLOYEE`}</EstH2>
        <EstH3 tone={0}>{`HRMS Manuals and Guidelines for Indian Railway Employees:`}</EstH3>
        <EstP>{`Basic data entry of around 97% railway employees has been completed in Employee master and E-Service record modules of HRMS which had been launched last year.`}</EstP>
        <EstH3 tone={1}>{`Why HRMS for Railway Employees?`}</EstH3>
        <EstP>{`Human Resource Management System (HRMS) will allow Railway employees to view their details related to their Increments, Promotions, Awards, Transfers, Postings, Leave, Training, and composition of Family as per records and Nominations for retirement benefits. This information is not readily available to employee at present. It brings transparency to administration.`}</EstP>
        <EstP>{`HRMS Manuals and Guidelines are very helpful in understanding the use of HRMS portal.`}</EstP>
        <EstH3 tone={2}>{`Guidelines for updating Executive SR:`}</EstH3>
        <EstP>{`Executive Record sheet is initiative to capture and display data related to service history of officers of Indian Railways. It has information about Basic details of Officers along with their educational qualification, experience, trainings, awards and publication.`}</EstP>
        <EstH3 tone={3}>{`Guidelines for Settlement Module:`}</EstH3>
        <EstList color={4} items={[
          { mark: `1`, text: `On an average, approximately 30 thousand employees superannuate from different Units of Indian Railways every year. The processes followed to finalise settlement claim of an employee is cumbersome. This web-based Settlement System under HRMS enables the authorities to finalise the settlement of superannuating employee with ease and convenience.` },
          { mark: `2`, text: `The Settlement System under HRMS displays notification alert to the concerned Service Record Dealing Clerk (SR-DC) to initiate Settlement Process for the employee due to superannuate in next 6 months.` },
          { mark: `3`, text: `The Settlement System partly pre-populates the Service Record Summary form and presents it before the SR-DC. SR-DC fills in the required information and submits it to the Service Record Verifying Authority (SR-VA) for verification.` },
          { mark: `4`, text: `SR-VA verifies the service record summary form and forwards it to Service Record Accepting Authority for approval. If found incorrect, SR-VA returns the form with remark to the SR-DC, for necessary correction. SR-VA accepts the Service Record Summary Form if found correct or else returns to the SR-DC for necessary correction. The approved Service Record Summary Form is sent to Settlement Section for necessary action.` },
        ]} />
      </EstCard>

      <EstCard>
        <EstH2 tone={5}>{`Salient Features of Office Order Module:`}</EstH2>
        <EstList color={6} items={[
          { mark: `1`, text: `Office order module captures all career events of an employee from Entry in IR to Exit.` },
          { mark: `2`, text: `It generates all office orders and simultaneously updates all data in HRMS /IPAS with trigger of joining / relieving date entry.` },
          { mark: `3`, text: `Transparency in terms of instant availability of office order to all stake holders including employee concerned through SMS and reflection on the dashboard of all concerned.` },
          { mark: `4`, text: `Use of QR code which contains information of Office Order attributes and a link to view the actual office Order. It makes the system tamper proof.` },
          { mark: `5`, text: `Option to use Voice-to-text feature. Using this a user will be able to enter details in Pre-text and Post-text Option to create Customized templates for use with different kinds of Office Orders.` },
          { mark: `6`, text: `Auto-fetching of existing details (Name, deptt, designation, pay level etc) of employee involved in the Office Order.` },
          { mark: `7`, text: `Bilingual format (Office Order are available in English and Hindi)` },
          { mark: `8`, text: `Security with use of DSC by the Accepting Authority while issuing Office Order. Can be made available to general public, if desired.` },
        ]} />
      </EstCard>

      <EstCard>
        <EstH2 tone={7}>{`Guidelines for APAR Module:`}</EstH2>
        <EstP>{`APAR module on HRMS portal is applicable for only Non-Gazetted employees of Indian Railways.`}</EstP>
        <EstP>{`Gazetted officers including Group-'B' officers have to fill their APAR on SPARROW website.`}</EstP>
      </EstCard>

      <EstCard>
        <EstH2 tone={8}>{`Salient Features of E-APAR Module:`}</EstH2>
        <EstList color={9} items={[
          { mark: `1`, text: `It has all the features of SPARROW and has provided facility beyond that for ease of use of all stake holders in terms of writing APAR for non-gaz employees of all departments of IR.` },
          { mark: `2`, text: `Bilingual format (Office Order are available in English and Hindi) Option to create Customized templates for use with different kinds of rating of an APAR. (e.g. for Very Good, Outstanding etc).` },
          { mark: `3`, text: `Option to use Voice-to-text feature. Using this, user will be able to enter details against any attribute of APAR.` },
          { mark: `4`, text: `Predictive text feature for input. User will get a list of possible texts based on part of text typed to make the experience of writing APAR smooth.` },
          { mark: `5`, text: `Auto mapping of APAR format to employee based on Pay Level, Designation and Department. Auto-fetching of existing details (Name, deptt, designation, pay level etc) as Part-I, Personal Data of APAR Security – Comments and grading by Reporting, Reviewing and Accepting Officer is stored in encrypted format with their respective DSC.` },
          { mark: `6`, text: `Final APAR in PDF format is digitally signed by the Accepting Authority.` },
          { mark: `7`, text: `Transparency – Concerned employee will get instant message as soon as APAR is accepted. Employee will be able to view the final Accepted copy in his/her HRMS account.` },
          { mark: `8`, text: `Multiple MIS can be generated based on available data for monitoring the progress of APAR.` },
        ]} />
      </EstCard>

      <EstCard>
        <EstH2 tone={0}>{`How to Login on HRMS Railway Employee application?`}</EstH2>
        <EstP>{`If you are a first time User on HRMS Railway Employee portal, and don't know how to login on HRMS?`}</EstP>
        <EstP>{`Then there is a simple step by step guide to Login on HRMS Railway Employee application.`}</EstP>
      </EstCard>

      <EstCard>
        <EstH2 tone={1}>{`How to Reset HRMS password?`}</EstH2>
        <EstP>{`If you are a Railway Employee and a registered user on HRMS portal of Indian Railways and suppose you have forgotten the password for it, then you no need to worry.`}</EstP>
        <EstP>{`HRMS Password can be easily reset by following simple steps.`}</EstP>
      </EstCard>

      <EstCard>
        <EstH2 tone={2}>{`HRMS Helpdesk:`}</EstH2>
        <EstP>{`In case of any issues please reach out to HRMS helpdesk:`}</EstP>
        <EstList color={3} items={[
          { mark: `1`, text: `HRMS application related issue @ 778690452, 9971535534, 7982542883` },
          { mark: `2`, text: `For OTP @ 7267910583, 9953780947` },
          { mark: `3`, text: `For ePass related enquiry @ 9891643886, 9069161539, 9971168228` },
          { mark: `4`, text: `Write to us at irhrms@cris.org.in` },
        ]} />
      </EstCard>
    </EstTopicPage>
  )
}

export default HumanResourceManagementSystem
