import { FinTopicPage, FinCard, FinH2, FinP, FinList } from '@/components/topics/financial-rules/FinTopicShell'

export const metadata = {
  title: 'Two Packet Tender System | AOM Adda',
}

const notes = [
  'GCC for Works Clause No. 7 A',
  'Main Object: To assess the tenderers technically without being influenced by the financial bids',
  'Tenderer shall keep the offer open for a minimum period of 90 days from the date of the closing the Tender (Single packet – 60 days only)',
  'Tenderers submit their offers/quotations in two sealed envelopes.',
]

const covers = [
  [
    '1)',
    'First cover - Technical and Commercial offer - for scrutinizing the capability, possession of appropriate plant & machinery, financial strength, and experience, etc,',
  ],
  ['2)', 'Second Cover - Financial offer'],
]

const afterCovers = [
  'Both individually sealed packets i.e., technical and financial should be sealed in one envelope.',
  'If the offers of the first packet are found acceptable by the Competent Authority, the second packet shall be opened and the tenders shall be processed for finalization in the normal manner.',
  'If the first packet is not acceptable for the Tender Committee, the second packet (financial bid) of such tenderer will be returned to the party without open.',
  'However if the Tender committee feels clarifications regarding designs, specifications, etc required based on the first packet, discussions shall be held with each tenderer separately, after obtaining approval of the competent authority.',
]

const whenAdopted = [
  'Techno-economic- evaluation: For all works contract tenders requiring Techno-economic evaluation',
  'Above Rs. 10 Crores - Mandatory - If the works contract tender is valued over and above Rs. 10 Crores.',
  'Exceptions ( in case of Service Contracts - Rs. 50 Lakhs and above)',
  'In cases, where reasons for not following two packet systems should be recorded with approval of not below SAG level Officer and the concurrence of associate finance.',
  'For Tenders valued beyond the tender acceptance powers of SAG/DRM/ADRM/CWM, a decision of the Executive not below HAG in consultation with PFA shall be required.',
  'Below Rs. 10 Crores - Optional - Decided by the Tender Inviting authority with the concurrence of associated finance but keeping in mind item No.1 supra.',
  'Not applicable - to the projects covered by the World Bank loan (for which a separate procedure is prescribed)',
]

const TwoPacketTenderSystemPage = () => {
  return (
    <FinTopicPage title="Two Packet Tender System">
      <FinCard>
        {notes.map((note) => (
          <FinP key={note}>{note}</FinP>
        ))}
        <FinList color={1} items={covers.map(([mark, text]) => ({ mark, text }))} />
        {afterCovers.map((note) => (
          <FinP key={note}>{note}</FinP>
        ))}
      </FinCard>
      <FinCard>
        <FinH2 tone={3}>Two Packet – When to be adopted</FinH2>
        <FinList color={3} items={whenAdopted.map((text, index) => ({ mark: String(index + 1), text }))} />
      </FinCard>
    </FinTopicPage>
  )
}

export default TwoPacketTenderSystemPage
