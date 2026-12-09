import { EstTopicPage, EstCard, EstP, EstList } from '@/components/topics/establishment-rules/EstTopicShell'

export const metadata = {
  title: 'Engineering Time Allowance (ETA) | AOM Adda',
}

const EngineeringTimeAllowance = () => {
  return (
    <EstTopicPage title={`Engineering Time Allowance (ETA)`}>
      <EstCard>
        <EstP>
          <span className="font-semibold">Sub: </span>
          Provision of Engineering Time Allowance(ETA) for Faster execution of capacity enhancement/asset maintenance works.
        </EstP>
        <EstP>{`Board's letter of even no. dated 16.06.2022.`}</EstP>
        <EstP>{`New Delhi, date .08.2023`}</EstP>
        <EstList color={1} items={[
          { mark: `1`, text: `With the increase in axle load of trains and sectional speed, the maintenance efforts required for proper upkeep of track in safe condition and for providing proper riding comfort to coaching trains, have increased substantially. Also, the time loss due to same speed restriction over a patch has increased with the increase in speed and related deceleration & acceleration time. With the universalization of 130 kmph, more and more activities which were earlier being carried out without speed restriction, are requiring speed restriction, thereby increasing the requirement of Engineering Time Allowance (ETA).` },
          { mark: `2`, text: `Due to increased thrust on infrastructural projects and better availability of funds, increased targets for commissioning of new line/gauge conversion/doubling have been kept. As a result, the requirement of ETA and traffic blocks has increased substantially. Therefore, efforts should be made to reduce Pre-NINI duration by deployment of adequate Construction/Open line staff/officers. Similarly, duraion of speed restrictions imposed be brought down by advance planning and arrangement of ballast, manpower, track machines, blocks etc.` },
          { mark: `3`, text: `Number of punctuality loss cases due to extra time consumed by speed restrictions have been reported over Zonal Railways, due to inadequate ETA with respect to the requirement for maintenance and infrastructure works. The matter has been further deliberated in Board and it has been decided that problematic sections where extra ETA is required should be jointly identified by PCE and PCOM of each Zonal Railway and details of section-wise ETA required should be sent to Board within a week's time.` },
        ]} />
        <EstP>{`The instructions issued with respect to Engineering Time Allowance vide Board's letter under reference above are modified as under:`}</EstP>
        <EstList color={2} items={[
          { mark: `a`, text: `GMs are authorized to provide ETA required for construction and CTR works` },
          { mark: `i`, text: `By utilizing traffic recovery time.` },
          { mark: `ii`, text: `By reducing watering time at stations where Quick Watering System is in place.` },
          { mark: `b`, text: `ETA @ 8 minutes per 100 kms shall be provided in sections having speed of 130 kmph or above.` },
          { mark: `c`, text: `ETA @6 minutes per 100 kms shall be provided in sections having speed less than 130 kmph.` },
          { mark: `d`, text: `In addition to the above, 50% of the time saved due to removal of PSRs will be utilised as ETA in the respective sections. Accordingly. 50% of the saving achieved in the past one year on account of PSR removal, may be utilized for enhancing ETAs in respective sections, on need basis.` },
          { mark: `4`, text: `Increase in sectional speeds on existing sections warrants imposition of Speed Restriction on the curves which do not have adequate speed potential. Considering this, the caution imposed on this account should be treated as PSR, however, works should be planned to ease them out at the earliest.` },
        ]} />
        <EstP>{`Necessary action may be taken by the Zonal Railways in this regard.`}</EstP>
        <EstP>{`This has the approval of Board(MI & MOBD).`}</EstP>
      </EstCard>
    </EstTopicPage>
  )
}

export default EngineeringTimeAllowance
