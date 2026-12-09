import { ListMark } from '@/components/topics/operating-material/ListMark'
type Bullet = { mark: string; text: string }

export default function BulletList({
  items,
}: {
  items: Bullet[]
  index?: number
}) {
  return (
    <ul className="space-y-3">
      {items.map((item, itemIndex) => (
        <li key={`${itemIndex}-${item.text}`} className="flex items-start gap-2">
          {item.mark ? (
            <ListMark>{item.mark}</ListMark>
          ) : (
            <span className="mt-0.5 w-4 shrink-0" aria-hidden />
          )}
          <p className="text-[15px] leading-7">{item.text}</p>
        </li>
      ))}
    </ul>
  )
}
