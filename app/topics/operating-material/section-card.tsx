import type { ReactNode } from 'react'

export default function SectionCard({
  title,
  delay,
  children,
}: {
  title: string
  delay: number
  children: ReactNode
}) {
  return (
    <article
      className="space-y-5"
      style={{ animation: `fade-up 0.55s ease-out ${delay}s both` }}
    >
      <header className="mt-4 rounded-2xl bg-linear-to-r from-sky-600 via-indigo-600 to-violet-600 px-6 py-7 shadow-md sm:px-8">
        <h2 className="text-center text-xl font-bold tracking-tight text-white sm:text-2xl md:text-3xl leading-snug">
          {title}
        </h2>
      </header>
      <div className="space-y-5 px-5 py-7 sm:px-8 sm:py-9">{children}</div>
    </article>
  )
}
