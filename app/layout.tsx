import type React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const _geist = Geist({ subsets: ["latin"] })
const _geistMono = Geist_Mono({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Nikit Potdar | Full-Stack Developer",
  description:
    "Full-stack developer crafting scalable web applications and AI-powered solutions. Expertise in React, Next.js, Python, and cloud deployment.",
  keywords: ["Full-Stack Developer", "React", "Next.js", "Python", "AI", "Web Development", "Pune"],
  authors: [{ name: "Nikit Potdar" }],
  openGraph: {
    title: "Nikit Potdar | Full-Stack Developer",
    description: "Full-stack developer crafting scalable web applications and AI-powered solutions.",
    type: "website",
  },
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
