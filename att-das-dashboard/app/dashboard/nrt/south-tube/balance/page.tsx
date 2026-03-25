'use client'

import { KPICard } from '@/components/dashboard/KPICard'
import { ScrollReveal } from '@/components/ui/ScrollReveal'
import { BalanceTable } from '@/components/tables/BalanceTable'
import { SOUTH_TUBE_BALANCE } from '@/lib/data/seed-data'

export default function SouthTubeBalancePage() {
  const b = SOUTH_TUBE_BALANCE

  return (
    <div className="mx-auto max-w-7xl space-y-8">
      <ScrollReveal>
        <div>
          <h1 className="font-heading text-3xl font-semibold tracking-tight text-[#1A1A1A] sm:text-4xl">
            Balance to Complete
          </h1>
          <p className="mt-1 text-sm text-[#8A8A8A]">NRT South Tube — remaining work breakdown</p>
        </div>
      </ScrollReveal>

      <ScrollReveal delay={80}>
        <div className="glass-panel-strong p-5">
          <h2 className="mb-3 text-xs font-semibold uppercase tracking-widest text-[#8A8A8A]">Total Balance Summary</h2>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-5">
            <div>
              <p className="text-[11px] uppercase tracking-wider text-[#8A8A8A]">Scheduled Outage</p>
              <p className="font-heading text-xl text-[#1A1A1A]">{b.scheduledOutageHours.toLocaleString()} hrs</p>
            </div>
            <div>
              <p className="text-[11px] uppercase tracking-wider text-[#8A8A8A]">Lost Time</p>
              <p className="font-heading text-xl text-red-600">{b.lostTime.toLocaleString()} hrs</p>
            </div>
            <div>
              <p className="text-[11px] uppercase tracking-wider text-[#8A8A8A]">Production</p>
              <p className="font-heading text-xl text-[#1A1A1A]">{b.productionHours} hrs</p>
            </div>
            <div>
              <p className="text-[11px] uppercase tracking-wider text-[#8A8A8A]">Efficiency</p>
              <p className="font-heading text-xl text-[#1A1A1A]">{b.efficiencyToDate}%</p>
            </div>
            <div>
              <p className="text-[11px] uppercase tracking-wider text-[#8A8A8A]">Balance Left</p>
              <p className="font-heading text-xl text-brand-red">{b.overallBalancePct}%</p>
            </div>
          </div>
        </div>
      </ScrollReveal>

      <ScrollReveal delay={120}>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <KPICard title="Total Hours Required" value={b.totalHoursRequired} suffix=" hrs" accentColor="#D48B30" />
          <KPICard title="Total 5-Hr Shifts" value={b.totalShiftsRequired} decimals={1} accentColor="#D48B30" />
        </div>
      </ScrollReveal>

      <ScrollReveal delay={160}>
        <section className="glass-panel p-4">
          <h2 className="mb-4 font-heading text-lg font-semibold text-[#1A1A1A]">Work Items — Balance Breakdown</h2>
          <BalanceTable items={b.items} />
        </section>
      </ScrollReveal>
    </div>
  )
}
