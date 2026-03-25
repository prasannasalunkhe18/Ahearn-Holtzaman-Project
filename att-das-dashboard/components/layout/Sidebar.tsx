'use client'

import Link from 'next/link'
import { BrandLogo } from '@/components/ui/BrandLogo'
import { usePathname } from 'next/navigation'
import { useState, type ReactNode } from 'react'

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

function IconChevron({ className, open }: { className?: string; open: boolean }) {
  return (
    <svg
      className={cn(className, 'transition-transform duration-200', open && 'rotate-90')}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      aria-hidden
    >
      <path d="M9 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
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

function IconUpload({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <path d="M12 16V4m0 0 4 4m-4-4L8 8M4 20h16" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function IconUsers({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <path d="M17 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M13 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0ZM21 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function IconSettings({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  )
}

function IconSignOut({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

type NavLeaf = { href: string; label: string }

type NavGroup = {
  label: string
  icon?: ReactNode
  href?: string
  children: (NavLeaf | NavGroup)[]
}

function isGroup(item: NavLeaf | NavGroup): item is NavGroup {
  return 'children' in item
}

function isActive(pathname: string, href: string) {
  if (href === '/dashboard') return pathname === '/dashboard'
  return pathname === href || pathname.startsWith(`${href}/`)
}

function isGroupActive(pathname: string, group: NavGroup): boolean {
  if (group.href && isActive(pathname, group.href)) return true
  return group.children.some((child) =>
    isGroup(child) ? isGroupActive(pathname, child) : isActive(pathname, child.href),
  )
}

function CollapsibleSection({
  group,
  pathname,
  depth = 0,
  expanded,
}: {
  group: NavGroup
  pathname: string
  depth?: number
  expanded: boolean
}) {
  const active = isGroupActive(pathname, group)
  const [open, setOpen] = useState(active)

  const paddingLeft = expanded ? 12 + depth * 12 : 8

  return (
    <div>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className={cn(
          'flex w-full items-center gap-2 rounded-md py-2 text-sm transition-colors',
          'hover:bg-[#1A1A1A]/5',
          active ? 'text-brand-red font-medium' : 'text-[#5A5A5A]',
          !expanded && 'justify-center px-2',
        )}
        style={{ paddingLeft: expanded ? paddingLeft : undefined, paddingRight: expanded ? 8 : undefined }}
      >
        {group.icon && (
          <span className="flex h-5 w-5 shrink-0 items-center justify-center [&>svg]:h-4 [&>svg]:w-4">
            {group.icon}
          </span>
        )}
        {expanded && (
          <>
            <span className="flex-1 truncate text-left">{group.label}</span>
            <IconChevron className="h-3.5 w-3.5 shrink-0 text-[#8A8A8A]" open={open} />
          </>
        )}
      </button>
      {open && expanded && (
        <div className="flex flex-col gap-0.5">
          {group.children.map((child) =>
            isGroup(child) ? (
              <CollapsibleSection
                key={child.label}
                group={child}
                pathname={pathname}
                depth={depth + 1}
                expanded={expanded}
              />
            ) : (
              <NavLeafLink
                key={child.href}
                href={child.href}
                label={child.label}
                pathname={pathname}
                depth={depth + 1}
                expanded={expanded}
              />
            ),
          )}
        </div>
      )}
    </div>
  )
}

function NavLeafLink({
  href,
  label,
  pathname,
  depth = 0,
  expanded,
}: NavLeaf & { pathname: string; depth?: number; expanded: boolean }) {
  const active = isActive(pathname, href)
  const paddingLeft = expanded ? 12 + depth * 12 : 8

  return (
    <Link
      href={href}
      className={cn(
        'flex items-center gap-2 rounded-md py-1.5 text-[13px] transition-colors',
        'hover:bg-[#1A1A1A]/5',
        active ? 'bg-brand-red/5 text-brand-red font-medium' : 'text-[#5A5A5A]',
        !expanded && 'justify-center px-2',
      )}
      style={{ paddingLeft: expanded ? paddingLeft : undefined, paddingRight: expanded ? 8 : undefined }}
      title={label}
    >
      {expanded ? (
        <>
          <span className="h-1 w-1 shrink-0 rounded-full bg-current opacity-40" />
          <span className="truncate">{label}</span>
        </>
      ) : (
        <span className="text-[10px] font-semibold">{label.slice(0, 2).toUpperCase()}</span>
      )}
    </Link>
  )
}

const NAV_STRUCTURE: (NavLeaf | NavGroup)[] = [
  { href: '/dashboard', label: 'Overview' },
  {
    label: 'NRT Project',
    icon: <IconTunnel />,
    children: [
      {
        label: 'South Tube',
        href: '/dashboard/nrt/south-tube',
        children: [
          { href: '/dashboard/nrt/south-tube/productivity', label: 'Productivity Insights' },
          { href: '/dashboard/nrt/south-tube/balance', label: 'Balance to Complete' },
          { href: '/dashboard/nrt/south-tube/installation', label: 'Installation' },
          { href: '/dashboard/nrt/south-tube/fiber', label: 'Fiber Install & Testing' },
          { href: '/dashboard/nrt/south-tube/rf-jumper', label: 'RF Jumper & PIM/Sweep' },
          { href: '/dashboard/nrt/south-tube/rf-installation', label: 'RF Install & PIM/Sweep' },
          { href: '/dashboard/nrt/south-tube/remote-power', label: 'Remote Power & Serial Nos.' },
          { href: '/dashboard/nrt/south-tube/photos', label: 'Progress Pictures' },
        ],
      },
      {
        label: 'North Tube',
        href: '/dashboard/nrt/north-tube',
        children: [
          { href: '/dashboard/nrt/north-tube/balance', label: 'Balance to Complete' },
          { href: '/dashboard/nrt/north-tube/installation', label: 'Installation' },
          { href: '/dashboard/nrt/north-tube/photos', label: 'Progress Pictures' },
        ],
      },
      {
        label: 'Ventilation & Portals',
        href: '/dashboard/nrt/ventilation',
        children: [
          { href: '/dashboard/nrt/ventilation', label: 'Progress & Hours Required' },
          {
            label: 'Weehawken',
            children: [
              { href: '/dashboard/nrt/ventilation/weehawken/completed', label: 'Completed Work' },
              { href: '/dashboard/nrt/ventilation/weehawken/balance', label: 'Balance of Work' },
            ],
          },
          {
            label: '11th Avenue',
            children: [
              { href: '/dashboard/nrt/ventilation/11th-avenue/completed', label: 'Completed Work' },
              { href: '/dashboard/nrt/ventilation/11th-avenue/balance', label: 'Balance of Work' },
            ],
          },
        ],
      },
    ],
  },
  {
    label: 'ERT Project',
    icon: <IconTrain />,
    children: [
      {
        label: 'ERT Line 2',
        children: [
          { href: '/dashboard/ert/line-2', label: 'Production & Progress Report' },
        ],
      },
    ],
  },
  {
    label: 'Admin',
    icon: <IconSettings />,
    children: [
      { href: '/dashboard/admin/upload', label: 'Upload Data' },
      { href: '/dashboard/admin/users', label: 'Users' },
    ],
  },
]

export function Sidebar() {
  const pathname = usePathname() || '/dashboard'
  const [hovered, setHovered] = useState(false)
  const expanded = hovered

  return (
    <aside
      className={cn(
        'fixed inset-y-0 left-0 z-40 hidden flex-col md:flex transition-all duration-300',
        'border-r border-[#E8E5E0] bg-white/80 backdrop-blur-xl',
        expanded ? 'w-64' : 'w-[60px]',
      )}
      aria-label="Main navigation"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <Link href="/" className="group flex shrink-0 flex-col border-b border-[#E8E5E0] px-2 py-3 transition-all hover:bg-brand-red/[0.02]">
        {expanded ? (
          <BrandLogo width={180} height={50} variant="light" className="px-2 transition-transform duration-300 group-hover:scale-[1.02]" />
        ) : (
          <BrandLogo width={40} height={40} variant="light" className="mx-auto" />
        )}
        {expanded && (
          <p className="mt-1 px-2 text-xs text-[#8A8A8A] font-body">AT&amp;T DAS Project</p>
        )}
      </Link>

      <nav className="flex min-h-0 flex-1 flex-col gap-0.5 overflow-y-auto overflow-x-hidden px-1.5 py-3">
        {/* Overview link */}
        <Link
          href="/dashboard"
          className={cn(
            'flex items-center gap-2 rounded-md py-2 text-sm transition-colors hover:bg-[#1A1A1A]/5',
            expanded ? 'px-3' : 'justify-center px-2',
            pathname === '/dashboard' ? 'bg-brand-red/5 text-brand-red font-medium' : 'text-[#5A5A5A]',
          )}
          title="Overview"
        >
          <span className="flex h-5 w-5 shrink-0 items-center justify-center [&>svg]:h-5 [&>svg]:w-5">
            <IconHome />
          </span>
          {expanded && <span className="truncate">Overview</span>}
        </Link>

        <div className="my-1 border-t border-[#E8E5E0]" role="separator" />

        {/* Collapsible groups */}
        {NAV_STRUCTURE.slice(1).map((item) =>
          isGroup(item) ? (
            <CollapsibleSection
              key={item.label}
              group={item}
              pathname={pathname}
              expanded={expanded}
            />
          ) : null,
        )}
      </nav>

      <div className="shrink-0 border-t border-[#E8E5E0] p-2">
        <Link
          href="/"
          className={cn(
            'flex items-center gap-2 rounded-md py-2 text-xs text-[#8A8A8A] transition-colors hover:bg-[#1A1A1A]/5 hover:text-brand-red font-body',
            expanded ? 'px-2' : 'justify-center',
          )}
          title="Sign out"
        >
          <IconSignOut className="h-4 w-4 shrink-0" />
          {expanded && <span>Sign out</span>}
        </Link>
      </div>
    </aside>
  )
}
