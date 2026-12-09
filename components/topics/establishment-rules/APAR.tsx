import { EstTopicPage, EstCard, EstH2, EstP, EstList } from './EstTopicShell'

const AnnualPerformanceAppraisalReport = () => {
  return (
    <EstTopicPage title={`APAR`}>
      <EstCard>
        <EstP>{`Annual Performance Appraisal Report`}</EstP>
        <EstP>{`The basic and vital record for assessing an employee's performance and guiding further career advancement.`}</EstP>
        <EstList color={0} items={[
          { mark: `1`, text: `VERY GOOD` },
        ]} />
        <EstP>{`for all levels w.e.f.`}</EstP>
        <EstList color={1} items={[
          { mark: `1`, text: `25.7.2016` },
        ]} />
        <EstP>{`. The revised benchmark applies to APARs for`}</EstP>
        <EstList color={2} items={[
          { mark: `1`, text: `2016–17` },
        ]} />
        <EstP>{`Required grade`}</EstP>
        <EstP>{`Very Good`}</EstP>
      </EstCard>

      <EstCard>
        <EstH2 tone={3}>{`Who fills APAR`}</EstH2>
        <EstP>{`Every stage must be completed with responsibility and within the prescribed time schedule for the year ending.`}</EstP>
        <EstList color={4} items={[
          { mark: `1`, text: `Employee` },
          { mark: `2`, text: `Reported upon` },
          { mark: `3`, text: `Reporting` },
          { mark: `4`, text: `First appraisal` },
          { mark: `5`, text: `Reviewing` },
          { mark: `6`, text: `Second look` },
          { mark: `7`, text: `Accepting` },
          { mark: `8`, text: `Final grade` },
        ]} />
      </EstCard>

      <EstCard>
        <EstH2 tone={5}>{`Objective`}</EstH2>
        <EstP>{`APAR should be used as a tool for human resource development. The reporting officer should help the employee realise true potential — not treat APAR as a fault-finding exercise.`}</EstP>
      </EstCard>

      <EstCard>
        <EstH2 tone={6}>{`Honest assessment`}</EstH2>
        <EstP>{`Reporting and reviewing officers should not shy away from recording shortcomings in performance, attitudes, and overall personality of the employee reported upon.`}</EstP>
      </EstCard>

      <EstCard>
        <EstH2 tone={7}>{`Structure of APAR`}</EstH2>
        <EstP>{`Five parts take the report from personal data to the final accepting-authority grade.`}</EstP>
        <EstList color={8} items={[
          { mark: `1`, text: `01` },
          { mark: `2`, text: `Personal data` },
          { mark: `3`, text: `Contains the personal data of the employee.` },
          { mark: `4`, text: `02` },
          { mark: `5`, text: `Self appraisal` },
          { mark: `6`, text: `Filled by the employee reported upon.` },
          { mark: `7`, text: `03` },
          { mark: `8`, text: `Reporting officer` },
          { mark: `9`, text: `Comments of the reporting authority.` },
          { mark: `10`, text: `04` },
          { mark: `11`, text: `Reviewing authority` },
          { mark: `12`, text: `Remarks of the reviewing authority.` },
          { mark: `13`, text: `05` },
          { mark: `14`, text: `Accepting authority` },
          { mark: `15`, text: `Overall grade / benchmark recorded here.` },
        ]} />
      </EstCard>

      <EstCard>
        <EstH2 tone={9}>{`Grading & transparency`}</EstH2>
        <EstP>{`The numerical grade is awarded based on integrity, work output, personal attributes, and functional competency. There should be openness in appraisal, and the grade should be communicated to the employee. Any representation for upgrading the benchmark shall be considered by the authorities, and the APAR may be modified if required.`}</EstP>
        <EstList color={0} items={[
          { mark: `1`, text: `Personal attributes` },
          { mark: `2`, text: `Functional competency` },
        ]} />
      </EstCard>
    </EstTopicPage>
  )
}

export default AnnualPerformanceAppraisalReport
