'use client'

import React from 'react'
import Link from 'next/link'

interface MarkerBoard {
  description: string
  marker: string
}

const MarkerBoards = () => {
  const markerBoards: MarkerBoard[] = [
    {
      description: 'Automatic stop signal is identified by board with',
      marker: 'A'
    },
    {
      description: 'Semi-automatic stop signal when working as automatic signal is identified by',
      marker: 'Illuminated A marker'
    },
    {
      description: 'Gate stop signal in Automatic Block territory (Letter "G" in black on yellow circular disc and white illuminated letter "A" against black background)',
      marker: 'AG'
    },
    {
      description: 'The marker Board by which Colour light calling ON signal is identified by',
      marker: 'C'
    },
    {
      description: 'Approach stop signal for Dock platform (Letter "D" black on Semaphore arm.',
      marker: 'D'
    },
    {
      description: 'The marker board by which Gate signal is identified by',
      marker: 'G'
    },
    {
      description: 'In case of Class \'D\' stations, \'Warning Board\' is painted yellow background with black letter',
      marker: 'H'
    },
    {
      description: 'Intermediate Block signal is identified by this marker board',
      marker: 'IB'
    },
    {
      description: 'The marker board that is provided to identify Distant Signal in colour light area is',
      marker: 'P'
    },
    {
      description: 'Repeating signal in Semaphore signalling territory (Letter "R" in black on white circular disc)',
      marker: 'R'
    },
    {
      description: 'Repeating signal in Colour light signalling territory (White illuminated letter "R" against black background)',
      marker: 'Illuminated R marker'
    },
    {
      description: 'The marker board for indicating the Outlying siding points are',
      marker: 'S'
    }
  ]

  const getMarkerColor = (index: number) => {
    const colors = [
      'bg-linear-to-r from-red-600 to-red-700',
      'bg-linear-to-r from-orange-600 to-orange-700',
      'bg-linear-to-r from-yellow-600 to-yellow-700',
      'bg-linear-to-r from-green-600 to-green-700',
      'bg-linear-to-r from-blue-600 to-blue-700',
      'bg-linear-to-r from-indigo-600 to-indigo-700',
      'bg-linear-to-r from-purple-600 to-purple-700',
      'bg-linear-to-r from-pink-600 to-pink-700'
    ]
    return colors[index % colors.length]
  }

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10 text-slate-800 sm:px-6">
      <div className="max-w-4xl mx-auto">
        <Link href="/topics/operating-material" className="text-sm font-semibold text-sky-700 hover:text-sky-800">Operating material</Link>
        {/* Header */}
        <header className="mt-4 rounded-2xl bg-linear-to-r from-sky-600 via-indigo-600 to-violet-600 px-6 py-7 text-center shadow-md sm:px-8">
          <h1 className="text-2xl font-bold leading-snug text-white sm:text-3xl">
            Marker Boards
          </h1>
          <p className="mt-2 text-base text-white/90">
            Comprehensive guide to marker boards for signal identification for AOM aspirants
          </p>
        </header>

        {/* Content Grid */}
        <div className="space-y-6">
          {markerBoards.map((board, index) => (
            <div
              key={index}
              className="group bg-white rounded-xl shadow-lg overflow-hidden border border-slate-200 hover:border-blue-500 hover:shadow-xl transition-all duration-300"
            >
              <div className="flex flex-col sm:flex-row sm:items-center gap-4 p-4 sm:p-6">
                {/* Marker Badge */}
                <div className={`${getMarkerColor(index)} text-white px-6 py-4 rounded-lg shrink-0 min-w-[120px] flex items-center justify-center`}>
                  <span className="text-3xl font-bold font-mono">
                    {board.marker}
                  </span>
                </div>

                {/* Description */}
                <div className="flex-1">
                  <div className="flex items-start gap-3">
                    <span className="shrink-0 w-6 h-6 rounded-full bg-blue-500 text-white font-semibold text-sm flex items-center justify-center mt-0.5">
                      {index + 1}
                    </span>
                    <p className="text-slate-800 leading-relaxed font-medium text-base sm:text-lg">
                      {board.description}
                    </p>
                  </div>
                </div>

                {/* Marker Display */}
                <div className="shrink-0 sm:w-48 ml-8">
                  <div className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-blue-900/50 border border-blue-700">
                    <span className="text-sky-800 font-semibold text-lg font-mono">
                      ({board.marker})
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Footer Stats */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-white rounded-xl p-6 shadow-md border border-slate-200 text-center">
            <div className="text-3xl font-bold text-blue-400 mb-2">
              {markerBoards.length}
            </div>
            <div className="text-slate-700">Total Marker Boards</div>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-md border border-slate-200 text-center">
            <div className="text-3xl font-bold text-indigo-400 mb-2">
              Signals
            </div>
            <div className="text-slate-700">Identification</div>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-md border border-slate-200 text-center">
            <div className="text-3xl font-bold text-green-400 mb-2">
              A-S
            </div>
            <div className="text-slate-700">Marker Range</div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default MarkerBoards