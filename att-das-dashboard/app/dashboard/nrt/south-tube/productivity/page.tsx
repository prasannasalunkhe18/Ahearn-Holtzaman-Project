'use client'

import { KPICard } from '@/components/dashboard/KPICard'
import { ScrollReveal } from '@/components/ui/ScrollReveal'
import { WeeklyProductionTable } from '@/components/tables/WeeklyProductionTable'
import { ProductionLostTimeChart } from '@/components/dashboard/ProductionLostTimeChart'
import { SOUTH_TUBE_WEEKLY_PRODUCTION, SOUTH_TUBE_PRODUCTIVITY } from '@/lib/data/seed-data'

export default function SouthTubeProductivityPage() {
  const p = SOUTH_TUBE_PRODUCTIVITY
  const chartData = SOUTH_TUBE_WEEKLY_PRODUCTION.slice(-20)

  return (
    <div className="mx-auto max-w-7xl space-y-8">
      <ScrollReveal>
        <div>
          <h1 className="font-heading text-3xl font-semibold tracking-tight text-[#1A1A1A] sm:text-4xl">
            Productivity Insights
          </h1>
          <p className="mt-1 text-sm text-[#8A8A8A]">NRT South Tube — overall performance analytics</p>
        </div>
      </ScrollReveal>

      <ScrollReveal delay={80}>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <KPICard title="Weeks Tracked" value={p.totalWeeksTracked} accentColor="#2D6A2D" />
          <KPICard title="Avg % Completed" value={p.avgPctCompleted} suffix="%" decimals={2} accentColor="#D48B30" />
          <KPICard title="Total Production Hrs" value={p.totalProductionHours} suffix=" hrs" accentColor="#2D6A2D" />
          <KPICard title="Total Lost Time" value={p.totalLostTime} suffix=" hrs" accentColor="#8B1A1A" />
        </div>
      </ScrollReveal>

      <ScrollReveal delay={120}>
        <section className="glass-panel p-6">
          <h2 className="mb-4 font-heading text-lg font-semibold text-[#1A1A1A]">Blackout / Zero Output Weeks</h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="rounded-lg border border-[#E8E5E0] bg-red-50 p-4">
              <p className="text-3xl font-heading text-red-600">{p.blackoutWeeks}</p>
              <p className="text-sm text-[#5A5A5A]">weeks ({p.blackoutShifts} shifts) with 0% completion</p>
              <p className="mt-1 text-xs text-[#8A8A8A]">No shifts, work paused, blackout periods, or access issues</p>
            </div>
            <div className="space-y-2">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-[#8A8A8A]">Shift Breakdown</h3>
              {p.shiftSummary.map((s) => (
                <div key={s.label} className="flex items-center justify-between rounded-md border border-[#E8E5E0] bg-[#F8F7F5] px-3 py-2">
                  <span className="text-sm text-[#5A5A5A]">{s.label}</span>
                  <span className="font-heading text-lg text-[#1A1A1A]">{s.weeks}</span>
                </div>
              ))}
            </div>
          </div>
        </section>
      </ScrollReveal>

      <ScrollReveal delay={160}>
        <section>
          <h2 className="mb-3 text-sm font-semibold uppercase tracking-widest text-[#8A8A8A]">
            Production vs Lost Time — Last 20 Weeks
          </h2>
          <div className="glass-panel p-4">
            <ProductionLostTimeChart data={chartData} />
          </div>
        </section>
      </ScrollReveal>

      <ScrollReveal delay={200}>
        <section className="glass-panel p-4">
          <WeeklyProductionTable data={SOUTH_TUBE_WEEKLY_PRODUCTION} />
        </section>
      </ScrollReveal>
    </div>
  )
}
