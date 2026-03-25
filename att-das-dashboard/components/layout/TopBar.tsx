'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { DataStalenessWarning } from '@/components/ui/DataStalenessWarning'

const SEGMENT_LABELS: Record<string, string> = {
  dashboard: 'Dashboard',
  nrt: 'NRT Project',
  ert: 'ERT Project',
  'south-tube': 'South Tube',
  'north-tube': 'North Tube',
  ventilation: 'Ventilation & Portals',
  weehawken: 'Weehawken',
  '11th-avenue': '11th Avenue',
  'line-2': 'Line 2',
  productivity: 'Productivity Insights',
  balance: 'Balance to Complete',
  installation: 'Installation',
  fiber: 'Fiber Install & Testing',
  'rf-jumper': 'RF Jumper & PIM/Sweep',
  'rf-installation': 'RF Install & PIM/Sweep',
  'remote-power': 'Remote Power & Serial Nos.',
  photos: 'Progress Pictures',
  completed: 'Completed Work',
  admin: 'Admin',
  upload: 'Upload Data',
  users: 'Users',
}

function buildBreadcrumbs(pathname: string): { href: string; label: string }[] {
  if (!pathname || pathname === '/dashboard') {
    return [{ href: '/dashboard', label: 'Overview' }]
  }

  const parts = pathname.replace(/^\//, '').split('/')
  const crumbs: { href: string; label: string }[] = []

  let accum = ''
  for (const part of parts) {
    accum += `/${part}`
    const label = SEGMENT_LABELS[part] || part.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase())
    crumbs.push({ href: accum, label })
  }

  return crumbs
}

export function TopBar() {
  const pathname = usePathname() || '/dashboard'
  const crumbs = buildBreadcrumbs(pathname)

  return (
    <header className="sticky top-0 z-30 flex h-16 shrink-0 items-center justify-between border-b border-[#E8E5E0] bg-white/70 px-6 backdrop-blur-xl">
      <nav className="min-w-0 text-sm text-[#5A5A5A]" aria-label="Breadcrumb">
        <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
          {crumbs.map((crumb, i) => (
            <li key={crumb.href} className="flex items-center gap-2">
              {i > 0 && <span className="text-[#8A8A8A]" aria-hidden>/</span>}
              {i < crumbs.length - 1 ? (
                <Link href={crumb.href} className="truncate text-[#8A8A8A] transition-colors hover:text-brand-red">
                  {crumb.label}
                </Link>
              ) : (
                <span className="truncate font-heading text-base font-semibold tracking-wide text-[#1A1A1A]">
                  {crumb.label}
                </span>
              )}
            </li>
          ))}
        </ol>
      </nav>
      <div className="flex shrink-0 items-center gap-3 pl-4 text-xs text-[#8A8A8A] font-body">
        <span className="hidden sm:inline">Last updated: Mar 02, 2026</span>
        <span className="sm:hidden">Mar 02, 2026</span>
        <DataStalenessWarning />
      </div>
    </header>
  )
}
