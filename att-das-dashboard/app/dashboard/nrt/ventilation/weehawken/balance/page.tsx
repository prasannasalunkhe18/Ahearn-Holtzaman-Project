'use client'

import { KPICard } from '@/components/dashboard/KPICard'
import { ScrollReveal } from '@/components/ui/ScrollReveal'
import { BalanceTable } from '@/components/tables/BalanceTable'
import { WEEHAWKEN_BALANCE } from '@/lib/data/seed-data'

export default function WeehawkenBalancePage() {
  const b = WEEHAWKEN_BALANCE

  return (
    <div className="mx-auto max-w-7xl space-y-8">
      <ScrollReveal>
        <div>
          <h1 className="font-heading text-3xl font-semibold tracking-tight text-[#1A1A1A] sm:text-4xl">
            Weehawken — Balance of Work
          </h1>
          <p className="mt-1 text-sm text-[#8A8A8A]">Remaining production hours and shift requirements</p>
        </div>
      </ScrollReveal>

      <ScrollReveal delay={80}>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <KPICard title="Total Hours Required" value={b.totalHoursRequired} suffix=" hrs" accentColor="#D48B30" />
          <KPICard title="Scheduled Outage (To Date)" value={b.scheduledOutageHours} suffix=" hrs" accentColor="#8A8A8A" />
        </div>
      </ScrollReveal>

      <ScrollReveal delay={120}>
        <section className="glass-panel p-4">
          <h2 className="mb-4 font-heading text-lg font-semibold text-[#1A1A1A]">Balance Breakdown</h2>
          <BalanceTable items={b.items} showCompletion={false} />
        </section>
      </ScrollReveal>
    </div>
  )
}
