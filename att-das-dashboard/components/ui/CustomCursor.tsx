'use client'

import { useEffect, useRef, useState } from 'react'

export function CustomCursor() {
  const ringRef = useRef<HTMLDivElement>(null)
  const [hovering, setHovering] = useState(false)
  const [visible, setVisible] = useState(false)
  const pos = useRef({ x: 0, y: 0 })
  const ringPos = useRef({ x: 0, y: 0 })

  useEffect(() => {
    const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0
    if (isTouchDevice) return

    setVisible(true)

    function onMove(e: MouseEvent) {
      pos.current = { x: e.clientX, y: e.clientY }
    }

    function onEnterInteractive() { setHovering(true) }
    function onLeaveInteractive() { setHovering(false) }

    document.addEventListener('mousemove', onMove)

    const interactiveEls = document.querySelectorAll('a, button, [role="button"], input, textarea, select, [data-cursor-hover]')
    interactiveEls.forEach((el) => {
      el.addEventListener('mouseenter', onEnterInteractive)
      el.addEventListener('mouseleave', onLeaveInteractive)
    })

    let raf: number
    function animateRing() {
      ringPos.current.x += (pos.current.x - ringPos.current.x) * 0.12
      ringPos.current.y += (pos.current.y - ringPos.current.y) * 0.12
      if (ringRef.current) {
        const size = hovering ? 52 : 36
        ringRef.current.style.transform = `translate(${ringPos.current.x - size / 2}px, ${ringPos.current.y - size / 2}px)`
        ringRef.current.style.width = `${size}px`
        ringRef.current.style.height = `${size}px`
      }
      raf = requestAnimationFrame(animateRing)
    }
    raf = requestAnimationFrame(animateRing)

    return () => {
      document.removeEventListener('mousemove', onMove)
      interactiveEls.forEach((el) => {
        el.removeEventListener('mouseenter', onEnterInteractive)
        el.removeEventListener('mouseleave', onLeaveInteractive)
      })
      cancelAnimationFrame(raf)
    }
  }, [hovering])

  if (!visible) return null

  return (
    <div
      ref={ringRef}
      className="pointer-events-none fixed left-0 top-0 z-[9998] rounded-full border"
      style={{
        borderColor: hovering ? 'rgba(139,26,26,0.35)' : 'rgba(139,26,26,0.15)',
        boxShadow: hovering
          ? '0 0 16px rgba(139,26,26,0.15), 0 0 32px rgba(139,26,26,0.08)'
          : '0 0 6px rgba(139,26,26,0.08)',
        transition: 'width 0.3s ease, height 0.3s ease, border-color 0.3s ease, box-shadow 0.3s ease',
      }}
    />
  )
}
