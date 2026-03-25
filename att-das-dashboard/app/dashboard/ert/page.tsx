'use client'

import Link from 'next/link'
import { KPICard } from '@/components/dashboard/KPICard'
import { ScrollReveal } from '@/components/ui/ScrollReveal'
import { Tilt3DCard } from '@/components/ui/Tilt3DCard'
import { ERT_LINE2_SUMMARY } from '@/lib/data/seed-data'

export default function ERTOverviewPage() {
  const pct = ERT_LINE2_SUMMARY.overallCompletion
  const radius = 50
  const circumference = 2 * Math.PI * radius
  const offset = circumference - (pct / 100) * circumference

  return (
    <div className="mx-auto max-w-7xl space-y-8">
      <ScrollReveal>
        <div>
          <p className="mb-1 text-xs font-semibold uppercase tracking-[0.2em] text-brand-red">East River Tunnel</p>
          <h1 className="font-heading text-3xl font-bold tracking-tight text-[#1A1A1A] sm:text-4xl">
            ERT Project Overview
          </h1>
          <p className="mt-1 text-sm text-[#8A8A8A]">AT&amp;T DAS Installation — Night-shift operations</p>
        </div>
      </ScrollReveal>

      <ScrollReveal delay={80}>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <KPICard title="Overall Completion" value={ERT_LINE2_SUMMARY.overallCompletion} suffix="%" accentColor="#8B1A1A" subtitle="ERT-2 Line 2" />
          <KPICard title="Production Hours" value={ERT_LINE2_SUMMARY.totalProductionHours} suffix=" hrs" accentColor="#2D6A2D" subtitle="Night-shift operations" />
          <KPICard title="Shift Type" value={0} prefix="Night" suffix="" accentColor="#D48B30" subtitle="Primary operations schedule" />
        </div>
      </ScrollReveal>

      <ScrollReveal delay={120}>
        <section className="depth-card p-6">
          <h2 className="mb-3 font-heading text-lg font-bold text-[#1A1A1A]">Summary</h2>
          <p className="text-sm leading-relaxed text-[#5A5A5A]">{ERT_LINE2_SUMMARY.description}</p>
        </section>
      </ScrollReveal>

      <ScrollReveal delay={160}>
        <Link href="/dashboard/ert/line-2" className="block">
          <Tilt3DCard className="cursor-pointer" glowColor="rgba(139,26,26,0.1)" intensity={6}>
            <div className="depth-card p-6 sm:p-8">
              <div className="flex items-center gap-6">
                {/* Circular progress */}
                <div className="relative hidden h-28 w-28 shrink-0 sm:block">
                  <svg width="112" height="112" className="-rotate-90">
                    <circle cx="56" cy="56" r={radius} fill="none" stroke="rgba(232,229,224,0.5)" strokeWidth="6" />
                    <circle
                      cx="56" cy="56" r={radius} fill="none"
                      stroke="#8B1A1A" strokeWidth="6" strokeLinecap="round"
                      strokeDasharray={circumference} strokeDashoffset={offset}
                      style={{ filter: 'drop-shadow(0 0 6px rgba(139,26,26,0.3))' }}
                    />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="font-heading text-2xl font-bold text-[#1A1A1A]">{pct}%</span>
                    <span className="text-[10px] uppercase tracking-wider text-[#8A8A8A]">Complete</span>
                  </div>
                </div>

                <div className="min-w-0 flex-1">
                  <div className="mb-1 flex items-center gap-2">
                    <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-brand-amber/10">
                      <span className="h-1.5 w-1.5 rounded-full bg-brand-amber animate-pulse" />
                    </span>
                    <span className="text-[10px] font-semibold uppercase tracking-wider text-brand-amber">Active Report</span>
                  </div>
                  <h3 className="font-heading text-xl font-bold text-[#1A1A1A] sm:text-2xl">
                    ERT Line 2 — Production &amp; Progress Report
                  </h3>
                  <p className="mt-1 text-sm text-[#8A8A8A]">
                    Installation table, ERT summary &amp; legend, and progress pictures
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {['Installation Tracker', 'Summary & Legend', 'Progress Pictures'].map((tag) => (
                      <span key={tag} className="rounded-full border border-brand-red/15 bg-brand-red/5 px-2.5 py-1 text-[11px] font-medium text-brand-red">
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="mt-4 flex items-center gap-2 text-sm font-semibold text-brand-red">
                    View Full Report
                    <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </Tilt3DCard>
        </Link>
      </ScrollReveal>
    </div>
  )
}
