import React from "react"
import type { Metadata, Viewport } from 'next'
import { DM_Sans, Playfair_Display } from 'next/font/google'

import './globals.css'
import { ToolbarRemover } from "@/components/toolbar-remover"

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: '--font-dm-sans'
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: '--font-playfair'
});

export const metadata: Metadata = {
  title: 'Coffee Time | Cafetería Artesanal',
  description: 'El momento perfecto para disfrutar un buen café. Café artesanal, ambiente acogedor y la mejor experiencia en cada taza.',
  keywords: ['café', 'cafetería', 'artesanal', 'espresso', 'latte', 'coffee shop'],
  icons: {
    icon: '/coffee.jpg',
    shortcut: '/coffee.jpg',
    apple: '/coffee.jpg',
  },
}

export const viewport: Viewport = {
  themeColor: '#5C4033',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es" className="scroll-smooth">
      <body className={`${dmSans.variable} ${playfair.variable} font-sans antialiased`}>
        <ToolbarRemover />
        {children}
      </body>
    </html>
  )
}
