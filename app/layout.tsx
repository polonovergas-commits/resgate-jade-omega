import type React from "react"
import type { Metadata, Viewport } from "next"
import { Inter } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const inter = Inter({ subsets: ["latin"] })

// Updated metadata for JADE OS
export const metadata: Metadata = {
  title: "JADE OS - Sistema Operacional do Criador",
  description: "Transforme tendências em conteúdo e ganhe dinheiro com o JADE OS",
    generator: 'v0.app'
}

export const viewport: Viewport = {
  themeColor: "#050810", // back to original color
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="pt-BR">
      <body className={`${inter.className} antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
