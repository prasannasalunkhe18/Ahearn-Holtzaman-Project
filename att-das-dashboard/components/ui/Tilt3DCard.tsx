'use client'

import { useRef, useState, type ReactNode, type MouseEvent } from 'react'

interface Tilt3DCardProps {
  children: ReactNode
  className?: string
  glowColor?: string
  intensity?: number
  scale?: number
  borderRadius?: string
}

export function Tilt3DCard({
  children,
  className = '',
  glowColor = 'rgba(139, 26, 26, 0.15)',
  intensity = 15,
  scale = 1.02,
  borderRadius = '20px',
}: Tilt3DCardProps) {
  const ref = useRef<HTMLDivElement>(null)
  const [style, setStyle] = useState({
    transform: 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1,1,1)',
    transition: 'transform 0.6s cubic-bezier(0.03,0.98,0.52,0.99)',
  })
  const [glowStyle, setGlowStyle] = useState({ opacity: 0, background: '' })
  const [shineStyle, setShineStyle] = useState({ opacity: 0, background: '' })

  function handleMove(e: MouseEvent<HTMLDivElement>) {
    if (!ref.current) return
    const rect = ref.current.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    const centerX = rect.width / 2
    const centerY = rect.height / 2
    const rotateX = ((y - centerY) / centerY) * -intensity
    const rotateY = ((x - centerX) / centerX) * intensity

    setStyle({
      transform: `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(${scale},${scale},${scale})`,
      transition: 'transform 0.1s ease-out',
    })
    setGlowStyle({
      opacity: 1,
      background: `radial-gradient(circle at ${x}px ${y}px, ${glowColor} 0%, transparent 60%)`,
    })
    setShineStyle({
      opacity: 0.08,
      background: `radial-gradient(circle at ${x}px ${y}px, rgba(255,255,255,0.8) 0%, transparent 50%)`,
    })
  }

  function handleLeave() {
    setStyle({
      transform: 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1,1,1)',
      transition: 'transform 0.6s cubic-bezier(0.03,0.98,0.52,0.99)',
    })
    setGlowStyle({ opacity: 0, background: '' })
    setShineStyle({ opacity: 0, background: '' })
  }

  return (
    <div
      ref={ref}
      className={`relative overflow-hidden ${className}`}
      style={{ ...style, borderRadius, transformStyle: 'preserve-3d' }}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
    >
      {/* Glow layer */}
      <div
        className="pointer-events-none absolute inset-0 z-10 transition-opacity duration-300"
        style={{ ...glowStyle, borderRadius }}
      />
      {/* Shine layer */}
      <div
        className="pointer-events-none absolute inset-0 z-20 transition-opacity duration-300"
        style={{ ...shineStyle, borderRadius }}
      />
      {/* Content */}
      <div className="relative z-30" style={{ transform: 'translateZ(30px)' }}>
        {children}
      </div>
    </div>
  )
}
