'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState, type ReactNode } from 'react'

function cn(...parts: (string | false | undefined)[]) {
  return parts.filter(Boolean).join(' ')
}

function IconHome({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <path d="M3 10.5 12 3l9 7.5V21a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1v-10.5Z" strokeLinejoin="round" />
    </svg>
  )
}

function IconTunnel({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <path d="M12 3C7 3 3 7.5 3 12v9h18v-9c0-4.5-4-9-9-9Z" strokeLinejoin="round" />
      <path d="M9 21v-6a3 3 0 0 1 6 0v6" strokeLinejoin="round" />
    </svg>
  )
}

function IconTrain({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <rect x="4" y="3" width="16" height="16" rx="2" />
      <path d="M4 11h16M12 3v16M8 22l-2-3M16 22l2-3" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="8.5" cy="15.5" r="1" fill="currentColor" />
      <circle cx="15.5" cy="15.5" r="1" fill="currentColor" />
    </svg>
  )
}

function IconSettings({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <circle cx="12" cy="12" r="3" />
      <path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z" />
    </svg>
  )
}

type TabDef = { href: string; label: string; icon: ReactNode; match: (p: string) => boolean }

const MAIN_TABS: TabDef[] = [
  { href: '/dashboard', label: 'Overview', icon: <IconHome />, match: (p) => p === '/dashboard' },
  {
    href: '/dashboard/nrt',
    label: 'NRT',
    icon: <IconTunnel />,
    match: (p) => p.startsWith('/dashboard/nrt'),
  },
  {
    href: '/dashboard/ert',
    label: 'ERT',
    icon: <IconTrain />,
    match: (p) => p.startsWith('/dashboard/ert'),
  },
  {
    href: '/dashboard/admin/upload',
    label: 'Admin',
    icon: <IconSettings />,
    match: (p) => p.startsWith('/dashboard/admin'),
  },
]

export function MobileNav() {
  const pathname = usePathname() || '/dashboard'

  return (
    <nav
      className="fixed bottom-0 left-0 right-0 z-50 block border-t border-[#E8E5E0] bg-white/90 backdrop-blur-xl md:hidden"
      aria-label="Mobile navigation"
    >
      <div className="mx-auto flex max-w-lg items-stretch justify-around px-1 pb-[max(0.25rem,env(safe-area-inset-bottom))] pt-1 font-body">
        {MAIN_TABS.map((tab) => {
          const active = tab.match(pathname)
          return (
            <Link
              key={tab.href}
              href={tab.href}
              className={cn(
                'flex min-w-0 flex-1 flex-col items-center justify-center gap-0.5 py-2 text-[10px] transition-colors',
                active ? 'text-brand-red' : 'text-[#8A8A8A]',
              )}
            >
              <span className="flex h-5 w-5 items-center justify-center [&>svg]:h-5 [&>svg]:w-5">{tab.icon}</span>
              <span className="truncate">{tab.label}</span>
            </Link>
          )
        })}
      </div>
    </nav>
  )
}
