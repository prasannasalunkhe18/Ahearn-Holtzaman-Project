'use client'

export function SmokeBackground({ intensity = 'normal' }: { intensity?: 'subtle' | 'normal' | 'strong' }) {
  const opacityMap = { subtle: 0.06, normal: 0.12, strong: 0.22 }
  const o = opacityMap[intensity]

  return (
    <div className="smoke-overlay" aria-hidden>
      {/* Primary large blob — top left */}
      <div
        className="smoke-blob animate-smoke-drift"
        style={{
          width: '70vw',
          height: '70vw',
          top: '-15%',
          left: '-15%',
          background: `radial-gradient(circle, rgba(139,26,26,${o}) 0%, rgba(139,26,26,${o * 0.3}) 40%, transparent 70%)`,
        }}
      />
      {/* Secondary blob — bottom right */}
      <div
        className="smoke-blob animate-smoke-drift-reverse"
        style={{
          width: '65vw',
          height: '65vw',
          bottom: '-20%',
          right: '-15%',
          background: `radial-gradient(circle, rgba(107,0,0,${o * 0.8}) 0%, rgba(139,26,26,${o * 0.25}) 45%, transparent 70%)`,
        }}
      />
      {/* Center blob */}
      <div
        className="smoke-blob animate-smoke-drift"
        style={{
          width: '50vw',
          height: '50vw',
          top: '35%',
          left: '25%',
          background: `radial-gradient(circle, rgba(139,26,26,${o * 0.6}) 0%, transparent 60%)`,
          animationDelay: '-7s',
        }}
      />
      {/* Top right accent */}
      <div
        className="smoke-blob animate-smoke-drift-reverse"
        style={{
          width: '45vw',
          height: '45vw',
          top: '-5%',
          right: '5%',
          background: `radial-gradient(circle, rgba(107,0,0,${o * 0.5}) 0%, transparent 55%)`,
          animationDelay: '-12s',
        }}
      />
      {/* Bottom left accent */}
      <div
        className="smoke-blob animate-smoke-drift"
        style={{
          width: '40vw',
          height: '40vw',
          bottom: '10%',
          left: '5%',
          background: `radial-gradient(circle, rgba(139,26,26,${o * 0.4}) 0%, transparent 55%)`,
          animationDelay: '-18s',
        }}
      />

      <div className="noise-overlay absolute inset-0" />
    </div>
  )
}
