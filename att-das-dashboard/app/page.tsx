'use client'

import Link from 'next/link'
import { useEffect, useState, type ReactNode } from 'react'
import { ScrollReveal } from '@/components/ui/ScrollReveal'
import { GlowCard } from '@/components/ui/GlowCard'
import { SmokeBackground } from '@/components/ui/SmokeBackground'
import { ParticleField } from '@/components/ui/ParticleField'
import { BrandLogo } from '@/components/ui/BrandLogo'

function HeroReveal({ children, delay = 0 }: { children: ReactNode; delay?: number }) {
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const id = setTimeout(() => setVisible(true), delay + 100)
    return () => clearTimeout(id)
  }, [delay])

  return (
    <div
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(30px)',
        transition: `opacity 0.9s cubic-bezier(0.16,1,0.3,1) ${delay}ms, transform 0.9s cubic-bezier(0.16,1,0.3,1) ${delay}ms`,
      }}
    >
      {children}
    </div>
  )
}

function AnimatedCounter({ target, suffix = '' }: { target: string; suffix?: string }) {
  const [display, setDisplay] = useState('0')
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    if (!visible) return
    const numericStr = target.replace(/[^0-9.]/g, '')
    const num = parseFloat(numericStr)
    if (isNaN(num)) { setDisplay(target); return }

    let start = 0
    const duration = 1500
    const startTime = performance.now()

    function tick(now: number) {
      const elapsed = now - startTime
      const progress = Math.min(elapsed / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      start = num * eased

      if (num >= 100) setDisplay(Math.round(start).toLocaleString())
      else setDisplay(start.toFixed(1))

      if (progress < 1) requestAnimationFrame(tick)
    }
    requestAnimationFrame(tick)
  }, [visible, target])

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 800)
    return () => clearTimeout(timer)
  }, [])

  return <span>{display}{suffix}</span>
}

const features = [
  {
    title: 'Real-Time KPIs',
    description: 'Track production hours, lost time, and efficiency metrics across all tunnel locations.',
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none" stroke="#8B1A1A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="3" width="22" height="22" rx="4" />
        <polyline points="7,20 11,14 15,16 19,9 21,12" />
      </svg>
    ),
  },
  {
    title: 'Weekly Production',
    description: '48 weeks of granular data with blackout tracking, shift utilization, and trend analysis.',
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none" stroke="#8B1A1A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="5" width="22" height="20" rx="3" />
        <line x1="3" y1="11" x2="25" y2="11" />
        <line x1="10" y1="5" x2="10" y2="2" />
        <line x1="18" y1="5" x2="18" y2="2" />
      </svg>
    ),
  },
  {
    title: 'Installation Tracking',
    description: 'Monitor 27+ installation categories from overhead racks to fiber splicing per tube.',
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none" stroke="#8B1A1A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17 3L11 13h6l-3 12" />
        <circle cx="14" cy="14" r="11" strokeDasharray="3 3" />
      </svg>
    ),
  },
  {
    title: 'Photo Documentation',
    description: 'Visual progress records with location tags, dates, and professional gallery views.',
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none" stroke="#8B1A1A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="6" width="24" height="16" rx="3" />
        <circle cx="14" cy="14" r="5" />
        <circle cx="14" cy="14" r="2.5" />
        <path d="M9 6l1.5-3h7L19 6" />
      </svg>
    ),
  },
]

const footerLinks = [
  { label: 'Dashboard', href: '/dashboard' },
  { label: 'NRT Project', href: '/dashboard/nrt' },
  { label: 'ERT Project', href: '/dashboard/ert' },
]

