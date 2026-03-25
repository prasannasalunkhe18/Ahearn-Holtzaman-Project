'use client'

import { useRef, type MouseEvent } from 'react'
import { AnimatedNumber } from '@/components/ui/AnimatedNumber'

export type KPICardProps = {
  title: string
  value: number
  suffix?: string
  prefix?: string
  subtitle?: string
  decimals?: number
  accentColor?: string
}

export function KPICard({
  title,
  value,
  suffix,
  prefix,
  subtitle,
  decimals,
  accentColor = '#8B1A1A',
}: KPICardProps) {
  const ref = useRef<HTMLDivElement>(null)

  function handleMove(e: MouseEvent<HTMLDivElement>) {
    if (!ref.current) return
    const rect = ref.current.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    ref.current.style.setProperty('--mx', `${x}px`)
    ref.current.style.setProperty('--my', `${y}px`)
  }

  return (
    <div
      ref={ref}
      className="group relative overflow-hidden rounded-2xl border-l-[3px] border-solid p-6 backdrop-blur-md transition-all duration-500 hover:-translate-y-1"
      style={{
        borderLeftColor: accentColor,
        background: 'linear-gradient(135deg, rgba(255,255,255,0.85) 0%, rgba(248,247,245,0.7) 100%)',
        borderTop: '1px solid rgba(139,26,26,0.06)',
        borderRight: '1px solid rgba(139,26,26,0.06)',
        borderBottom: '1px solid rgba(139,26,26,0.06)',
        boxShadow: '0 1px 3px rgba(0,0,0,0.03), 0 4px 16px rgba(0,0,0,0.03)',
      }}
      onMouseMove={handleMove}
      onMouseEnter={(e) => {
        e.currentTarget.style.boxShadow = `0 8px 32px rgba(0,0,0,0.06), 0 0 0 1px ${accentColor}12`
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.boxShadow = '0 1px 3px rgba(0,0,0,0.03), 0 4px 16px rgba(0,0,0,0.03)'
      }}
    >
      {/* Mouse-following radial glow */}
      <div
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{
          background: `radial-gradient(300px circle at var(--mx, 50%) var(--my, 50%), ${accentColor}0A 0%, transparent 60%)`,
        }}
      />
      {/* Top shimmer line */}
      <div
        className="pointer-events-none absolute left-0 right-0 top-0 h-px opacity-0 transition-opacity duration-500 group-hover:opacity-100 shimmer-line"
      />
      <div className="relative z-10">
        <h3 className="text-[11px] font-semibold uppercase tracking-wider text-[#8A8A8A]">
          {title}
        </h3>
        <div className="mt-2 font-heading text-4xl text-[#1A1A1A]">
          <AnimatedNumber
            value={value}
            suffix={suffix}
            prefix={prefix}
            decimals={decimals}
          />
        </div>
        {subtitle != null && subtitle !== '' && (
          <p className="mt-2 text-xs text-[#8A8A8A]">{subtitle}</p>
        )}
      </div>
    </div>
  )
}
