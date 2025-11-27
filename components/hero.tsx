"use client"

import { useEffect, useRef } from "react"
import { ArrowRight } from "lucide-react"

const characters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789"

export function Hero() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    let animationId: number
    const chars: { x: number; y: number; char: string; opacity: number; speed: number; size: number }[] = []

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
      initChars()
    }

    const initChars = () => {
      chars.length = 0
      const isMobile = window.innerWidth < 768
      const count = isMobile
        ? Math.floor((canvas.width * canvas.height) / 15000)
        : Math.floor((canvas.width * canvas.height) / 8000)
      for (let i = 0; i < count; i++) {
        chars.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          char: characters[Math.floor(Math.random() * characters.length)],
          opacity: Math.random() * 0.5 + 0.1,
          speed: Math.random() * 0.3 + 0.1,
          size: isMobile ? Math.random() * 8 + 8 : Math.random() * 10 + 10,
        })
      }
    }

    resize()
    window.addEventListener("resize", resize)

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      // Draw floating characters
      chars.forEach((c) => {
        c.y -= c.speed
        if (c.y < -20) {
          c.y = canvas.height + 20
          c.x = Math.random() * canvas.width
          c.char = characters[Math.floor(Math.random() * characters.length)]
        }

        // Random character change
        if (Math.random() < 0.002) {
          c.char = characters[Math.floor(Math.random() * characters.length)]
        }

        ctx.font = `${c.size}px "Geist Mono", monospace`
        ctx.fillStyle = `rgba(0, 0, 0, ${c.opacity})`
        ctx.fillText(c.char, c.x, c.y)
      })

      // Draw glowing sphere in center - smaller on mobile
      const isMobile = canvas.width < 768
      const centerX = canvas.width / 2
      const centerY = canvas.height / 2 + (isMobile ? 50 : 100)
      const radius = Math.min(canvas.width, canvas.height) * (isMobile ? 0.2 : 0.25)

      const gradient = ctx.createRadialGradient(centerX, centerY, 0, centerX, centerY, radius)
      gradient.addColorStop(0, "rgba(135, 206, 250, 0.4)")
      gradient.addColorStop(0.5, "rgba(100, 180, 255, 0.2)")
      gradient.addColorStop(1, "rgba(100, 180, 255, 0)")

      ctx.beginPath()
      ctx.arc(centerX, centerY, radius, 0, Math.PI * 2)
      ctx.fillStyle = gradient
      ctx.fill()

      animationId = requestAnimationFrame(animate)
    }

    animate()

    return () => {
      window.removeEventListener("resize", resize)
      cancelAnimationFrame(animationId)
    }
  }, [])

  return (
    <section className="relative min-h-screen flex items-start justify-center overflow-hidden pt-24 md:pt-32 lg:pt-40">
      <canvas ref={canvasRef} className="absolute inset-0 -z-10" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
        {/* Main headline */}
        <div className="max-w-4xl">
          <h1 className="text-3xl md:text-5xl lg:text-6xl font-medium tracking-tight leading-[1.1] mb-4 md:mb-6">
            Full-stack developer building
            <br className="hidden sm:block" />
            <span className="text-muted-foreground">scalable web apps </span>
            <span className="text-accent">for the AI era</span>
          </h1>

          <p className="text-base md:text-xl text-muted-foreground max-w-2xl mb-8 md:mb-10 leading-relaxed">
            I&apos;m Nikit Potdar — crafting production-ready platforms, RAG systems, and data visualization tools.
            Currently building knowledge infrastructure at FLAME University.
          </p>

          <div className="flex flex-col sm:flex-row sm:items-center gap-3 md:gap-4 mb-12 md:mb-16">
            <a
              href="#projects"
              className="group inline-flex items-center justify-center gap-2 font-mono text-sm px-5 py-3 border border-foreground bg-foreground text-background hover:bg-transparent hover:text-foreground transition-all uppercase tracking-wider"
            >
              View Projects
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="#contact"
              className="font-mono text-sm px-5 py-3 border border-border hover:border-foreground transition-all uppercase tracking-wider text-center"
            >
              Get in Touch
            </a>
          </div>

          {/* Status indicator */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-3 font-mono text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-accent"></span>
              </span>
              <span>Available for opportunities</span>
            </div>
            <span className="hidden sm:block text-border">|</span>
            <span>Pune, India</span>
          </div>
        </div>

        {/* Toggle at bottom - hidden on mobile */}
        <div className="hidden md:block absolute bottom-8 left-1/2 -translate-x-1/2">
          <div className="inline-flex items-center font-mono text-xs bg-foreground text-background rounded-full overflow-hidden">
            <span className="px-4 py-2 bg-foreground">DEVELOPER</span>
            <span className="px-4 py-2 bg-muted-foreground/20 text-foreground">CREATOR</span>
          </div>
        </div>
      </div>
    </section>
  )
}
