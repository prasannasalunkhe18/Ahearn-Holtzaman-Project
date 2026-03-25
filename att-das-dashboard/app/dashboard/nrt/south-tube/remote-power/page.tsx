'use client'

import { ScrollReveal } from '@/components/ui/ScrollReveal'

export default function SouthTubeRemotePowerPage() {
  return (
    <div className="mx-auto max-w-7xl space-y-8">
      <ScrollReveal>
        <div>
          <h1 className="font-heading text-3xl font-semibold tracking-tight text-[#1A1A1A] sm:text-4xl">
            Remote Power &amp; Serial Numbers Summary
          </h1>
          <p className="mt-1 text-sm text-[#8A8A8A]">NRT South Tube — remote power status and serial number tracking</p>
        </div>
      </ScrollReveal>

      <ScrollReveal delay={80}>
        <div className="glass-panel flex flex-col items-center justify-center p-12 text-center">
          <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[#F8F7F5]">
            <svg className="h-8 w-8 text-[#8A8A8A]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          <h2 className="font-heading text-xl font-semibold text-[#1A1A1A]">Data Pending</h2>
          <p className="mt-2 max-w-md text-sm text-[#8A8A8A]">
            Remote power configuration and serial number data will be populated once the detailed asset inventory is uploaded.
            Check the Admin &gt; Upload Data section to import the latest report.
          </p>
        </div>
      </ScrollReveal>
    </div>
  )
}
