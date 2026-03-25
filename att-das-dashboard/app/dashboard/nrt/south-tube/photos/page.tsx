'use client'

import { ScrollReveal } from '@/components/ui/ScrollReveal'

export default function SouthTubePhotosPage() {
  return (
    <div className="mx-auto max-w-7xl space-y-8">
      <ScrollReveal>
        <div>
          <h1 className="font-heading text-3xl font-semibold tracking-tight text-[#1A1A1A] sm:text-4xl">
            Progress Pictures
          </h1>
          <p className="mt-1 text-sm text-[#8A8A8A]">NRT South Tube — visual documentation of installation progress</p>
        </div>
      </ScrollReveal>

      <ScrollReveal delay={80}>
        <div className="glass-panel flex flex-col items-center justify-center p-12 text-center">
          <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[#F8F7F5]">
            <svg className="h-8 w-8 text-[#8A8A8A]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="3" y="5" width="18" height="14" rx="2" />
              <circle cx="8.5" cy="10" r="1.5" />
              <path d="m21 15-5-5L5 21" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          <h2 className="font-heading text-xl font-semibold text-[#1A1A1A]">Photos Pending Upload</h2>
          <p className="mt-2 max-w-md text-sm text-[#8A8A8A]">
            Progress pictures will appear here once uploaded through the Admin panel.
            Photos are organized by date and installation milestone.
          </p>
        </div>
      </ScrollReveal>
    </div>
  )
}