export default function LandingPage() {
  return (
    <main className="relative overflow-hidden bg-white">
      <SmokeBackground intensity="strong" />

      <div
        className="pointer-events-none fixed inset-0 z-[1]"
        style={{
          background: [
            'radial-gradient(ellipse 90% 50% at 50% 20%, rgba(139,26,26,0.14) 0%, rgba(139,26,26,0.03) 50%, transparent 75%)',
            'radial-gradient(ellipse 70% 60% at 20% 60%, rgba(107,0,0,0.08) 0%, transparent 60%)',
            'radial-gradient(ellipse 60% 50% at 80% 40%, rgba(139,26,26,0.06) 0%, transparent 55%)',
            'radial-gradient(ellipse 80% 40% at 50% 85%, rgba(107,0,0,0.05) 0%, transparent 50%)',
          ].join(', '),
        }}
      />

      <div className="pointer-events-none fixed inset-0 z-[2]">
        <ParticleField count={70} />
      </div>

      {/* HERO */}
      <section className="relative z-[3] flex min-h-screen flex-col items-center justify-center px-6 text-center">
        <div className="relative z-10 flex flex-col items-center">
          <HeroReveal>
            <div className="relative">
              <div
                className="absolute inset-0 blur-3xl"
                style={{ background: 'radial-gradient(circle, rgba(139,26,26,0.12) 0%, transparent 70%)' }}
              />
              <BrandLogo width={320} height={120} className="relative" priority variant="light" />
            </div>
          </HeroReveal>

          <HeroReveal delay={200}>
            <h1 className="mt-8 max-w-4xl font-heading text-5xl font-bold leading-tight text-[#1A1A1A] md:text-7xl">
              Partnerships Built on&nbsp;
              <span className="gradient-text-red">Trust</span>
            </h1>
          </HeroReveal>

          <HeroReveal delay={400}>
            <p className="mx-auto mt-6 max-w-2xl font-body text-lg text-[#5A5A5A] md:text-xl">
              Four generations of construction excellence. From weatherproofing
              in 1944 to today&rsquo;s complex telecom infrastructure, Ahearn Holtzman
              has spent 80+ years delivering quality outcomes for Fortune&nbsp;500
              clients across the Northeast.
            </p>
          </HeroReveal>

          <HeroReveal delay={600}>
            <Link
              href="/dashboard"
              className="group mt-10 relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-brand-red px-10 py-4 font-heading text-sm font-semibold uppercase tracking-wider text-white transition-all duration-300 hover:bg-brand-dark-red hover:shadow-[0_8px_30px_rgba(139,26,26,0.4)]"
            >
              <span className="relative z-10">View Dashboard</span>
              <svg className="relative z-10 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent translate-x-[-200%] group-hover:translate-x-[200%] transition-transform duration-700" />
            </Link>
          </HeroReveal>
        </div>

        <div className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 animate-bounce">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="rgba(139,26,26,0.4)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="6,9 12,15 18,9" />
          </svg>
        </div>
      </section>

      {/* STATS BAR */}
      <section className="relative z-[3] border-y border-[#E8E5E0]/50 bg-white/50 backdrop-blur-md">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-center divide-x divide-[#E8E5E0]/60 px-6 py-8">
          {[
            { value: '80+', label: 'Years Experience' },
            { value: '14,280', suffix: '', label: 'Production Hours' },
            { value: '27+', label: 'Install Categories' },
            { value: '2', label: 'Active Tunnels' },
          ].map((stat) => (
            <div key={stat.label} className="flex flex-1 flex-col items-center px-6 py-2">
              <p className="font-heading text-3xl font-bold text-brand-red md:text-4xl">
                <AnimatedCounter target={stat.value} suffix={stat.suffix} />
              </p>
              <p className="mt-1 text-[11px] font-semibold uppercase tracking-wider text-[#8A8A8A]">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FEATURES */}
      <section className="relative z-[3] mx-auto max-w-7xl px-6 py-24 lg:py-32">
        <ScrollReveal>
          <div className="text-center">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-brand-red">Platform Capabilities</p>
            <h2 className="font-heading text-4xl font-bold text-[#1A1A1A] md:text-5xl">
              Engineered for Infrastructure
            </h2>
          </div>
        </ScrollReveal>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((f, i) => (
            <ScrollReveal key={f.title} delay={i * 100}>
              <GlowCard className="h-full" padding="p-6">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-red/5">
                  {f.icon}
                </div>
                <h3 className="mt-4 font-heading text-lg font-bold text-[#1A1A1A]">
                  {f.title}
                </h3>
                <p className="mt-2 font-body text-sm leading-relaxed text-[#5A5A5A]">
                  {f.description}
                </p>
              </GlowCard>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* ANALYTICS PREVIEW */}
      <section className="relative z-[3] mx-auto max-w-7xl px-6 py-24 lg:py-32">
        <ScrollReveal>
          <div className="text-center">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-brand-red">Live Dashboard</p>
            <h2 className="font-heading text-4xl font-bold text-[#1A1A1A] md:text-5xl">
              Your Data. Elevated.
            </h2>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={200}>
          <div
            className="relative mx-auto mt-16 max-w-5xl overflow-hidden rounded-2xl border border-[#1A1A1A]/10 shadow-2xl"
            style={{
              background: 'linear-gradient(135deg, rgba(255,255,255,0.9), rgba(248,247,245,0.8))',
              backdropFilter: 'blur(16px)',
            }}
          >
            <div className="relative p-6 md:p-10" style={{ filter: 'blur(3px)' }}>
              <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
                {[
                  { label: 'Total Hours', value: '14,280' },
                  { label: 'Lost Time', value: '1,042' },
                  { label: 'Efficiency', value: '92.7%' },
                  { label: 'Weeks Active', value: '48' },
                ].map((kpi) => (
                  <div
                    key={kpi.label}
                    className="rounded-xl border border-[#E8E5E0] bg-white p-4"
                  >
                    <p className="font-body text-xs uppercase tracking-wider text-[#8A8A8A]">{kpi.label}</p>
                    <p className="mt-1 font-heading text-2xl font-bold text-[#1A1A1A]">{kpi.value}</p>
                  </div>
                ))}
              </div>

              <div className="mt-8 flex items-end gap-2">
                {[65, 80, 45, 90, 72, 55, 85, 60, 95, 78, 50, 88].map((h, i) => (
                  <div key={i} className="flex flex-1 flex-col gap-1">
                    <div
                      className="w-full rounded-t"
                      style={{
                        height: `${h * 1.5}px`,
                        background: i % 2 === 0 ? 'rgba(139,26,26,0.7)' : 'rgba(139,26,26,0.4)',
                      }}
                    />
                    <div
                      className="w-full rounded-b"
                      style={{ height: `${(100 - h) * 0.8}px`, background: 'rgba(0,0,0,0.04)' }}
                    />
                  </div>
                ))}
              </div>
            </div>

            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <p className="font-heading text-lg font-semibold uppercase tracking-widest text-[#1A1A1A]/70 md:text-2xl">
                Production vs Lost Time — Live View
              </p>
            </div>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={350}>
          <div className="mt-10 text-center">
            <Link
              href="/dashboard"
              className="group inline-flex items-center gap-2 rounded-full bg-brand-red px-8 py-3.5 font-heading text-sm font-semibold uppercase tracking-wider text-white transition-all duration-300 hover:bg-brand-dark-red hover:shadow-[0_8px_30px_rgba(139,26,26,0.3)]"
            >
              Explore Dashboard
              <svg className="h-4 w-4 transition-transform group-hover:translate-x-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Link>
          </div>
        </ScrollReveal>
      </section>

      {/* FOOTER */}
      <footer
        className="relative z-[3] mt-12 border-t px-6 py-16"
        style={{ borderColor: 'rgba(139,26,26,0.08)' }}
      >
        <div className="mx-auto max-w-7xl">
          <ScrollReveal>
            <div className="flex flex-col items-center">
              <BrandLogo width={200} height={75} variant="light" />

              <nav className="mt-8 flex flex-wrap justify-center gap-x-8 gap-y-3">
                {footerLinks.map((link) => (
                  <Link
                    key={link.label}
                    href={link.href}
                    className="font-body text-sm text-[#8A8A8A] transition-colors duration-200 hover:text-brand-red"
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>

              <p className="mt-8 text-center font-body text-xs text-[#8A8A8A]">
                Ahearn Holtzman Inc. &middot; 530 Willett Avenue, Port Chester, NY 10573 &middot; (914) 937-5995
              </p>

              <p className="mt-4 font-heading text-sm tracking-widest text-[#8A8A8A]">
                Partnerships Built on Trust
              </p>
            </div>
          </ScrollReveal>
        </div>
      </footer>
    </main>
  )
}
