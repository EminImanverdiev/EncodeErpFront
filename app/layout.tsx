import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const _geist = Geist({ subsets: ["latin"] });
const _geistMono = Geist_Mono({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: 'Encode CRM - Business Management Platform',
  description: 'Professional CRM system for managing contacts, sales, invoices, and business operations. Simple, powerful, and scalable.',
  generator: 'encode.com',
  keywords: 'CRM, business management, sales pipeline, invoicing, contact management',
  icons: {
    icon: [
      {
        url: '/logo-encode.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/logo-encode.svg',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="bg-background">
      <body className="font-sans antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
