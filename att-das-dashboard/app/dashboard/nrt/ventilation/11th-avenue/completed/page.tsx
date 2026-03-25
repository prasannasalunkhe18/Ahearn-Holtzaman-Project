'use client'

import { ScrollReveal } from '@/components/ui/ScrollReveal'
import { InstallationItemsTable } from '@/components/tables/InstallationItemsTable'
import { ELEVENTH_AVE_ITEMS } from '@/lib/data/seed-data'

export default function EleventhAvenueCompletedPage() {
  return (
    <div className="mx-auto max-w-7xl space-y-8">
      <ScrollReveal>
        <div>
          <h1 className="font-heading text-3xl font-semibold tracking-tight text-[#1A1A1A] sm:text-4xl">
            11th Avenue — Completed Work
          </h1>
          <p className="mt-1 text-sm text-[#8A8A8A]">Ventilation facility installation status</p>
        </div>
      </ScrollReveal>

      <ScrollReveal delay={80}>
        <section className="glass-panel p-4">
          <InstallationItemsTable items={ELEVENTH_AVE_ITEMS} />
        </section>
      </ScrollReveal>
    </div>
  )
}
