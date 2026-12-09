import type { ReactNode } from 'react'

function isRoman(value: string) {
  return value.length > 0 && /^(?:x{0,3})(?:ix|iv|v?i{0,3})$/i.test(value) && /[ivx]/i.test(value)
}

function markCore(raw: string) {
  const text = raw.trim()
  if (!text || text.length > 8) return null
  let core = text
  const wrapped = core.match(/^[(\[{<]\s*(.+?)\s*[)\]}>]$/)
  if (wrapped) core = wrapped[1].trim()
  core = core.replace(/^[(\[{<]+/, '').replace(/[.)\]}>]+$/, '').trim()
  if (!core) return null
  if (/^\d+(?:\s*[A-Za-z])?$/.test(core)) return core
  if (/^[A-Za-z]$/.test(core)) return core
  if (isRoman(core)) return core
  return null
}

export function ListMark({ children }: { children: ReactNode }) {
  const text = typeof children === 'string' || typeof children === 'number' ? String(children) : null
  const core = text === null ? null : markCore(text)
  const showBadge = text === null || core !== null

  if (!showBadge) {
    return <span className="mt-0.5 shrink-0 text-sm font-bold text-sky-800">{children}</span>
  }

  return (
    <span className="mt-0.5 inline-flex h-7 min-w-7 shrink-0 items-center justify-center rounded-full bg-sky-600 px-2 text-center text-xs font-bold leading-none whitespace-nowrap text-white">
      {core ?? children}
    </span>
  )
}
