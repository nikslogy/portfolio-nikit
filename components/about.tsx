"use client"

import { useEffect, useState, useRef } from "react"

const stats = [
  { value: 8, suffix: "+", label: "MONTHS_EXP", description: "Professional Experience" },
  { value: 3, suffix: "", label: "PLATFORMS", description: "Production Platforms" },
  { value: 10, suffix: "+", label: "PROJECTS", description: "Projects Shipped" },
  { value: 1344, suffix: "+", label: "GAZETTEERS", description: "Documents Digitized" },
]

const education = [
  { degree: "M.Sc Computer Science", school: "Fergusson College, Pune", year: "2023-2025", gpa: "8.55/10" },
  { degree: "B.Sc Computer Science", school: "Abasaheb Garware College, Pune", year: "2020-2023", gpa: "8.54/10" },
]

function AnimatedCounter({ value, suffix = "" }: { value: number; suffix?: string }) {
  const [count, setCount] = useState(0)
  const ref = useRef<HTMLSpanElement>(null)
  const hasAnimated = useRef(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true
          const duration = 1500
          const steps = 60
          const increment = value / steps
          let current = 0
          const timer = setInterval(() => {
            current += increment
            if (current >= value) {
              setCount(value)
              clearInterval(timer)
            } else {
              setCount(Math.floor(current))
            }
          }, duration / steps)
        }
      },
      { threshold: 0.5 },
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [value])

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  )
}

export function About() {
  return (
    <section id="about" className="py-16 md:py-32 dot-grid">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
        {/* Section header */}
        <div className="flex items-center gap-4 mb-10 md:mb-16">
          <div className="w-2 h-2 bg-accent rounded-full" />
          <span className="font-mono text-sm text-muted-foreground uppercase tracking-wider">About</span>
        </div>

        <div className="flex flex-col lg:grid lg:grid-cols-2 gap-10 lg:gap-24">
          {/* Left column - Text */}
          <div>
            <h2 className="text-2xl md:text-4xl font-medium tracking-tight mb-6 md:mb-8 leading-tight">
              Building systems that
              <span className="text-muted-foreground"> document, analyze, </span>
              and <span className="text-accent">democratize knowledge</span>
            </h2>

            <div className="space-y-4 md:space-y-6 text-muted-foreground leading-relaxed text-sm md:text-base">
              <p>
                Full-stack developer with expertise in modern JavaScript frameworks, Python, and cloud deployment. I
                specialize in building production-ready SaaS platforms, RAG systems, and data visualization tools.
              </p>
              <p>
                Currently contributing to India&apos;s cultural heritage documentation through large-scale knowledge
                platforms at FLAME University, reaching thousands of researchers and citizens.
              </p>
            </div>

            {/* Education - Terminal style */}
            <div className="mt-8 md:mt-12 border border-border p-4 md:p-6">
              <div className="flex items-center gap-2 mb-4">
                <span className="font-mono text-xs text-muted-foreground uppercase tracking-wider">Education</span>
              </div>
              <div className="space-y-4">
                {education.map((edu, i) => (
                  <div key={i} className="font-mono text-sm">
                    <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 sm:gap-4">
                      <span className="text-foreground">{edu.degree}</span>
                      <span className="text-muted-foreground text-xs">{edu.year}</span>
                    </div>
                    <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 sm:gap-4 mt-1">
                      <span className="text-muted-foreground text-xs">{edu.school}</span>
                      <span className="text-accent text-xs">CGPA: {edu.gpa}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right column - Stats visualization */}
          <div>
            <div className="border border-border overflow-hidden">
              {/* Table header - simplified on mobile */}
              <div className="grid grid-cols-2 md:grid-cols-3 gap-2 md:gap-4 px-4 md:px-6 py-3 border-b border-border bg-secondary/30">
                <span className="font-mono text-xs text-muted-foreground uppercase">Metric</span>
                <span className="font-mono text-xs text-muted-foreground uppercase text-right md:text-left">Value</span>
                <span className="hidden md:block font-mono text-xs text-muted-foreground uppercase">Description</span>
              </div>

              {/* Table rows */}
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="grid grid-cols-2 md:grid-cols-3 gap-2 md:gap-4 px-4 md:px-6 py-3 md:py-4 border-b border-border last:border-b-0 hover:bg-secondary/20 transition-colors"
                >
                  <span className="font-mono text-xs md:text-sm text-muted-foreground truncate">{stat.label}</span>
                  <span className="font-mono text-sm text-accent font-medium text-right md:text-left">
                    <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                  </span>
                  <span className="hidden md:block font-mono text-xs text-muted-foreground">{stat.description}</span>
                </div>
              ))}
            </div>

            {/* Status card */}
            <div className="mt-4 md:mt-6 border border-border p-4 md:p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="flex items-center gap-2">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-500 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                  </span>
                  <span className="font-mono text-xs uppercase tracking-wider">Status: Available</span>
                </div>
              </div>
              <div className="font-mono text-xs text-muted-foreground space-y-2">
                <div className="flex justify-between gap-4">
                  <span>Location</span>
                  <span className="text-foreground text-right">Pune, Maharashtra</span>
                </div>
                <div className="flex justify-between gap-4">
                  <span>Role</span>
                  <span className="text-foreground text-right">Full-Stack Developer</span>
                </div>
                <div className="flex justify-between gap-4">
                  <span>Focus</span>
                  <span className="text-foreground text-right">AI + Web Platforms</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
