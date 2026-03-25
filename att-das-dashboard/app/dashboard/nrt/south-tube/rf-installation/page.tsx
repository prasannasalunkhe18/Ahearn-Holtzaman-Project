'use client'

import { ScrollReveal } from '@/components/ui/ScrollReveal'
import { RF_TEST_SEGMENTS, RF_INSTALLATION_NARRATIVE } from '@/lib/data/seed-data'

export default function SouthTubeRFInstallationPage() {
  return (
    <div className="mx-auto max-w-7xl space-y-8">
      <ScrollReveal>
        <div>
          <h1 className="font-heading text-3xl font-semibold tracking-tight text-[#1A1A1A] sm:text-4xl">
            RF Installation &amp; PIM/Sweep Testing Summary
          </h1>
          <p className="mt-1 text-sm text-[#8A8A8A]">NRT South Tube — RF PIM / Sweep testing results</p>
        </div>
      </ScrollReveal>

      <ScrollReveal delay={80}>
        <div className="glass-panel overflow-hidden p-4">
          <div className="overflow-x-auto rounded-lg border border-[#E8E5E0]">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="bg-[#F8F7F5]">
                  <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wider text-[#8A8A8A]">Section / MM Marker</th>
                  <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wider text-[#8A8A8A]">Status</th>
                  <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wider text-[#8A8A8A]">Notes</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E8E5E0]">
                {RF_TEST_SEGMENTS.map((seg, i) => (
                  <tr key={i} className="transition-colors hover:bg-[#F8F7F5]">
                    <td className="px-4 py-2.5 font-medium text-[#1A1A1A]">{seg.segment}</td>
                    <td className="px-4 py-2.5">
                      <span className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium ${
                        seg.status === 'completed'
                          ? 'border-brand-green bg-brand-green/20 text-brand-green'
                          : 'border-brand-amber bg-brand-amber/20 text-brand-amber'
                      }`}>
                        {seg.status === 'completed' ? 'Passed' : 'In Progress'}
                      </span>
                    </td>
                    <td className="px-4 py-2.5 text-[#5A5A5A]">{seg.notes}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </ScrollReveal>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <ScrollReveal delay={120}>
          <section className="glass-panel p-6">
            <h2 className="mb-3 font-heading text-lg font-semibold text-[#1A1A1A]">Completed Work</h2>
            <ul className="space-y-2">
              {RF_INSTALLATION_NARRATIVE.completed.map((text, i) => (
                <li key={i} className="flex gap-2 text-sm text-[#5A5A5A]">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-green" />
                  {text}
                </li>
              ))}
            </ul>
          </section>
        </ScrollReveal>

        <ScrollReveal delay={160}>
          <section className="glass-panel p-6">
            <h2 className="mb-3 font-heading text-lg font-semibold text-[#1A1A1A]">Testing In Progress</h2>
            <ul className="space-y-2">
              {RF_INSTALLATION_NARRATIVE.inProgress.map((text, i) => (
                <li key={i} className="flex gap-2 text-sm text-[#5A5A5A]">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-amber" />
                  {text}
                </li>
              ))}
            </ul>
          </section>
        </ScrollReveal>

        <ScrollReveal delay={200}>
          <section className="glass-panel p-6">
            <h2 className="mb-3 font-heading text-lg font-semibold text-[#1A1A1A]">Work Not Started</h2>
            <ul className="space-y-2">
              {RF_INSTALLATION_NARRATIVE.notStarted.map((text, i) => (
                <li key={i} className="flex gap-2 text-sm text-[#5A5A5A]">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#8A8A8A]" />
                  {text}
                </li>
              ))}
            </ul>
          </section>
        </ScrollReveal>
      </div>
    </div>
  )
}
