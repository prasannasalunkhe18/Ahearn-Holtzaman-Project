import type { Metadata } from 'next'
import { Barlow_Condensed, IBM_Plex_Sans } from 'next/font/google'
import { CustomCursor } from '@/components/ui/CustomCursor'
import './globals.css'

const barlowCondensed = Barlow_Condensed({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-barlow-condensed',
  display: 'swap',
})

const ibmPlexSans = IBM_Plex_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  variable: '--font-ibm-plex-sans',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'AT&T DAS Project | Ahearn Holtzman Inc.',
  description: 'NRT Tunnel DAS installation progress dashboard — Ahearn Holtzman Inc.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${barlowCondensed.variable} ${ibmPlexSans.variable}`}>
      <body className="font-body bg-white text-[#1A1A1A] min-h-screen">
        <CustomCursor />
        {children}
      </body>
    </html>
  )
}
