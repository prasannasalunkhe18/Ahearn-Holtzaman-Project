'use client'

import Link from 'next/link'
import { ScrollReveal } from '@/components/ui/ScrollReveal'
import { Tilt3DCard } from '@/components/ui/Tilt3DCard'
import {
  SOUTH_TUBE_SUMMARY,
  NORTH_TUBE_SUMMARY,
  ERT_LINE2_SUMMARY,
} from '@/lib/data/seed-data'

const nrtScheduled = SOUTH_TUBE_SUMMARY.scheduledOutageHours + NORTH_TUBE_SUMMARY.scheduledOutageHours
const nrtProduction = SOUTH_TUBE_SUMMARY.productionHours + NORTH_TUBE_SUMMARY.productionHours
const nrtLostTime = SOUTH_TUBE_SUMMARY.lostTime + NORTH_TUBE_SUMMARY.lostTime
const nrtPct = Math.round((SOUTH_TUBE_SUMMARY.pctComplete + NORTH_TUBE_SUMMARY.pctComplete) / 2)

function CircularProgress({ pct, color, size = 120 }: { pct: number; color: string; size?: number }) {
  const radius = (size - 12) / 2
  const circumference = 2 * Math.PI * radius
  const offset = circumference - (pct / 100) * circumference

  return (
    <div className="relative" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="rgba(232, 229, 224, 0.5)"
          strokeWidth="6"
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth="6"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          className="transition-all duration-1000 ease-out"
          style={{ filter: `drop-shadow(0 0 6px ${color}40)` }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="font-heading text-3xl font-bold text-[#1A1A1A]">{pct}%</span>
        <span className="text-[10px] uppercase tracking-wider text-[#8A8A8A]">Complete</span>
      </div>
    </div>
  )
}

function StatChip({ label, value, sub }: { label: string; value: string; sub: string }) {
  return (
    <div className="stat-pill p-3">
      <p className="text-[10px] font-semibold uppercase tracking-wider text-[#8A8A8A]">{label}</p>
      <p className="mt-0.5 font-heading text-lg text-[#1A1A1A]">{value}</p>
      <p className="text-[10px] text-[#8A8A8A]">{sub}</p>
    </div>
  )
}

export default function DashboardPage() {
  return (
    <div className="mx-auto max-w-6xl space-y-10 py-4">
      <ScrollReveal>
        <div className="text-center">
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-brand-red">AT&amp;T DAS Installation</p>
          <h1 className="font-heading text-3xl font-bold tracking-tight text-[#1A1A1A] sm:text-4xl lg:text-5xl">
            Select a Project
          </h1>
          <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-[#8A8A8A]">
            Track installation progress across two active tunnel projects in real-time
          </p>
        </div>
      </ScrollReveal>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
        {/* NRT Project Card */}
        <ScrollReveal delay={100}>
          <Link href="/dashboard/nrt" className="block">
            <Tilt3DCard className="cursor-pointer" glowColor="rgba(45, 106, 45, 0.12)" intensity={8}>
              <div className="depth-card">
                {/* Top gradient strip */}
                <div className="h-1 bg-gradient-to-r from-brand-green via-brand-green/70 to-brand-green/30" />

                <div className="p-6 sm:p-8">
                  {/* Header row */}
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <div className="mb-1 flex items-center gap-2">
                        <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-brand-green/10">
                          <span className="h-2 w-2 rounded-full bg-brand-green animate-pulse-ring" />
                        </span>
                        <span className="text-[10px] font-semibold uppercase tracking-wider text-brand-green">Active</span>
                      </div>
                      <h2 className="font-heading text-2xl font-bold text-[#1A1A1A] sm:text-3xl">NRT Project</h2>
                      <p className="mt-0.5 text-sm text-[#8A8A8A]">North River Tunnel</p>
                    </div>
                    <CircularProgress pct={nrtPct} color="#2D6A2D" />
                  </div>

                  {/* Stats grid */}
                  <div className="mt-6 grid grid-cols-2 gap-2 sm:grid-cols-3">
                    <StatChip label="South Tube" value={`${SOUTH_TUBE_SUMMARY.pctComplete}%`} sub={`${SOUTH_TUBE_SUMMARY.productionHours.toLocaleString()} hrs`} />
                    <StatChip label="North Tube" value={`${NORTH_TUBE_SUMMARY.pctComplete}%`} sub={`${NORTH_TUBE_SUMMARY.productionHours} hrs`} />
                    <StatChip label="Scheduled" value={`${nrtScheduled.toLocaleString()}`} sub="Total hours" />
                    <StatChip label="Production" value={`${nrtProduction.toLocaleString()}`} sub="Hours to date" />
                    <StatChip label="Lost Time" value={`${nrtLostTime.toLocaleString()}`} sub="Hours delayed" />
                  </div>

                  {/* Scope tags */}
                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {['South Tube (8 reports)', 'North Tube', 'Ventilation & Portals'].map((tag) => (
                      <span key={tag} className="rounded-full border border-brand-green/20 bg-brand-green/5 px-2.5 py-1 text-[11px] font-medium text-brand-green">
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* CTA */}
                  <div className="mt-6 flex items-center gap-2 text-sm font-semibold text-brand-green">
                    Open Project
                    <svg className="h-4 w-4 transition-transform group-hover:translate-x-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                </div>
              </div>
            </Tilt3DCard>
          </Link>
        </ScrollReveal>

        {/* ERT Project Card */}
        <ScrollReveal delay={200}>
          <Link href="/dashboard/ert" className="block">
            <Tilt3DCard className="cursor-pointer" glowColor="rgba(139, 26, 26, 0.12)" intensity={8}>
              <div className="depth-card">
                <div className="h-1 bg-gradient-to-r from-brand-red via-brand-red/70 to-brand-red/30" />

                <div className="p-6 sm:p-8">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <div className="mb-1 flex items-center gap-2">
                        <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-brand-amber/10">
                          <span className="h-2 w-2 rounded-full bg-brand-amber animate-pulse-ring" />
                        </span>
                        <span className="text-[10px] font-semibold uppercase tracking-wider text-brand-amber">In Progress</span>
                      </div>
                      <h2 className="font-heading text-2xl font-bold text-[#1A1A1A] sm:text-3xl">ERT Project</h2>
                      <p className="mt-0.5 text-sm text-[#8A8A8A]">East River Tunnel</p>
                    </div>
                    <CircularProgress pct={ERT_LINE2_SUMMARY.overallCompletion} color="#8B1A1A" />
                  </div>

                  <div className="mt-6 grid grid-cols-3 gap-2">
                    <StatChip label="Completion" value={`${ERT_LINE2_SUMMARY.overallCompletion}%`} sub="Line 2 overall" />
                    <StatChip label="Production" value={`${ERT_LINE2_SUMMARY.totalProductionHours}`} sub="Hours logged" />
                    <StatChip label="Shift Type" value="Night" sub="Primary ops" />
                  </div>

                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {['Installation Tracker', 'Summary & Legend', 'Progress Pictures'].map((tag) => (
                      <span key={tag} className="rounded-full border border-brand-red/20 bg-brand-red/5 px-2.5 py-1 text-[11px] font-medium text-brand-red">
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="mt-6 flex items-center gap-2 text-sm font-semibold text-brand-red">
                    Open Project
                    <svg className="h-4 w-4 transition-transform group-hover:translate-x-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                </div>
              </div>
            </Tilt3DCard>
          </Link>
        </ScrollReveal>
      </div>
    </div>
  )
}
