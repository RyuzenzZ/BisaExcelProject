import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import { GsapMotion } from '@/components/motion/GsapMotion'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'BisaExcel.id - Platform belajar Excel dari nol',
  description:
    'Platform belajar Excel dari nol dengan artikel, video bersyllabus, Test Excel, sertifikat, portofolio, template, kelas, dan inhouse training.',
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL ?? 'http://localhost:3000')
}

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="id">
      <body className={inter.className}>
        <GsapMotion />
        {children}
      </body>
    </html>
  )
}
