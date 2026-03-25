import type { ReactNode } from 'react'
import { MobileNav } from '@/components/layout/MobileNav'
import { Sidebar } from '@/components/layout/Sidebar'
import { TopBar } from '@/components/layout/TopBar'
import { SmokeBackground } from '@/components/ui/SmokeBackground'

export default function DashboardLayout({ children }: { children: ReactNode }) {
  return (
    <div className="relative flex min-h-screen bg-white font-body">
      <SmokeBackground intensity="subtle" />

      {/* Ambient mesh gradient — very subtle, decorative only */}
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden opacity-50">
        <div
          className="absolute -right-[20%] -top-[20%] h-[50vh] w-[50vh] rounded-full opacity-[0.04]"
          style={{ background: 'radial-gradient(circle, rgba(139,26,26,0.5) 0%, transparent 70%)', filter: 'blur(100px)' }}
        />
        <div
          className="absolute -bottom-[10%] -left-[15%] h-[40vh] w-[40vh] rounded-full opacity-[0.03]"
          style={{ background: 'radial-gradient(circle, rgba(45,106,45,0.4) 0%, transparent 70%)', filter: 'blur(100px)' }}
        />
      </div>

      <Sidebar />
      <div className="relative z-10 flex min-h-screen min-w-0 flex-1 flex-col md:pl-[60px]">
        <TopBar />
        <main className="flex-1 overflow-y-auto px-4 py-6 pb-24 sm:px-6 md:pb-6">
          {children}
        </main>
      </div>
      <MobileNav />
    </div>
  )
}
