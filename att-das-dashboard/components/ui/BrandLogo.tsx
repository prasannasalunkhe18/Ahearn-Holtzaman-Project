'use client'

import Image from 'next/image'

export function BrandLogo({
  width,
  height,
  className = '',
  priority = false,
  variant = 'dark',
}: {
  width: number
  height: number
  className?: string
  priority?: boolean
  /** "dark" keeps the black plate (sidebar/dashboard). "light" uses a transparent asset that floats on light pages. */
  variant?: 'dark' | 'light'
}) {
  if (variant === 'light') {
    return (
      <Image
        src="/logo-light.png"
        alt="Ahearn Holtzman Inc."
        width={width}
        height={height}
        priority={priority}
        className={`block h-auto max-w-full [image-rendering:-webkit-optimize-contrast] ${className}`.trim()}
      />
    )
  }

  return (
    <span
      className={`inline-flex overflow-hidden rounded-lg bg-black shadow-sm ring-1 ring-black/10 ${className}`.trim()}
    >
      <Image
        src="/logo.png"
        alt="Ahearn Holtzman Inc."
        width={width}
        height={height}
        priority={priority}
        className="block h-auto max-w-full [image-rendering:-webkit-optimize-contrast]"
      />
    </span>
  )
}
