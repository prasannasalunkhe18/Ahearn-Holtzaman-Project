'use client'

import { ProgressBar } from '@/components/ui/ProgressBar'

interface LocationRow {
  name: string
  scheduledHrs: number | null
  lostTime: number | null
  productionHrs: number | null
  pctComplete: number | null
}

export type LocationProgressBarProps = {
  locations: LocationRow[]
}

function fmt(v: number | null): string {
  if (v == null) return '—'
  return v.toLocaleString('en-US', { maximumFractionDigits: 1 })
}

function progressColor(pct: number): 'green' | 'amber' | 'red' {
  if (pct >= 80) return 'green'
  if (pct >= 40) return 'amber'
  return 'red'
}

export function LocationProgressBar({ locations }: LocationProgressBarProps) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-[#E8E5E0] text-left text-xs uppercase tracking-wider text-[#8A8A8A]">
            <th className="py-3 pr-4 font-medium">Location</th>
            <th className="px-4 py-3 font-medium text-right">Sched Hrs</th>
            <th className="px-4 py-3 font-medium text-right">Lost Time</th>
            <th className="px-4 py-3 font-medium text-right">Prod Hrs</th>
            <th className="px-4 py-3 font-medium text-right">% Complete</th>
            <th className="py-3 pl-4 font-medium" style={{ minWidth: 160 }}>
              Progress
            </th>
          </tr>
        </thead>
        <tbody>
          {locations.map((loc) => {
            const pct = loc.pctComplete ?? 0
            return (
              <tr
                key={loc.name}
                className="border-b border-[#E8E5E0] transition-colors hover:bg-[#F8F7F5]"
              >
                <td className="py-3 pr-4 font-medium text-[#1A1A1A]">{loc.name}</td>
                <td className="px-4 py-3 text-right tabular-nums text-[#5A5A5A]">
                  {fmt(loc.scheduledHrs)}
                </td>
                <td className="px-4 py-3 text-right tabular-nums text-[#B91C1C]">
                  {fmt(loc.lostTime)}
                </td>
                <td className="px-4 py-3 text-right tabular-nums text-[#5A5A5A]">
                  {fmt(loc.productionHrs)}
                </td>
                <td className="px-4 py-3 text-right tabular-nums text-[#5A5A5A]">
                  {pct.toFixed(1)}%
                </td>
                <td className="py-3 pl-4">
                  <ProgressBar
                    value={pct}
                    color={progressColor(pct)}
                    height="h-2.5"
                    animate
                  />
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}
