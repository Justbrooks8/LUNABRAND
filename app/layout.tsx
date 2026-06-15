import type { Metadata } from 'next'
import { Kodchasan } from 'next/font/google'
import './globals.css'
import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'

const kodchasan = Kodchasan({
  subsets: ['latin'],
  weight: ['200', '300', '400', '500', '600', '700'],
  variable: '--font-kodchasan',
})

export const metadata: Metadata = {
  title: 'LUNA — Move With Intention',
  description: 'Premium athletic apparel designed for performance, recovery, travel, and everyday life. Movement. Motion. Meaning.',
  keywords: 'luna active, athletic wear, athleisure, premium sportswear, performance apparel',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={kodchasan.variable}>
      <body className={`antialiased ${kodchasan.className}`}>
        <Navigation />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
