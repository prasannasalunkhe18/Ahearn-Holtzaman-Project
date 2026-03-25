'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { KPICard } from '@/components/dashboard/KPICard'
import { ScrollReveal } from '@/components/ui/ScrollReveal'
import { Tilt3DCard } from '@/components/ui/Tilt3DCard'
import { SOUTH_TUBE_SUMMARY, NORTH_TUBE_SUMMARY } from '@/lib/data/seed-data'

function TubeCard({
  title,
  href,
  pct,
  color,
  productionHrs,
  scheduledHrs,
  lostTime,
  pages,
}: {
  title: string
  href: string
  pct: number
  color: string
  productionHrs: number
  scheduledHrs: number
  lostTime: number
  pages: { href: string; label: string }[]
}) {
  const radius = 40
  const circumference = 2 * Math.PI * radius
  const offset = circumference - (pct / 100) * circumference

  return (
    <Link href={href} className="block">
      <Tilt3DCard className="cursor-pointer" glowColor={`${color}1A`} intensity={6}>
        <div className="depth-card p-6">
          <div className="flex items-center gap-4">
            <div className="relative h-24 w-24 shrink-0">
              <svg width="96" height="96" className="-rotate-90">
                <circle cx="48" cy="48" r={radius} fill="none" stroke="rgba(232,229,224,0.5)" strokeWidth="5" />
                <circle
                  cx="48" cy="48" r={radius} fill="none"
                  stroke={color} strokeWidth="5" strokeLinecap="round"
                  strokeDasharray={circumference} strokeDashoffset={offset}
                  style={{ filter: `drop-shadow(0 0 4px ${color}40)` }}
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="font-heading text-2xl font-bold text-[#1A1A1A]">{pct}%</span>
              </div>
            </div>
            <div className="min-w-0 flex-1">
              <h3 className="font-heading text-xl font-bold text-[#1A1A1A]">{title}</h3>
              <div className="mt-2 grid grid-cols-3 gap-2">
                <div>
                  <p className="text-[10px] uppercase tracking-wider text-[#8A8A8A]">Production</p>
                  <p className="font-heading text-sm text-[#1A1A1A]">{productionHrs.toLocaleString()} hrs</p>
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-wider text-[#8A8A8A]">Scheduled</p>
                  <p className="font-heading text-sm text-[#1A1A1A]">{scheduledHrs.toLocaleString()} hrs</p>
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-wider text-[#8A8A8A]">Lost Time</p>
                  <p className="font-heading text-sm text-red-600">{lostTime.toLocaleString()} hrs</p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap gap-1.5">
            {pages.map((page) => (
              <span
                key={page.href}
                className="rounded-full border border-[#E8E5E0] bg-[#F8F7F5] px-2.5 py-1 text-[11px] font-medium text-[#5A5A5A] transition-colors hover:border-brand-red/20 hover:text-brand-red"
              >
                {page.label}
              </span>
            ))}
          </div>
        </div>
      </Tilt3DCard>
    </Link>
  )
}

const SOUTH_PAGES = [
  { href: '/dashboard/nrt/south-tube/productivity', label: 'Productivity' },
  { href: '/dashboard/nrt/south-tube/balance', label: 'Balance' },
  { href: '/dashboard/nrt/south-tube/installation', label: 'Installation' },
  { href: '/dashboard/nrt/south-tube/fiber', label: 'Fiber' },
  { href: '/dashboard/nrt/south-tube/rf-jumper', label: 'RF Jumper' },
  { href: '/dashboard/nrt/south-tube/rf-installation', label: 'RF Install' },
  { href: '/dashboard/nrt/south-tube/remote-power', label: 'Remote Power' },
  { href: '/dashboard/nrt/south-tube/photos', label: 'Photos' },
]

const NORTH_PAGES = [
  { href: '/dashboard/nrt/north-tube/balance', label: 'Balance' },
  { href: '/dashboard/nrt/north-tube/installation', label: 'Installation' },
  { href: '/dashboard/nrt/north-tube/photos', label: 'Photos' },
]

const VENT_LINKS = [
  { href: '/dashboard/nrt/ventilation', label: 'Progress & Hours Required' },
  { href: '/dashboard/nrt/ventilation/weehawken/completed', label: 'Weehawken — Completed' },
  { href: '/dashboard/nrt/ventilation/weehawken/balance', label: 'Weehawken — Balance' },
  { href: '/dashboard/nrt/ventilation/11th-avenue/completed', label: '11th Ave — Completed' },
  { href: '/dashboard/nrt/ventilation/11th-avenue/balance', label: '11th Ave — Balance' },
]

export default function NRTOverviewPage() {
  const router = useRouter()

  return (
    <div className="mx-auto max-w-7xl space-y-8">
      <ScrollReveal>
        <div>
          <p className="mb-1 text-xs font-semibold uppercase tracking-[0.2em] text-brand-red">North River Tunnel</p>
          <h1 className="font-heading text-3xl font-bold tracking-tight text-[#1A1A1A] sm:text-4xl">
            NRT Project Overview
          </h1>
          <p className="mt-1 text-sm text-[#8A8A8A]">AT&amp;T DAS Installation — all locations</p>
        </div>
      </ScrollReveal>

      <ScrollReveal delay={80}>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <KPICard title="South Tube" value={SOUTH_TUBE_SUMMARY.pctComplete} suffix="%" subtitle={`${SOUTH_TUBE_SUMMARY.productionHours} production hrs`} accentColor="#2D6A2D" />
          <KPICard title="North Tube" value={NORTH_TUBE_SUMMARY.pctComplete} suffix="%" subtitle={`${NORTH_TUBE_SUMMARY.productionHours} production hrs`} accentColor="#D48B30" />
          <KPICard title="Total Scheduled" value={SOUTH_TUBE_SUMMARY.scheduledOutageHours + NORTH_TUBE_SUMMARY.scheduledOutageHours} suffix=" hrs" subtitle="Both tubes combined" />
          <KPICard title="Total Lost Time" value={SOUTH_TUBE_SUMMARY.lostTime + NORTH_TUBE_SUMMARY.lostTime} suffix=" hrs" subtitle="Amtrak delays + non-working" accentColor="#8B1A1A" />
        </div>
      </ScrollReveal>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <ScrollReveal delay={160}>
          <TubeCard
            title="South Tube"
            href="/dashboard/nrt/south-tube"
            pct={SOUTH_TUBE_SUMMARY.pctComplete}
            color="#2D6A2D"
            productionHrs={SOUTH_TUBE_SUMMARY.productionHours}
            scheduledHrs={SOUTH_TUBE_SUMMARY.scheduledOutageHours}
            lostTime={SOUTH_TUBE_SUMMARY.lostTime}
            pages={SOUTH_PAGES}
          />
        </ScrollReveal>

        <ScrollReveal delay={240}>
          <TubeCard
            title="North Tube"
            href="/dashboard/nrt/north-tube"
            pct={NORTH_TUBE_SUMMARY.pctComplete}
            color="#D48B30"
            productionHrs={NORTH_TUBE_SUMMARY.productionHours}
            scheduledHrs={NORTH_TUBE_SUMMARY.scheduledOutageHours}
            lostTime={NORTH_TUBE_SUMMARY.lostTime}
            pages={NORTH_PAGES}
          />
        </ScrollReveal>
      </div>

      <ScrollReveal delay={320}>
        <Tilt3DCard className="cursor-pointer" glowColor="rgba(139,26,26,0.10)" intensity={5}>
          <section
            className="depth-card p-6"
            role="link"
            tabIndex={0}
            onClick={(e) => {
              const target = e.target as HTMLElement | null
              if (target?.closest('a')) return
              router.push('/dashboard/nrt/ventilation')
            }}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') router.push('/dashboard/nrt/ventilation')
            }}
          >
            <div className="mb-4 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-red/5">
                <svg className="h-5 w-5 text-brand-red" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M12 3v18M3 12h18M7.5 7.5l9 9M16.5 7.5l-9 9" strokeLinecap="round" />
                </svg>
              </div>
              <div className="min-w-0 flex-1">
                <h2 className="font-heading text-xl font-bold text-[#1A1A1A]">Ventilation &amp; Portals</h2>
                <p className="text-xs text-[#8A8A8A]">6 facilities across the tunnel system</p>
              </div>
              <div className="hidden items-center gap-2 text-sm font-semibold text-brand-red sm:flex">
                Open
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              {VENT_LINKS.map((page) => (
                <Link
                  key={page.href}
                  href={page.href}
                  className="rounded-lg border border-[#E8E5E0] bg-gradient-to-b from-white to-[#F8F7F5] px-3 py-2 text-xs font-medium text-[#5A5A5A] shadow-sm transition-all hover:border-brand-red/20 hover:text-brand-red hover:shadow-md active:scale-[0.98]"
                >
                  {page.label}
                </Link>
              ))}
            </div>
          </section>
        </Tilt3DCard>
      </ScrollReveal>
    </div>
  )
}
