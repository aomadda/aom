import { EstTopicPage, EstCard, EstH2, EstP, EstList } from '@/components/topics/establishment-rules/EstTopicShell'

const PublicComplaints = () => {
  return (
    <EstTopicPage title={`PUBLIC COMPLAINTS`}>
      <EstCard>
        <EstP>{`Complaints arise when there is deficiency in service. Customer grievances are the feedback on the quality of service. They are the mirrors through which self-analysis can be done to improve the quality in service rendered.`}</EstP>
      </EstCard>

      <EstCard>
        <EstH2 tone={0}>{`Redressal Machinery:`}</EstH2>
        <EstList color={1} items={[
          { mark: `1`, text: `Public Grievances Redressal Machinery is functioning under the Director, Public Grievances who is also the AGM assisted by Joint Director at the Zonal Hqrs.` },
          { mark: `2`, text: `At the Divisional level this machinery is functioning under the control of ADRM, who is the chairman of public grievances.` },
          { mark: `3`, text: `Complaints books are available at all Railway Stations - Booking Offices, major Goods Sheds, Parcel Offices, Enquiry, Reservation Offices.` },
          { mark: `4`, text: `Pantry Cars, Guards of all Non- Suburban passenger carrying trains carry complaint books` },
          { mark: `5`, text: `Passenger having grievances or suggestions can record their complaints/suggestions in these Complaint Books.` },
        ]} />
      </EstCard>

      <EstCard>
        <EstH2 tone={2}>{`Complaint Book:`}</EstH2>
        <EstList color={3} items={[
          { mark: `1`, text: `Available in sets of 3 folios- Original-record, duplicate - sent to Division, triplicate-complainant` },
          { mark: `2`, text: `Reply from ADRM is pasted at the Reverse of the Original Folio and a copy to be filed in Master file.` },
          { mark: `3`, text: `The Index page has to updated with all relevant particulars` },
          { mark: `4`, text: `All complaints registered are to be forwarded to DRM/General/MAS within 24 hours by the SS/SM-In Charge/ Senior Supervisor concerned along with Covering letter/ Statement of the Staff concerned.` },
          { mark: `5`, text: `Reply to complaint - Target dates` },
          { mark: `6`, text: `Without enquiry - 15 days (7 days prescribed in Southern Railway)` },
          { mark: `7`, text: `When enquiry is warranted - 30days` },
          { mark: `8`, text: `Complaint Books are to be displayed at a prominent place on a Desk at the Station Master/ Senior Supervisor's Office with Legend Complaints-cum-suggestion book available here.` },
          { mark: `9`, text: `All efforts are to be taken to attend to the customer with courtesy and politeness. If unable to resolve his Grievance, the complaint Book should be handed over to him without any hesitation.` },
        ]} />
      </EstCard>

      <EstCard>
        <EstH2 tone={4}>{`Other channels for lodging complaints:`}</EstH2>
        <EstList color={5} items={[
          { mark: `1`, text: `Integrated Helpline - 139` },
          { mark: `2`, text: `CPGRAMS - www.pgportal.gov.in` },
          { mark: `3`, text: `RAILMADAD-http:/www.railmadad.indianrailways.gov.in` },
          { mark: `4`, text: `Twitter: @DrmChennai, @railminindia` },
        ]} />
      </EstCard>

      <EstCard>
        <EstH2 tone={6}>{`COMPLAINT MANAGEMENT SYSTEM (COMS):`}</EstH2>
        <EstP>{`A new initiative of Indian Railways to make itself more responsive to customer complaints, this COMS portal consists of the following applications.`}</EstP>
        <EstList color={7} items={[
          { mark: `1`, text: `A mobile app based complaints and suggestions application (currently on the android platform)` },
          { mark: `2`, text: `A web based complaints and suggestions application on URL 'www.coms.indianrailways.gov.in'.` },
          { mark: `3`, text: `An SMS based complaints and suggestions application on the no.9717630982.` },
          { mark: `4`, text: `A link to Centralised Public Grievance Redress and Monitoring System (CPGRAMS) will also be provided.` },
        ]} />
      </EstCard>

      <EstCard>
        <EstH2 tone={8}>{`Mobile App:`}</EstH2>
        <EstList color={9} items={[
          { mark: `1`, text: `Indian Railways have launched the first mobile phone App for registering passenger complaints. This App is on the Android platform.` },
          { mark: `2`, text: `This mobile App has been implemented using Android 2.3.3 (and above) platform and would be made available for Windows Phone 8.1 (and above).` },
          { mark: `3`, text: `This mobile App uses the latest technology viz. HTML5, JavaScript, CSS3.1` },
          { mark: `4`, text: `This mobile App can be downloaded from Google Play Store.` },
          { mark: `5`, text: `A fast and user-friendly-structured interface has been provided to register complaints.` },
          { mark: `6`, text: `Complaints will be provided with a unique complaint ID number and complainants can use this unique ID number to track the progress of complaints.` },
          { mark: `7`, text: `The complaint will be auto assigned to the concerned railway functionary for redressal.` },
          { mark: `8`, text: `Validations for station name, train number and PNR number have been built into the application for user convenience.` },
          { mark: `9`, text: `The complaints will be stored in the database.` },
          { mark: `10`, text: `Detailed MIS reports with zone wise, division wise, type wise filters will enable effective monitoring at the administrative end.` },
          { mark: `11`, text: `The mobile App is linked to the Complaint Management portal of Indian Railways where complaints can be registered through Web (www.coms.indianrailways.gov.in) and SMS (9717630982).` },
        ]} />
      </EstCard>

      <EstCard>
        <EstH2 tone={0}>{`Web based Complaint Management Application:`}</EstH2>
        <EstList color={1} items={[
          { mark: `1`, text: `Passengers can also register complaints through the Web. The complainants will be assigned a unique ID number with which they can track the progress of complaints.` },
          { mark: `2`, text: `The complaint will be auto assigned to the concerned railway functionary for redressal.` },
          { mark: `3`, text: `Detailed MIS reports with zone wise, division wise, type wise filters will enable effective monitoring at the administrative end.` },
          { mark: `4`, text: `The COMS portal is also available in Hindi.` },
        ]} />
      </EstCard>

      <EstCard>
        <EstH2 tone={2}>{`SMS based Complaint Management Application:`}</EstH2>
        <EstList color={3} items={[
          { mark: `1`, text: `Complaint or suggestion can be sent as free flow text as SMS to the number 9717630982. Complaints will be assigned a unique complaint ID number which can be used for tracking.` },
          { mark: `2`, text: `Furthermore, a new customer helpline number 138 is functional 24 x 7 for the benefit of railway passengers. This number can be used to register voice complaints relating to cleanliness, food & catering, coach maintenance, medical emergency, linen etc. Travelling public can make use of this facility to serve them better and efficiently.` },
        ]} />
      </EstCard>
    </EstTopicPage>
  )
}

export default PublicComplaints
