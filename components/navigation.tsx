"use client"

import { useState, useEffect } from "react"
import { cn } from "@/lib/utils"
import { Menu, X } from "lucide-react"

const navItems = [
  { label: "About", href: "#about" },
  { label: "Work", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
]

export function Navigation() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = ""
    }
    return () => {
      document.body.style.overflow = ""
    }
  }, [mobileOpen])

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        scrolled ? "bg-background/90 backdrop-blur-md border-b border-border" : "bg-transparent",
      )}
    >
      <nav className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 h-14 md:h-16 flex items-center justify-between">
        <a href="#" className="font-mono text-base md:text-lg font-bold tracking-tight">
          nikit
        </a>

        {/* Desktop Navigation */}
        <ul className="hidden md:flex items-center gap-8 lg:gap-10">
          {navItems.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="font-mono text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden md:flex items-center gap-4 lg:gap-6">
          <a
            href="https://github.com/nikslogy"
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            GitHub
          </a>
          <a
            href="#contact"
            className="font-mono text-sm px-4 py-2 border border-foreground hover:bg-foreground hover:text-background transition-all uppercase tracking-wider"
          >
            Contact
          </a>
        </div>

        <button
          className="md:hidden p-2 -mr-2"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </nav>

      <div
        className={cn(
          "md:hidden fixed inset-0 top-14 bg-background z-40 transition-all duration-300",
          mobileOpen ? "opacity-100 visible" : "opacity-0 invisible",
        )}
      >
        <ul className="px-4 py-6 space-y-1">
          {navItems.map((item, index) => (
            <li key={item.href}>
              <a
                href={item.href}
                className={cn(
                  "block font-mono text-lg py-3 text-muted-foreground hover:text-foreground border-b border-border transition-all",
                  mobileOpen ? "translate-x-0 opacity-100" : "-translate-x-4 opacity-0",
                )}
                style={{ transitionDelay: mobileOpen ? `${index * 50}ms` : "0ms" }}
                onClick={() => setMobileOpen(false)}
              >
                {item.label}
              </a>
            </li>
          ))}
          <li className="pt-4">
            <a
              href="https://github.com/nikslogy"
              target="_blank"
              rel="noopener noreferrer"
              className="block font-mono text-sm text-muted-foreground hover:text-foreground py-2"
              onClick={() => setMobileOpen(false)}
            >
              GitHub
            </a>
          </li>
          <li className="pt-2">
            <a
              href="#contact"
              className="inline-block font-mono text-sm px-5 py-3 border border-foreground uppercase tracking-wider w-full text-center"
              onClick={() => setMobileOpen(false)}
            >
              Contact
            </a>
          </li>
        </ul>
      </div>
    </header>
  )
}
