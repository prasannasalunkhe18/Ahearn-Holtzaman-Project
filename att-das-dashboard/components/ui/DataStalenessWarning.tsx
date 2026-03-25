'use client'

import { useMemo } from 'react'

function daysSince(iso: string): number | null {
  const then = new Date(iso)
  if (Number.isNaN(then.getTime())) return null
  const diffMs = Date.now() - then.getTime()
  return Math.floor(diffMs / (1000 * 60 * 60 * 24))
}

export function DataStalenessWarning({
  lastUpdated = '2025-12-23',
  thresholdDays = 14,
}: {
  lastUpdated?: string
  thresholdDays?: number
}) {
  const days = useMemo(() => daysSince(lastUpdated), [lastUpdated])

  if (days === null) return null

  const stale = days > thresholdDays

  if (stale) {
    return (
      <span className="inline-flex items-center gap-1.5 rounded border border-brand-amber/40 bg-brand-amber/10 px-2 py-0.5 text-xs font-medium text-brand-amber">
        <span className="h-1.5 w-1.5 rounded-full bg-brand-amber" />
        Data is {days} days old
      </span>
    )
  }

  const label = days <= 0 ? 'Updated today' : `Updated ${days}d ago`

  return (
    <span className="inline-flex items-center gap-1.5 rounded border border-brand-green/40 bg-brand-green/10 px-2 py-0.5 text-xs font-medium text-[#2D6A2D]">
      <span className="h-1.5 w-1.5 rounded-full bg-brand-green" />
      {label}
    </span>
  )
}
