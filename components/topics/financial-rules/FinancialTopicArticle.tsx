import { FinTopicPage, FinCard, FinH2, FinP } from './FinTopicShell'

export type FinancialTopicBlock = {
  title?: string
  points: string[]
}

const FinancialTopicArticle = ({
  title,
  blocks,
}: {
  title: string
  blocks: FinancialTopicBlock[]
}) => {
  return (
    <FinTopicPage title={title}>
      {blocks.map((block) => (
        <FinCard key={block.title ?? block.points[0]}>
          {block.title ? <FinH2>{block.title}</FinH2> : null}
          {block.points.map((point) => (
            <FinP key={point}>{point}</FinP>
          ))}
        </FinCard>
      ))}
    </FinTopicPage>
  )
}

export default FinancialTopicArticle
