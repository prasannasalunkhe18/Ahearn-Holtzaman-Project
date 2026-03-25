'use client'

import { useEffect, useRef, useState, type ReactNode } from 'react'

export function ScrollReveal({
  children,
  delay = 0,
  className = '',
  direction = 'up',
}: {
  children: ReactNode
  delay?: number
  className?: string
  direction?: 'up' | 'down' | 'left' | 'right'
}) {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)

  const translateMap = {
    up: 'translateY(30px)',
    down: 'translateY(-30px)',
    left: 'translateX(30px)',
    right: 'translateX(-30px)',
  }

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const reveal = () => {
      if (!visible) setTimeout(() => setVisible(true), delay)
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          reveal()
          observer.disconnect()
        }
      },
      { threshold: 0.05, rootMargin: '50px 0px -20px 0px' }
    )

    observer.observe(el)

    const fallback = setTimeout(reveal, 1200 + delay)

    return () => {
      observer.disconnect()
      clearTimeout(fallback)
    }
  }, [delay, visible])

  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? 'translate(0, 0)' : translateMap[direction],
        transition: `opacity 0.7s cubic-bezier(0.16, 1, 0.3, 1), transform 0.7s cubic-bezier(0.16, 1, 0.3, 1)`,
      }}
    >
      {children}
    </div>
  )
}
