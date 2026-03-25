'use client'

import { ScrollReveal } from '@/components/ui/ScrollReveal'
import { RF_JUMPERS, RF_JUMPER_TESTING_SEGMENTS } from '@/lib/data/seed-data'

export default function SouthTubeRFJumperPage() {
  return (
    <div className="mx-auto max-w-7xl space-y-8">
      <ScrollReveal>
        <div>
          <h1 className="font-heading text-3xl font-semibold tracking-tight text-[#1A1A1A] sm:text-4xl">
            RF Jumper Installation &amp; PIM/Sweep Testing
          </h1>
          <p className="mt-1 text-sm text-[#8A8A8A]">NRT South Tube — RF jumper status and tunnel segment testing</p>
        </div>
      </ScrollReveal>

      <ScrollReveal delay={80}>
        <section className="glass-panel overflow-hidden p-4">
          <h2 className="mb-4 font-heading text-lg font-semibold text-[#1A1A1A]">RF Jumper Installation Status</h2>
          <div className="overflow-x-auto rounded-lg border border-[#E8E5E0]">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="bg-[#F8F7F5]">
                  <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wider text-[#8A8A8A]">Item / Location</th>
                  <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wider text-[#8A8A8A]">Status</th>
                  <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wider text-[#8A8A8A]">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E8E5E0]">
                {RF_JUMPERS.map((item, i) => (
                  <tr key={i} className="transition-colors hover:bg-[#F8F7F5]">
                    <td className="px-4 py-2.5 font-medium text-[#1A1A1A]">{item.location}</td>
                    <td className="px-4 py-2.5">
                      <span className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium ${
                        item.status === 'installed'
                          ? 'border-brand-green bg-brand-green/20 text-brand-green'
                          : 'border-brand-red bg-transparent text-brand-red'
                      }`}>
                        {item.status === 'installed' ? 'Installed' : 'Incomplete'}
                      </span>
                    </td>
                    <td className="px-4 py-2.5 tabular-nums text-[#8A8A8A]">{item.date ?? '—'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </ScrollReveal>

      <ScrollReveal delay={120}>
        <section className="glass-panel overflow-hidden p-4">
          <h2 className="mb-4 font-heading text-lg font-semibold text-[#1A1A1A]">Tunnel Segment Testing Status</h2>
          <div className="overflow-x-auto rounded-lg border border-[#E8E5E0]">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="bg-[#F8F7F5]">
                  <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wider text-[#8A8A8A]">Segment</th>
                  <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wider text-[#8A8A8A]">Approx. Length</th>
                  <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wider text-[#8A8A8A]">Completed Testing</th>
                  <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wider text-[#8A8A8A]">In Progress / Pending</th>
                  <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wider text-[#8A8A8A]">Not Started</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E8E5E0]">
                {RF_JUMPER_TESTING_SEGMENTS.map((seg, i) => (
                  <tr key={i} className="transition-colors hover:bg-[#F8F7F5]">
                    <td className="px-4 py-2.5 font-medium text-[#1A1A1A]">{seg.segment}</td>
                    <td className="px-4 py-2.5 tabular-nums text-[#5A5A5A]">{seg.approxLength}</td>
                    <td className="px-4 py-2.5 text-[#5A5A5A]">{seg.completedTesting || '—'}</td>
                    <td className="px-4 py-2.5 text-brand-amber">{seg.inProgress || '—'}</td>
                    <td className="px-4 py-2.5 text-[#8A8A8A]">{seg.notStarted || '—'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </ScrollReveal>
    </div>
  )
}
