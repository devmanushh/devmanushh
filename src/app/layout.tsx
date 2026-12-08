import type { Metadata } from 'next'
import { GeistSans } from 'geist/font/sans'

import { FloatingDock } from '@/components/navigation/FloatingDock'
import { SignatureHeader } from '@/components/layout/SignatureHeader'
import { site } from '@/content/site'

import '@fontsource/caveat/400.css'
import '@fontsource/instrument-serif/400.css'
import './globals.css'

export const metadata: Metadata = site.metadata

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={GeistSans.variable}>
      <body>
        <SignatureHeader />
        {children}
        <FloatingDock />
      </body>
    </html>
  )
}
