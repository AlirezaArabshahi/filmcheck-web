import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import DemoBanner from '../components/layout/DemoBanner'
import Footer from '../components/layout/Footer'
import Navbar from '../components/layout/Navbar'
import LibraryProvider from '../context/LibraryProvider'
import SessionProvider from '../context/SessionProvider'
import './globals.css'

export const metadata: Metadata = {
  title: 'فیلم‌چک',
  description: 'مرجع ثبت، اطلاع‌رسانی و مدیریت فیلم و سریال',
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="fa" dir="rtl">
      <body>
        <SessionProvider>
          <LibraryProvider>
            <DemoBanner />
            <Navbar />
            {children}
            <Footer />
          </LibraryProvider>
        </SessionProvider>
      </body>
    </html>
  )
}
