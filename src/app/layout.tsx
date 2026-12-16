import React from 'react'
import type { Metadata, Viewport } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import './reset.css'
import { ThemeProvider } from '@/context/ThemeContext'
import Script from 'next/script'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  metadataBase: new URL('https://salmi.pro'),
  title: 'Max Salmi | Yield & Ad Tech Manager',
  description: 'Max Salmi: yield and ad tech across the Nordic marketplaces, programmatic, header bidding and AI agents in advertising.',
  keywords: 'Max Salmi, Yield, Ad Tech, AI agents, MCP, Software Engineering, Digital Advertising, Programmatic, Google Ads, GAM, Header Bidding, Prebid.js, JavaScript, TypeScript, React',
  authors: [{ name: 'Max Salmi' }],
  openGraph: {
    title: 'Max Salmi | Yield & Ad Tech Manager',
    description: 'Max Salmi: yield and ad tech across the Nordic marketplaces, programmatic, header bidding and AI agents in advertising.',
    url: 'https://salmi.pro',
    siteName: 'Max Salmi Portfolio',
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Max Salmi | Yield & Ad Tech Manager',
    description: 'Max Salmi: yield and ad tech across the Nordic marketplaces, programmatic, header bidding and AI agents in advertising.',
    creator: '@maex5',
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: 'https://salmi.pro'
  }
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#000000',
}

const GA_ID = process.env.NEXT_PUBLIC_GA_ID

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        {GA_ID && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
              strategy="afterInteractive"
            />
            <Script id="google-analytics" strategy="afterInteractive">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${GA_ID}');
              `}
            </Script>
          </>
        )}
        <ThemeProvider>
          <main className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-900 to-black">
            {children}
          </main>
        </ThemeProvider>
      </body>
    </html>
  )
} 