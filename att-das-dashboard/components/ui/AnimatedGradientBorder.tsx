'use client'

import { type ReactNode } from 'react'

export function AnimatedGradientBorder({
  children,
  className = '',
  borderWidth = 1,
  borderRadius = 16,
  gradientColors = ['rgba(139,26,26,0.4)', 'rgba(212,139,48,0.3)', 'rgba(139,26,26,0.1)', 'rgba(45,106,45,0.3)', 'rgba(139,26,26,0.4)'],
}: {
  children: ReactNode
  className?: string
  borderWidth?: number
  borderRadius?: number
  gradientColors?: string[]
}) {
  return (
    <div className={`animated-border-wrapper relative ${className}`} style={{ borderRadius }}>
      <div
        className="animated-gradient-border absolute inset-0"
        style={{
          borderRadius,
          padding: borderWidth,
          background: `conic-gradient(from var(--border-angle, 0deg), ${gradientColors.join(', ')})`,
          WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
          WebkitMaskComposite: 'xor',
          maskComposite: 'exclude',
        }}
      />
      <div className="relative" style={{ borderRadius }}>
        {children}
      </div>
    </div>
  )
}
