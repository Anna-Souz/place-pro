import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import { AppProvider } from "@/contexts/app-context"
import "./globals.css"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "PlacementPro - Comprehensive Placement Management System",
  description:
    "A complete solution for university placement management, student applications, and company recruitment.",
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <AppProvider>{children}</AppProvider>
      </body>
    </html>
  )
}
