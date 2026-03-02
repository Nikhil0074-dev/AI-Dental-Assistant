import type { Metadata } from 'next'
import { Plus_Jakarta_Sans, Inter } from 'next/font/google'
import './globals.css'

const plusJakarta = Plus_Jakarta_Sans({ 
  subsets: ['latin'],
  variable: '--font-plus-jakarta',
})

const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-inter',
})

export const metadata: Metadata = {
  title: 'DentaAI - AI Voice Dental Assistant',
  description: 'AI-powered voice assistant for dental clinics that handles patient calls, books appointments, and manages patient data.',
  keywords: ['dental', 'AI', 'voice assistant', 'appointment booking', 'dental clinic'],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={`${plusJakarta.variable} ${inter.variable} font-sans`}>
        {children}
      </body>
    </html>
  )
}
