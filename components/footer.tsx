"use client"

import { useState } from "react"
import { ArrowUp } from "lucide-react"

export function Footer() {
  const [currentYear] = useState(new Date().getFullYear())

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  return (
    <footer className="py-6 md:py-8 px-4 md:px-12 lg:px-24 border-t border-neutral-200">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          {/* Left */}
          <div className="flex items-center justify-between md:justify-start gap-4 md:gap-6">
            <span className="font-mono text-xl md:text-2xl font-bold tracking-tighter">NP</span>
            <span className="text-xs md:text-sm text-neutral-500">© {currentYear} Nikit Potdar</span>
          </div>

          {/* Center - Hidden on very small screens */}
          <div className="hidden sm:flex items-center justify-center gap-4 md:gap-6 text-xs md:text-sm text-neutral-500">
            <span className="font-mono">Built with Next.js</span>
            <span>·</span>
            <span className="font-mono">Deployed on Vercel</span>
          </div>

          {/* Right */}
          <div className="flex justify-center md:justify-end">
            <button
              onClick={scrollToTop}
              className="flex items-center gap-2 px-4 py-2 border border-neutral-300 rounded-full text-xs md:text-sm font-mono hover:border-neutral-900 hover:bg-neutral-900 hover:text-white transition-all group"
            >
              Back to top
              <ArrowUp className="w-3 h-3 group-hover:-translate-y-0.5 transition-transform" />
            </button>
          </div>
        </div>

        {/* Mobile only - tech stack */}
        <div className="sm:hidden flex items-center justify-center gap-4 text-xs text-neutral-500 mt-4 pt-4 border-t border-neutral-100">
          <span className="font-mono">Built with Next.js</span>
          <span>·</span>
          <span className="font-mono">Deployed on Vercel</span>
        </div>
      </div>
    </footer>
  )
}
