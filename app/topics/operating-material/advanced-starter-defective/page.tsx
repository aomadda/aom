'use client'

import React from 'react'
import { LightbulbOff } from 'lucide-react'
import { OperatingTopicPage } from '@/components/topics/operating-material/OperatingTopicPage'

const defectivePoints = [
  'SM shall obtain line clear through electrical speaking instrument.',
  'Follow the procedure as mentioned in block working message (BWM) to be written in Train Signal Register (TSR) by both SMs in red ink.',
  'Authorise the Loco Pilot by issuing PLCT.',
  'SM shall fill T/A 1425 in one copy.',
  'As per direction of a train, hand over T/C 1425 or T/D 1425 and PN should be written which is available on T/A 1425.',
  'Obtain LP signature on T/C or T/D 1425 form.',
  'If signal detects any points, exhibition of Proceed Hand Signal is compulsory.',
]

const AdvancedStarterDefectivePage = () => {
  return (
    <OperatingTopicPage
      title="Advanced Starter Defective (AS NO 16 I.23 & 39 of 14.06.24)"
      icon={LightbulbOff}
    >
      <ol className="space-y-3">
        {defectivePoints.map((text, index) => (
          <li
            key={text}
            className="flex gap-3 rounded-2xl border border-slate-200 bg-white p-4 transition-colors hover:border-slate-300 hover:bg-slate-50 sm:p-5"
          >
            <span className="mt-0.5 inline-flex h-7 min-w-7 shrink-0 items-center justify-center rounded-full bg-sky-600 px-2 text-xs font-bold text-white">
              {index + 1}
            </span>
            <p className="pt-0.5 text-[15px] leading-[1.75] text-slate-800 sm:text-base">{text}</p>
          </li>
        ))}
      </ol>
    </OperatingTopicPage>
  )
}

export default AdvancedStarterDefectivePage
