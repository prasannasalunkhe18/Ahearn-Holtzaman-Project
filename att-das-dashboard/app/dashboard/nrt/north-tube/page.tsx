'use client'

import Link from 'next/link'
import { KPICard } from '@/components/dashboard/KPICard'
import { ScrollReveal } from '@/components/ui/ScrollReveal'
import { WeeklyProductionTable } from '@/components/tables/WeeklyProductionTable'
import { ProductionLostTimeChart } from '@/components/dashboard/ProductionLostTimeChart'
import { NORTH_TUBE_SUMMARY, NORTH_TUBE_WEEKLY_PRODUCTION } from '@/lib/data/seed-data'

const PAGES = [
  { href: '/dashboard/nrt/north-tube/balance', label: 'Balance to Complete', desc: 'Remaining work and shift requirements' },
  { href: '/dashboard/nrt/north-tube/installation', label: 'Installation', desc: 'Installation items tracker' },
  { href: '/dashboard/nrt/north-tube/photos', label: 'Progress Pictures', desc: 'Visual progress documentation' },
]

export default function NorthTubeSummaryPage() {
  const s = NORTH_TUBE_SUMMARY

  return (
    <div className="mx-auto max-w-7xl space-y-8">
      <ScrollReveal>
        <div>
          <h1 className="font-heading text-3xl font-semibold tracking-tight text-[#1A1A1A] sm:text-4xl">
            NRT North Tube
          </h1>
          <p className="mt-1 text-sm text-[#8A8A8A]">Anticipated production report — overall: {s.pctComplete}% complete</p>
        </div>
      </ScrollReveal>

      <ScrollReveal delay={80}>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <KPICard title="Production Complete" value={s.pctComplete} suffix="%" subtitle={`${s.productionHours} of ${s.scheduledOutageHours} hrs`} accentColor="#D48B30" />
          <KPICard title="Lost Time" value={s.lostTime} suffix=" hrs" subtitle="Amtrak delays + non-working" accentColor="#8B1A1A" />
          <KPICard title="Required Shifts (5hr)" value={s.shiftsAt5hr} subtitle={`${s.requiredHoursAll} hrs remaining`} accentColor="#D48B30" />
          <KPICard title="Efficiency" value={55.28} suffix="%" decimals={2} subtitle="Overall production to date" accentColor="#2D6A2D" />
        </div>
      </ScrollReveal>

      <ScrollReveal delay={120}>
        <section>
          <h2 className="mb-4 text-sm font-semibold uppercase tracking-widest text-[#8A8A8A]">Reports & Details</h2>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            {PAGES.map((page) => (
              <Link key={page.href} href={page.href} className="group glass-panel p-4 transition-all hover:border-brand-red/20 hover:shadow-md">
                <h3 className="font-heading text-sm font-semibold text-[#1A1A1A] group-hover:text-brand-red transition-colors">{page.label}</h3>
                <p className="mt-1 text-xs text-[#8A8A8A]">{page.desc}</p>
              </Link>
            ))}
          </div>
        </section>
      </ScrollReveal>

      <ScrollReveal delay={160}>
        <section>
          <h2 className="mb-3 text-sm font-semibold uppercase tracking-widest text-[#8A8A8A]">
            Production vs Lost Time
          </h2>
          <div className="glass-panel p-4">
            <ProductionLostTimeChart data={NORTH_TUBE_WEEKLY_PRODUCTION} />
          </div>
        </section>
      </ScrollReveal>

      <ScrollReveal delay={200}>
        <section className="glass-panel p-4">
          <WeeklyProductionTable data={NORTH_TUBE_WEEKLY_PRODUCTION} />
        </section>
      </ScrollReveal>
    </div>
  )
}
