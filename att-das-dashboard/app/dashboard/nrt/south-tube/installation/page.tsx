'use client'

import { ScrollReveal } from '@/components/ui/ScrollReveal'
import { InstallationItemsTable } from '@/components/tables/InstallationItemsTable'
import { SOUTH_TUBE_ITEMS } from '@/lib/data/seed-data'

export default function SouthTubeInstallationPage() {
  return (
    <div className="mx-auto max-w-7xl space-y-8">
      <ScrollReveal>
        <div>
          <h1 className="font-heading text-3xl font-semibold tracking-tight text-[#1A1A1A] sm:text-4xl">
            Installation
          </h1>
          <p className="mt-1 text-sm text-[#8A8A8A]">NRT South Tube — all installation items and status</p>
        </div>
      </ScrollReveal>

      <ScrollReveal delay={80}>
        <div className="glass-panel p-4">
          <InstallationItemsTable items={SOUTH_TUBE_ITEMS} />
        </div>
      </ScrollReveal>
    </div>
  )
}
