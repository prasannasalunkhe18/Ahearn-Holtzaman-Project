'use client'

import { ScrollReveal } from '@/components/ui/ScrollReveal'
import { InstallationItemsTable } from '@/components/tables/InstallationItemsTable'
import { ERT_LINE2_SUMMARY, ERT_LINE2_INSTALLATION, ERT_LEGEND } from '@/lib/data/seed-data'

export default function ERTLine2Page() {
  return (
    <div className="mx-auto max-w-7xl space-y-10">
      <ScrollReveal>
        <div>
          <h1 className="font-heading text-3xl font-semibold tracking-tight text-[#1A1A1A] sm:text-4xl">
            ERT Line 2 — Anticipated Production &amp; Progress Report
          </h1>
          <p className="mt-1 text-sm text-[#8A8A8A]">
            {ERT_LINE2_SUMMARY.overallCompletion}% overall completion &middot; {ERT_LINE2_SUMMARY.totalProductionHours} production hours logged
          </p>
        </div>
      </ScrollReveal>

      <ScrollReveal delay={60}>
        <section className="glass-panel p-6">
          <p className="text-sm leading-relaxed text-[#5A5A5A]">{ERT_LINE2_SUMMARY.description}</p>
        </section>
      </ScrollReveal>

      {/* Section 1: Installation */}
      <ScrollReveal delay={100}>
        <section id="installation">
          <div className="mb-4 flex items-center gap-3">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-red/10 text-sm font-bold text-brand-red">1</span>
            <h2 className="font-heading text-xl font-semibold text-[#1A1A1A]">Installation</h2>
          </div>
          <div className="glass-panel p-4">
            <InstallationItemsTable items={ERT_LINE2_INSTALLATION} />
          </div>
        </section>
      </ScrollReveal>

      {/* Section 2: ERT Summary & Legend */}
      <ScrollReveal delay={140}>
        <section id="summary-legend">
          <div className="mb-4 flex items-center gap-3">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-red/10 text-sm font-bold text-brand-red">2</span>
            <h2 className="font-heading text-xl font-semibold text-[#1A1A1A]">ERT Summary &amp; Legend</h2>
          </div>
          <div className="glass-panel p-6">
            <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div className="rounded-lg border border-[#E8E5E0] bg-[#F8F7F5] p-4">
                <p className="text-[11px] uppercase tracking-wider text-[#8A8A8A]">Overall Completion</p>
                <p className="mt-1 font-heading text-3xl text-[#1A1A1A]">{ERT_LINE2_SUMMARY.overallCompletion}%</p>
              </div>
              <div className="rounded-lg border border-[#E8E5E0] bg-[#F8F7F5] p-4">
                <p className="text-[11px] uppercase tracking-wider text-[#8A8A8A]">Production Hours</p>
                <p className="mt-1 font-heading text-3xl text-[#1A1A1A]">{ERT_LINE2_SUMMARY.totalProductionHours}</p>
              </div>
              <div className="rounded-lg border border-[#E8E5E0] bg-[#F8F7F5] p-4">
                <p className="text-[11px] uppercase tracking-wider text-[#8A8A8A]">Shift Type</p>
                <p className="mt-1 font-heading text-3xl text-[#1A1A1A]">Night</p>
              </div>
            </div>

            <h3 className="mb-3 text-sm font-semibold uppercase tracking-widest text-[#8A8A8A]">Status Legend</h3>
            <div className="flex flex-wrap gap-4">
              {ERT_LEGEND.map((item) => (
                <div key={item.label} className="flex items-center gap-2">
                  <span className="h-3 w-3 rounded-full" style={{ backgroundColor: item.color }} />
                  <span className="text-sm text-[#5A5A5A]">{item.label}</span>
                </div>
              ))}
            </div>

            <div className="mt-6 rounded-lg border border-[#E8E5E0] bg-[#F8F7F5] p-4">
              <h4 className="mb-2 text-sm font-semibold text-[#1A1A1A]">Key Notes</h4>
              <ul className="space-y-1 text-sm text-[#5A5A5A]">
                <li className="flex gap-2"><span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#5A5A5A]" />Report reflects actual installed quantities, normalized against total scope.</li>
                <li className="flex gap-2"><span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#5A5A5A]" />Accounts for hidden production variables: partial access windows, work stoppages, dependency-driven idle time.</li>
                <li className="flex gap-2"><span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#5A5A5A]" />Several scope items have reached 100% completion; others progress in alignment with prerequisite readiness.</li>
              </ul>
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* Section 3: Progress Pictures */}
      <ScrollReveal delay={180}>
        <section id="photos">
          <div className="mb-4 flex items-center gap-3">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-red/10 text-sm font-bold text-brand-red">3</span>
            <h2 className="font-heading text-xl font-semibold text-[#1A1A1A]">Progress Pictures</h2>
          </div>
          <div className="glass-panel flex flex-col items-center justify-center p-12 text-center">
            <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[#F8F7F5]">
              <svg className="h-8 w-8 text-[#8A8A8A]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="3" y="5" width="18" height="14" rx="2" />
                <circle cx="8.5" cy="10" r="1.5" />
                <path d="m21 15-5-5L5 21" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <h3 className="font-heading text-xl font-semibold text-[#1A1A1A]">Photos Pending Upload</h3>
            <p className="mt-2 max-w-md text-sm text-[#8A8A8A]">
              ERT Line 2 progress pictures will appear here once uploaded through the Admin panel.
            </p>
          </div>
        </section>
      </ScrollReveal>
    </div>
  )
}
