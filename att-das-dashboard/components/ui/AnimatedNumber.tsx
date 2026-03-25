'use client'

import { useCallback, useEffect, useRef, useState } from 'react'

function easeOutExpo(t: number): number {
  return t >= 1 ? 1 : 1 - Math.pow(2, -10 * t)
}

export type AnimatedNumberProps = {
  value: number
  suffix?: string
  prefix?: string
  decimals?: number
  duration?: number
  className?: string
}

export function AnimatedNumber({
  value,
  suffix = '',
  prefix = '',
  decimals = 0,
  duration = 2000,
  className = '',
}: AnimatedNumberProps) {
  const [display, setDisplay] = useState(0)
  const ref = useRef<HTMLSpanElement>(null)
  const rafRef = useRef<number | null>(null)
  const hasAnimatedRef = useRef(false)

  const runAnimation = useCallback(() => {
    if (hasAnimatedRef.current) return
    hasAnimatedRef.current = true

    const start = performance.now()
    const target = value

    const tick = (now: number) => {
      const elapsed = now - start
      const t = Math.min(1, elapsed / duration)
      const eased = easeOutExpo(t)
      setDisplay(eased * target)

      if (t < 1) {
        rafRef.current = requestAnimationFrame(tick)
      } else {
        rafRef.current = null
        setDisplay(target)
      }
    }

    rafRef.current = requestAnimationFrame(tick)
  }, [value, duration])

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            runAnimation()
            observer.disconnect()
            break
          }
        }
      },
      { threshold: 0.1, rootMargin: '0px' }
    )

    observer.observe(el)
    return () => {
      observer.disconnect()
      if (rafRef.current != null) {
        cancelAnimationFrame(rafRef.current)
        rafRef.current = null
      }
    }
  }, [runAnimation])

  const formatted =
    decimals > 0
      ? display.toFixed(decimals)
      : Math.round(display).toString()

  return (
    <span ref={ref} className={`font-heading tabular-nums ${className}`.trim()}>
      {prefix}
      {formatted}
      {suffix}
    </span>
  )
}
