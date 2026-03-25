'use client'

import Link from 'next/link'
import { ScrollReveal } from '@/components/ui/ScrollReveal'
import { VENTILATION_FACILITIES, VENTILATION_HOURS_SUMMARY } from '@/lib/data/seed-data'

export default function VentilationOverviewPage() {
  return (
    <div className="mx-auto max-w-7xl space-y-8">
      <ScrollReveal>
        <div>
          <h1 className="font-heading text-3xl font-semibold tracking-tight text-[#1A1A1A] sm:text-4xl">
            Ventilation Facilities &amp; Portals
          </h1>
          <p className="mt-1 text-sm text-[#8A8A8A]">Progress and hours required — all 6 facilities</p>
        </div>
      </ScrollReveal>

      <ScrollReveal delay={80}>
        <div className="glass-panel-strong p-5">
          <h2 className="mb-3 text-xs font-semibold uppercase tracking-widest text-[#8A8A8A]">Required Hours Summary</h2>
          <div className="grid grid-cols-3 gap-4">
            <div>
              <p className="text-[11px] uppercase tracking-wider text-[#8A8A8A]">Daytime</p>
              <p className="font-heading text-2xl text-[#1A1A1A]">{VENTILATION_HOURS_SUMMARY.daytimeHours} hrs</p>
            </div>
            <div>
              <p className="text-[11px] uppercase tracking-wider text-[#8A8A8A]">Nighttime</p>
              <p className="font-heading text-2xl text-[#1A1A1A]">{VENTILATION_HOURS_SUMMARY.nighttimeHours} hrs</p>
            </div>
            <div>
              <p className="text-[11px] uppercase tracking-wider text-[#8A8A8A]">Daytime (Portal)</p>
              <p className="font-heading text-2xl text-[#1A1A1A]">{VENTILATION_HOURS_SUMMARY.daytimeHours2} hrs</p>
            </div>
          </div>
        </div>
      </ScrollReveal>

      <ScrollReveal delay={120}>
        <div className="glass-panel overflow-hidden p-4">
          <div className="overflow-x-auto rounded-lg border border-[#E8E5E0]">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="bg-[#F8F7F5]">
                  <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wider text-[#8A8A8A]">Facility</th>
                  <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wider text-[#8A8A8A]">Nature</th>
                  <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wider text-[#8A8A8A]">Vent Track Level</th>
                  <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wider text-[#8A8A8A]">Cable Space Room</th>
                  <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wider text-[#8A8A8A]">Rework in Shaft</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E8E5E0]">
                {VENTILATION_FACILITIES.map((f, i) => (
                  <tr key={i} className="transition-colors hover:bg-[#F8F7F5]">
                    <td className="px-4 py-2.5 font-medium text-[#1A1A1A]">{f.facility}</td>
                    <td className="px-4 py-2.5 text-[#8A8A8A] capitalize">{f.nature}</td>
                    <td className="px-4 py-2.5">
                      {f.ventTrackLevel ? (
                        <div className="flex items-center gap-2">
                          <div className="h-1.5 w-14 rounded-full bg-[#E8E5E0]">
                            <div className="h-1.5 rounded-full bg-brand-green" style={{ width: `${f.ventTrackLevel.pctComplete}%` }} />
                          </div>
                          <span className="text-xs tabular-nums text-[#5A5A5A]">{f.ventTrackLevel.pctComplete}%</span>
                          <span className="text-xs text-[#8A8A8A]">({f.ventTrackLevel.hoursRequired} hrs)</span>
                        </div>
                      ) : (
                        <span className="text-[#8A8A8A]">N/A</span>
                      )}
                    </td>
                    <td className="px-4 py-2.5">
                      {f.cableSpaceRoom ? (
                        <div className="flex items-center gap-2">
                          <div className="h-1.5 w-14 rounded-full bg-[#E8E5E0]">
                            <div
                              className="h-1.5 rounded-full"
                              style={{
                                width: `${f.cableSpaceRoom.pctComplete}%`,
                                backgroundColor: f.cableSpaceRoom.pctComplete > 0 ? '#D48B30' : '#E8E5E0',
                              }}
                            />
                          </div>
                          <span className="text-xs tabular-nums text-[#5A5A5A]">{f.cableSpaceRoom.pctComplete}%</span>
                          <span className="text-xs text-[#8A8A8A]">({f.cableSpaceRoom.hoursRequired} hrs)</span>
                        </div>
                      ) : (
                        <span className="text-[#8A8A8A]">N/A</span>
                      )}
                    </td>
                    <td className="px-4 py-2.5 tabular-nums text-[#5A5A5A]">
                      {f.reworkInShaft ? `${f.reworkInShaft.hoursRequired} hrs` : 'N/A'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </ScrollReveal>

      <ScrollReveal delay={160}>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Link href="/dashboard/nrt/ventilation/weehawken/completed" className="group glass-panel p-5 transition-all hover:border-brand-red/20 hover:shadow-md">
            <h3 className="font-heading text-base font-semibold text-[#1A1A1A] group-hover:text-brand-red transition-colors">Weehawken — Completed Work</h3>
            <p className="mt-1 text-xs text-[#8A8A8A]">Cable space room build-out and vent facility tasks</p>
          </Link>
          <Link href="/dashboard/nrt/ventilation/weehawken/balance" className="group glass-panel p-5 transition-all hover:border-brand-red/20 hover:shadow-md">
            <h3 className="font-heading text-base font-semibold text-[#1A1A1A] group-hover:text-brand-red transition-colors">Weehawken — Balance of Work</h3>
            <p className="mt-1 text-xs text-[#8A8A8A]">304 total production hours required</p>
          </Link>
          <Link href="/dashboard/nrt/ventilation/11th-avenue/completed" className="group glass-panel p-5 transition-all hover:border-brand-red/20 hover:shadow-md">
            <h3 className="font-heading text-base font-semibold text-[#1A1A1A] group-hover:text-brand-red transition-colors">11th Avenue — Completed Work</h3>
            <p className="mt-1 text-xs text-[#8A8A8A]">Ventilation facility installation status</p>
          </Link>
          <Link href="/dashboard/nrt/ventilation/11th-avenue/balance" className="group glass-panel p-5 transition-all hover:border-brand-red/20 hover:shadow-md">
            <h3 className="font-heading text-base font-semibold text-[#1A1A1A] group-hover:text-brand-red transition-colors">11th Avenue — Balance of Work</h3>
            <p className="mt-1 text-xs text-[#8A8A8A]">10 total production hours required</p>
          </Link>
        </div>
      </ScrollReveal>
    </div>
  )
}
