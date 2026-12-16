import Link from 'next/link'

export default function BackToOfficialLanguageAct() {
  return (
    <div className="mt-8 flex justify-center">
      <Link
        href="/acts/official-language-act-1963"
        className="inline-flex items-center justify-center rounded-full bg-linear-to-r from-sky-600 via-indigo-600 to-violet-600 px-6 py-3 text-center text-sm font-semibold text-white shadow-md transition hover:brightness-110"
      >
        Back to Official Language Act 1963
      </Link>
    </div>
  )
}
