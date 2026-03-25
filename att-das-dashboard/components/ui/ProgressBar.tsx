'use client'

import { useEffect, useState } from 'react'

const FILL_COLORS = {
  red: '#8B1A1A',
  green: '#2D6A2D',
  amber: '#D48B30',
  gray: '#666666',
} as const

export type ProgressBarProps = {
  value: number
  color?: 'red' | 'green' | 'amber' | 'gray'
  height?: string
  className?: string
  animate?: boolean
  showLabel?: boolean
}

export function ProgressBar({
  value,
  color = 'red',
  height = 'h-2',
  className = '',
  animate = true,
  showLabel = false,
}: ProgressBarProps) {
  const clamped = Math.min(100, Math.max(0, value))
  const [widthPct, setWidthPct] = useState(animate ? 0 : clamped)

  useEffect(() => {
    if (!animate) {
      setWidthPct(clamped)
      return
    }

    setWidthPct(0)
    const id = requestAnimationFrame(() => {
      setWidthPct(clamped)
    })
    return () => cancelAnimationFrame(id)
  }, [clamped, animate])

  const fillColor = FILL_COLORS[color]
  const transitionClass = animate ? 'transition-[width] duration-700 ease-out' : ''

  return (
    <div className={className}>
      {showLabel && (
        <div className="mb-1 text-right text-xs font-medium text-[#5A5A5A]">
          {Math.round(clamped)}%
        </div>
      )}
      <div
        className={`w-full overflow-hidden rounded-full bg-[#E8E5E0] ${height}`}
        role="progressbar"
        aria-valuenow={clamped}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <div
          className={`h-full rounded-full ${transitionClass}`}
          style={{
            width: `${widthPct}%`,
            backgroundColor: fillColor,
          }}
        />
      </div>
    </div>
  )
}
