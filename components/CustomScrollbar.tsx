'use client'

import { ChevronDown, ChevronUp } from 'lucide-react'
import { usePathname } from 'next/navigation'
import { useCallback, useEffect, useRef, useState } from 'react'

const MIN_THUMB = 44
const CLICK_STEP_RATIO = 0.85
const HOLD_DELAY_MS = 280
const HOLD_INTERVAL_MS = 36
const SCROLL_HINT_MS = 1100
const SCROLL_HINT_DELTA = 2

type Metrics = {
  scrollTop: number
  viewH: number
  docH: number
  maxScroll: number
}

function readMetrics(): Metrics {
  const doc = document.documentElement
  const scrollTop = window.scrollY || doc.scrollTop
  const viewH = window.innerHeight
  const docH = Math.max(doc.scrollHeight, document.body.scrollHeight)
  return {
    scrollTop,
    viewH,
    docH,
    maxScroll: Math.max(0, docH - viewH),
  }
}

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value))
}

function isPageLocked() {
  return (
    document.body.style.overflow === 'hidden' ||
    document.documentElement.style.overflow === 'hidden'
  )
}

export default function CustomScrollbar() {
  const pathname = usePathname()
  const trackRef = useRef<HTMLDivElement>(null)
  const holdDelayRef = useRef<number | null>(null)
  const holdIntervalRef = useRef<number | null>(null)
  const dragOffsetRef = useRef(0)
  const draggingRef = useRef(false)
  const lastScrollTopRef = useRef<number | null>(null)
  const hideHintTimerRef = useRef<number | null>(null)

  const [locked, setLocked] = useState(false)
  const [dragging, setDragging] = useState(false)
  const [thumbTop, setThumbTop] = useState(0)
  const [thumbHeight, setThumbHeight] = useState(MIN_THUMB)
  const [canScroll, setCanScroll] = useState(false)
  const [scrollPercent, setScrollPercent] = useState(0)
  const [scrollHint, setScrollHint] = useState<'up' | 'down' | null>(null)

  const showScrollHint = useCallback((scrollTop: number) => {
    if (lastScrollTopRef.current === null) {
      lastScrollTopRef.current = scrollTop
      return
    }

    const delta = scrollTop - lastScrollTopRef.current
    lastScrollTopRef.current = scrollTop
    if (Math.abs(delta) < SCROLL_HINT_DELTA) return

    setScrollHint(delta > 0 ? 'down' : 'up')
    if (hideHintTimerRef.current !== null) {
      window.clearTimeout(hideHintTimerRef.current)
    }
    hideHintTimerRef.current = window.setTimeout(() => {
      setScrollHint(null)
      hideHintTimerRef.current = null
    }, SCROLL_HINT_MS)
  }, [])

  const updateThumb = useCallback(() => {
    const nextLocked = isPageLocked()
    setLocked(nextLocked)

    const track = trackRef.current
    if (!track || nextLocked) return

    const { scrollTop, viewH, docH, maxScroll } = readMetrics()
    showScrollHint(scrollTop)
    const trackHeight = track.clientHeight
    const nextCanScroll = maxScroll > 1
    const nextThumbHeight = nextCanScroll
      ? Math.max(MIN_THUMB, Math.round((viewH / docH) * trackHeight))
      : trackHeight
    const travel = Math.max(0, trackHeight - nextThumbHeight)
    const nextThumbTop = nextCanScroll && travel > 0 ? (scrollTop / maxScroll) * travel : 0

    setCanScroll(nextCanScroll)
    setThumbHeight(nextThumbHeight)
    setThumbTop(nextThumbTop)
    setScrollPercent(maxScroll > 0 ? Math.round((scrollTop / maxScroll) * 100) : 0)
  }, [showScrollHint])

  const scrollByStep = useCallback((direction: 1 | -1, smooth: boolean) => {
    const { viewH } = readMetrics()
    window.scrollBy({
      top: direction * Math.max(120, Math.round(viewH * CLICK_STEP_RATIO)),
      behavior: smooth ? 'smooth' : 'auto',
    })
  }, [])

  const stopHold = useCallback(() => {
    if (holdDelayRef.current !== null) {
      window.clearTimeout(holdDelayRef.current)
      holdDelayRef.current = null
    }
    if (holdIntervalRef.current !== null) {
      window.clearInterval(holdIntervalRef.current)
      holdIntervalRef.current = null
    }
  }, [])

  const startHold = useCallback(
    (direction: 1 | -1) => {
      stopHold()
      scrollByStep(direction, true)
      holdDelayRef.current = window.setTimeout(() => {
        holdIntervalRef.current = window.setInterval(() => {
          scrollByStep(direction, false)
        }, HOLD_INTERVAL_MS)
      }, HOLD_DELAY_MS)
    },
    [scrollByStep, stopHold],
  )

  const scrollToThumb = useCallback((clientY: number) => {
    const track = trackRef.current
    if (!track) return
    const { maxScroll } = readMetrics()
    if (maxScroll <= 0) return

    const rect = track.getBoundingClientRect()
    const travel = Math.max(1, track.clientHeight - thumbHeight)
    const nextTop = clamp(clientY - rect.top - dragOffsetRef.current, 0, travel)
    window.scrollTo({ top: (nextTop / travel) * maxScroll, behavior: 'auto' })
  }, [thumbHeight])

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => updateThumb())
    const onScroll = () => updateThumb()
    const onResize = () => updateThumb()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onResize)

    const observer = new MutationObserver(() => updateThumb())
    observer.observe(document.body, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ['style', 'class'],
    })
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['style', 'class'],
    })

    const resizeObserver = new ResizeObserver(() => updateThumb())
    resizeObserver.observe(document.documentElement)
    resizeObserver.observe(document.body)
    if (trackRef.current) resizeObserver.observe(trackRef.current)

    return () => {
      window.cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onResize)
      observer.disconnect()
      resizeObserver.disconnect()
    }
  }, [pathname, locked, updateThumb])

  useEffect(() => {
    const id = window.setTimeout(updateThumb, 80)
    return () => window.clearTimeout(id)
  }, [pathname, locked, updateThumb])

  useEffect(() => {
    lastScrollTopRef.current = null
  }, [pathname])

  useEffect(() => {
    return () => {
      if (hideHintTimerRef.current !== null) {
        window.clearTimeout(hideHintTimerRef.current)
      }
    }
  }, [])

  const stopDrag = useCallback(() => {
    draggingRef.current = false
    setDragging(false)
    document.body.classList.remove('aom-scrollbar-dragging')
  }, [])

  useEffect(() => {
    if (!dragging) return

    const onMove = (event: PointerEvent) => {
      if (!draggingRef.current) return
      event.preventDefault()
      scrollToThumb(event.clientY)
    }

    window.addEventListener('pointermove', onMove, { passive: false })
    window.addEventListener('pointerup', stopDrag)
    window.addEventListener('pointercancel', stopDrag)
    return () => {
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerup', stopDrag)
      window.removeEventListener('pointercancel', stopDrag)
    }
  }, [dragging, scrollToThumb, stopDrag])

  useEffect(() => stopHold, [stopHold])

  if (locked) return null

  return (
    <div
      className="aom-custom-scrollbar pointer-events-none fixed inset-y-0 right-0 z-[46] flex w-3.5 flex-col sm:w-[18px]"
      aria-hidden={!canScroll}
    >
      <button
        type="button"
        aria-label="Scroll up"
        disabled={!canScroll}
        className="pointer-events-auto flex h-8 w-full items-center justify-center bg-linear-to-b from-blue-700 to-blue-600 text-white shadow-sm transition hover:from-blue-600 hover:to-indigo-600 disabled:opacity-50 sm:h-9"
        onPointerDown={(event) => {
          event.preventDefault()
          startHold(-1)
        }}
        onPointerUp={stopHold}
        onPointerLeave={stopHold}
        onPointerCancel={stopHold}
      >
        <ChevronUp className="h-4 w-4 sm:h-5 sm:w-5" strokeWidth={3.25} />
      </button>

      <div
        ref={trackRef}
        className="pointer-events-auto relative min-h-0 flex-1 cursor-pointer bg-linear-to-b from-sky-100 via-blue-100 to-indigo-100 shadow-[inset_0_0_0_1px_rgba(29,78,216,0.18)]"
        onPointerDown={(event) => {
          if (event.target !== event.currentTarget) return
          const rect = event.currentTarget.getBoundingClientRect()
          const clickY = event.clientY - rect.top
          const { maxScroll } = readMetrics()
          const travel = Math.max(1, event.currentTarget.clientHeight - thumbHeight)
          const nextTop = clamp(clickY - thumbHeight / 2, 0, travel)
          window.scrollTo({
            top: maxScroll > 0 ? (nextTop / travel) * maxScroll : 0,
            behavior: 'smooth',
          })
        }}
      >
        <div
          role="scrollbar"
          aria-orientation="vertical"
          aria-label="Page scrollbar"
          aria-controls="aom-page"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={scrollPercent}
          className={`absolute left-1/2 w-[10px] -translate-x-1/2 rounded-full bg-linear-to-b from-sky-400 via-blue-600 to-indigo-700 shadow-[0_4px_12px_rgba(29,78,216,0.45)] ring-1 ring-white/70 transition-[filter,transform] sm:w-3 ${
            dragging ? 'scale-x-110 brightness-110' : 'hover:brightness-110'
          }`}
          style={{ top: thumbTop, height: thumbHeight }}
          onPointerDown={(event) => {
            event.preventDefault()
            event.stopPropagation()
            const thumbRect = event.currentTarget.getBoundingClientRect()
            dragOffsetRef.current = event.clientY - thumbRect.top
            draggingRef.current = true
            setDragging(true)
            document.body.classList.add('aom-scrollbar-dragging')
            event.currentTarget.setPointerCapture(event.pointerId)
          }}
          onPointerMove={(event) => {
            if (!draggingRef.current) return
            event.preventDefault()
            scrollToThumb(event.clientY)
          }}
          onPointerUp={stopDrag}
          onPointerCancel={stopDrag}
        >
          {scrollHint === 'up' ? (
            <span
              aria-hidden
              className="pointer-events-none absolute top-0 left-1/2 z-10 flex h-3 w-3 -translate-x-1/2 items-center justify-center sm:h-3.5 sm:w-3.5"
            >
              <span className="aom-scroll-hint-dot block h-full w-full rounded-full" />
            </span>
          ) : null}

          {scrollHint === 'down' ? (
            <span
              aria-hidden
              className="pointer-events-none absolute bottom-0 left-1/2 z-10 flex h-3 w-3 -translate-x-1/2 items-center justify-center sm:h-3.5 sm:w-3.5"
            >
              <span className="aom-scroll-hint-dot block h-full w-full rounded-full" />
            </span>
          ) : null}
        </div>
      </div>

      <button
        type="button"
        aria-label="Scroll down"
        disabled={!canScroll}
        className="pointer-events-auto flex h-8 w-full items-center justify-center bg-linear-to-b from-blue-600 to-indigo-700 text-white shadow-sm transition hover:from-blue-500 hover:to-indigo-600 disabled:opacity-50 sm:h-9"
        onPointerDown={(event) => {
          event.preventDefault()
          startHold(1)
        }}
        onPointerUp={stopHold}
        onPointerLeave={stopHold}
        onPointerCancel={stopHold}
      >
        <ChevronDown className="h-4 w-4 sm:h-5 sm:w-5" strokeWidth={3.25} />
      </button>
    </div>
  )
}
