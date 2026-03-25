'use client'

import Link from 'next/link'
import { KPICard } from '@/components/dashboard/KPICard'
import { ScrollReveal } from '@/components/ui/ScrollReveal'
import { SOUTH_TUBE_SUMMARY } from '@/lib/data/seed-data'

const PAGES = [
  { href: '/dashboard/nrt/south-tube/productivity', label: 'Productivity Insights', desc: 'Weekly performance analytics and shift breakdown', icon: '📊' },
  { href: '/dashboard/nrt/south-tube/balance', label: 'Balance to Complete', desc: 'Remaining work items and required shifts', icon: '⚖️' },
  { href: '/dashboard/nrt/south-tube/installation', label: 'Installation', desc: 'Full installation items tracker', icon: '🔧' },
  { href: '/dashboard/nrt/south-tube/fiber', label: 'Fiber Install & Testing', desc: 'Fiber optic installation summary', icon: '🔌' },
  { href: '/dashboard/nrt/south-tube/rf-jumper', label: 'RF Jumper & PIM/Sweep', desc: 'RF jumper and tunnel testing', icon: '📡' },
  { href: '/dashboard/nrt/south-tube/rf-installation', label: 'RF Install & PIM/Sweep', desc: 'PIM/Sweep testing results', icon: '✅' },
  { href: '/dashboard/nrt/south-tube/remote-power', label: 'Remote Power & Serial Nos.', desc: 'Power and serial number tracking', icon: '⚡' },
  { href: '/dashboard/nrt/south-tube/photos', label: 'Progress Pictures', desc: 'Visual progress documentation', icon: '📸' },
]

export default function SouthTubeSummaryPage() {
  const s = SOUTH_TUBE_SUMMARY

  return (
    <div className="mx-auto max-w-7xl space-y-8">
      <ScrollReveal>
        <div>
          <p className="mb-1 text-xs font-semibold uppercase tracking-[0.2em] text-brand-green">South Tube</p>
          <h1 className="font-heading text-3xl font-bold tracking-tight text-[#1A1A1A] sm:text-4xl">
            NRT South Tube
          </h1>
          <p className="mt-1 text-sm text-[#8A8A8A]">Production progress report — {s.pctComplete}% complete</p>
        </div>
      </ScrollReveal>

      <ScrollReveal delay={80}>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <KPICard title="Production Complete" value={s.pctComplete} suffix="%" subtitle={`${s.productionHours} of ${s.scheduledOutageHours} hrs`} accentColor="#2D6A2D" />
          <KPICard title="Lost Time" value={s.lostTime} suffix=" hrs" subtitle="Amtrak delays + non-working" accentColor="#8B1A1A" />
          <KPICard title="Required Shifts (5hr)" value={s.shiftsAt5hr} subtitle={`${s.requiredHoursAll} hrs remaining`} accentColor="#D48B30" />
          <KPICard title="Required Shifts (3hr)" value={s.shiftsAt3hr} subtitle="At 3-hr production/shift" accentColor="#D48B30" />
        </div>
      </ScrollReveal>

      <ScrollReveal delay={160}>
        <section>
          <h2 className="mb-4 text-xs font-semibold uppercase tracking-[0.15em] text-[#8A8A8A]">Reports &amp; Details</h2>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {PAGES.map((page, i) => (
              <ScrollReveal key={page.href} delay={180 + i * 40}>
                <Link
                  href={page.href}
                  className="group depth-card flex flex-col p-5 transition-all hover:border-brand-red/15 hover:-translate-y-1"
                >
                  <span className="mb-2 text-2xl">{page.icon}</span>
                  <h3 className="font-heading text-sm font-bold text-[#1A1A1A] group-hover:text-brand-red transition-colors">
                    {page.label}
                  </h3>
                  <p className="mt-1 flex-1 text-xs leading-relaxed text-[#8A8A8A]">{page.desc}</p>
                  <div className="mt-3 flex items-center gap-1 text-[11px] font-semibold text-brand-red opacity-0 transition-all group-hover:opacity-100 group-hover:translate-x-1">
                    View
                    <svg className="h-3 w-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                      <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                </Link>
              </ScrollReveal>
            ))}
          </div>
        </section>
      </ScrollReveal>
    </div>
  )
}
