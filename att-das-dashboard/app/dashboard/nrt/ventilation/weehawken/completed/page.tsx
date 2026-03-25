'use client'

import { ScrollReveal } from '@/components/ui/ScrollReveal'
import { InstallationItemsTable } from '@/components/tables/InstallationItemsTable'
import { WEEHAWKEN_CABLE_ROOM_ITEMS, WEEHAWKEN_VENT_ITEMS } from '@/lib/data/seed-data'

export default function WeehawkenCompletedPage() {
  return (
    <div className="mx-auto max-w-7xl space-y-8">
      <ScrollReveal>
        <div>
          <h1 className="font-heading text-3xl font-semibold tracking-tight text-[#1A1A1A] sm:text-4xl">
            Weehawken — Completed Work
          </h1>
          <p className="mt-1 text-sm text-[#8A8A8A]">Cable space room build-out and ventilation facility tasks</p>
        </div>
      </ScrollReveal>

      <ScrollReveal delay={80}>
        <section className="glass-panel p-4">
          <h2 className="mb-4 font-heading text-lg font-semibold text-[#1A1A1A]">Build-Out — Weehawken Cable Space Room</h2>
          <InstallationItemsTable items={WEEHAWKEN_CABLE_ROOM_ITEMS} />
        </section>
      </ScrollReveal>

      <ScrollReveal delay={120}>
        <section className="glass-panel p-4">
          <h2 className="mb-4 font-heading text-lg font-semibold text-[#1A1A1A]">Weehawken Vent</h2>
          <InstallationItemsTable items={WEEHAWKEN_VENT_ITEMS} />
        </section>
      </ScrollReveal>
    </div>
  )
}
