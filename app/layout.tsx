import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { Analytics } from '@vercel/analytics/react'
import { PortfolioProvider } from '@/contexts/PortfolioContext'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Tej - AI Portfolio | Software Engineering Student',
  description: 'Master\'s student at San Jose State University. Full-stack developer with expertise in Python, React, FastAPI, and cloud platforms. Open to full-time roles.',
  keywords: ['Software Engineering', 'Full Stack Developer', 'AI/ML', 'San Jose State University', 'Portfolio'],
  authors: [{ name: 'Tej' }],
  openGraph: {
    title: 'Tej - AI Portfolio',
    description: 'Master\'s student at San Jose State University',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Tej - AI Portfolio',
    description: 'Master\'s student at San Jose State University',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <PortfolioProvider>
          {children}
          <Analytics />
        </PortfolioProvider>
      </body>
    </html>
  )
}
