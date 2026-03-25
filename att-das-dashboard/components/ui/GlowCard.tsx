'use client'

import { useRef, type ReactNode, type MouseEvent } from 'react'

export function GlowCard({
  children,
  className = '',
  glowColor = 'rgba(139,26,26,0.08)',
  hoverGlow = 'rgba(139,26,26,0.15)',
  padding = 'p-6',
}: {
  children: ReactNode
  className?: string
  glowColor?: string
  hoverGlow?: string
  padding?: string
}) {
  const ref = useRef<HTMLDivElement>(null)

  function handleMove(e: MouseEvent<HTMLDivElement>) {
    if (!ref.current) return
    const rect = ref.current.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    ref.current.style.setProperty('--gx', `${x}px`)
    ref.current.style.setProperty('--gy', `${y}px`)
  }

  return (
    <div
      ref={ref}
      className={`group relative overflow-hidden rounded-2xl border backdrop-blur-md transition-all duration-500 ease-out hover:-translate-y-1 ${padding} ${className}`}
      style={{
        background: 'linear-gradient(135deg, rgba(255,255,255,0.8) 0%, rgba(248,247,245,0.6) 100%)',
        borderColor: glowColor,
        boxShadow: '0 1px 3px rgba(0,0,0,0.03), 0 4px 20px rgba(0,0,0,0.04)',
      }}
      onMouseMove={handleMove}
      onMouseEnter={(e) => {
        const el = e.currentTarget
        el.style.borderColor = hoverGlow
        el.style.boxShadow = `0 12px 48px ${glowColor}, 0 4px 24px rgba(0,0,0,0.06)`
      }}
      onMouseLeave={(e) => {
        const el = e.currentTarget
        el.style.borderColor = glowColor
        el.style.boxShadow = '0 1px 3px rgba(0,0,0,0.03), 0 4px 20px rgba(0,0,0,0.04)'
      }}
    >
      {/* Mouse-following glow */}
      <div
        className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{
          background: `radial-gradient(400px circle at var(--gx, 50%) var(--gy, 50%), ${glowColor} 0%, transparent 60%)`,
        }}
      />
      {/* Gradient sheen */}
      <div
        className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{
          background: `linear-gradient(135deg, ${glowColor} 0%, transparent 40%)`,
        }}
      />
      <div className="relative z-10">{children}</div>
    </div>
  )
}
