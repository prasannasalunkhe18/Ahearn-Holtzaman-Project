'use client'

export function FloatingOrb({
  color = 'rgba(139, 26, 26, 0.08)',
  size = 400,
  top,
  left,
  right,
  bottom,
  delay = 0,
  duration = 20,
}: {
  color?: string
  size?: number
  top?: string
  left?: string
  right?: string
  bottom?: string
  delay?: number
  duration?: number
}) {
  return (
    <div
      className="pointer-events-none absolute rounded-full"
      style={{
        width: size,
        height: size,
        top,
        left,
        right,
        bottom,
        background: `radial-gradient(circle, ${color} 0%, transparent 70%)`,
        filter: 'blur(60px)',
        animation: `orbFloat ${duration}s ease-in-out ${delay}s infinite`,
      }}
    />
  )
}
