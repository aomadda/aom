import Link from 'next/link'
import { ScrollText } from 'lucide-react'

export const metadata = {
  title: 'Master Circulars | AOM Adda',
}

const masterCirculars = [
  {
    href: '/topics/master-circulars/master-circular-1',
    title: 'Master Circular - 1',
    description: 'Scouts activities on Indian Railways – Master Circular - 1.',
  },
]

const MasterCircularsPage = () => {
  return (
    <div className="min-h-screen bg-linear-to-br from-violet-50 via-purple-50 to-indigo-50 py-8 sm:py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 text-center sm:mb-12">
          <Link
            href="/topics"
            className="mb-6 inline-flex text-sm font-semibold text-violet-700 hover:text-violet-800"
          >
            Topics
          </Link>
          <h1 className="mb-4 bg-linear-to-r from-violet-600 via-purple-600 to-indigo-600 bg-clip-text text-3xl font-bold text-transparent sm:mb-6 sm:text-4xl md:text-5xl lg:text-6xl">
            Master Circulars
          </h1>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 sm:gap-6 lg:gap-8">
          {masterCirculars.map((circular) => (
            <div key={circular.href}>
              <div className="flex h-full flex-col overflow-hidden rounded-xl border border-white/20 bg-white/90 shadow-lg backdrop-blur-sm transition-all duration-300 hover:shadow-2xl sm:rounded-2xl">
                <div className="relative overflow-hidden bg-linear-to-r from-violet-600 to-indigo-700 p-4 sm:p-6">
                  <div className="absolute inset-0 bg-black/5" />
                  <div className="relative z-10">
                    <ScrollText className="mb-2 h-9 w-9 text-white sm:h-10 sm:w-10" strokeWidth={1.75} />
                    <h2 className="mb-1 text-lg font-bold text-white sm:text-xl">{circular.title}</h2>
                  </div>
                </div>

                <div className="flex flex-1 flex-col p-4 sm:p-6">
                  <p className="mb-4 flex-1 text-sm text-gray-600 sm:text-base">{circular.description}</p>
                  <div className="mt-auto border-t border-gray-200 pt-4">
                    <Link
                      href={circular.href}
                      className="inline-flex items-center bg-linear-to-r from-violet-600 to-indigo-700 bg-clip-text text-sm font-semibold text-transparent"
                    >
                      Open topic
                      <svg className="ml-2 h-4 w-4 text-violet-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M9 5l7 7-7 7"
                        />
                      </svg>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default MasterCircularsPage
