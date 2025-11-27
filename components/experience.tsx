"use client"

import { useState } from "react"
import { ExternalLink, Check } from "lucide-react"

const workData = {
  role: "Web Developer",
  company: "Centre for Knowledge Alternatives",
  organization: "FLAME University",
  period: "Jan 2025 – Aug 2025",
  platforms: [
    {
      id: 1,
      name: "IKS Gyan Gunjan",
      url: "iksgyangunjan.in",
      status: "LIVE",
      description: "Platform documenting Bharatiya life philosophy through stories across five themes",
      stack: ["Next.js", "Django", "PostgreSQL"],
    },
    {
      id: 2,
      name: "The District Project",
      url: "indiandistricts.in",
      status: "LIVE",
      description: "Encyclopedia of Indian districts with interactive data visualizations",
      stack: ["Next.js", "Chart.js", "Node.js"],
    },
    {
      id: 3,
      name: "Gazetteers Archive",
      url: null,
      status: "LIVE",
      description: "Digital archive of 1,344+ colonial-era district gazetteers with advanced search",
      stack: ["Node.js", "PostgreSQL", "Full-text Search"],
    },
  ],
  infrastructure: ["DigitalOcean VPS", "CI/CD Pipelines", "Database Optimization"],
}

export function Experience() {
  const [activeProject, setActiveProject] = useState(0)

  return (
    <section id="experience" className="py-16 md:py-32 bg-secondary/20">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
        {/* Section header */}
        <div className="flex items-center gap-4 mb-10 md:mb-16">
          <div className="w-2 h-2 bg-accent rounded-full" />
          <span className="font-mono text-sm text-muted-foreground uppercase tracking-wider">Work Experience</span>
        </div>

        <div className="flex flex-col lg:grid lg:grid-cols-2 gap-10 lg:gap-16">
          {/* Left - Role info and progress visualization */}
          <div>
            <h2 className="text-2xl md:text-4xl font-medium tracking-tight mb-4">
              Building knowledge
              <span className="text-accent"> infrastructure</span>
            </h2>
            <p className="text-muted-foreground mb-6 md:mb-8 leading-relaxed text-sm md:text-base">
              Developed three large-scale knowledge platforms documenting Indian culture, history, and local governance
              from scratch.
            </p>

            {/* Role card - Terminal style */}
            <div className="border border-border mb-6 md:mb-8">
              <div className="px-4 md:px-6 py-3 border-b border-border bg-secondary/30 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <span className="font-mono text-xs text-muted-foreground uppercase tracking-wider">Current Role</span>
                <span className="font-mono text-xs text-accent">{workData.period}</span>
              </div>
              <div className="px-4 md:px-6 py-4">
                <div className="font-mono text-sm mb-1">{workData.role}</div>
                <div className="font-mono text-xs text-muted-foreground">{workData.company}</div>
                <div className="font-mono text-xs text-muted-foreground">{workData.organization}</div>
              </div>
            </div>

            {/* Progress visualization like parallel.ai */}
            <div className="border border-border p-4 md:p-6">
              <div className="flex items-center gap-2 mb-5 md:mb-6">
                <div className="w-4 h-4 border border-foreground flex items-center justify-center shrink-0">
                  <Check className="w-3 h-3" />
                </div>
                <span className="font-mono text-xs uppercase tracking-wider">Platforms Deployed</span>
              </div>

              {/* Progress bars */}
              <div className="space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between font-mono text-xs">
                    <span className="text-muted-foreground">BUILDING</span>
                  </div>
                  {workData.platforms.map((platform) => (
                    <div key={platform.id} className="flex items-center gap-2 md:gap-3">
                      <Check className="w-3 h-3 text-accent shrink-0" />
                      <span className="font-mono text-sm text-muted-foreground w-4 shrink-0">{platform.id}</span>
                      <div className="flex-1 h-2 bg-secondary overflow-hidden">
                        <div className="h-full bg-accent transition-all duration-1000" style={{ width: "100%" }} />
                      </div>
                    </div>
                  ))}
                </div>

                <div className="space-y-2 pt-4 border-t border-border">
                  <div className="flex justify-between font-mono text-xs">
                    <span className="text-muted-foreground">DEPLOYING</span>
                  </div>
                  {workData.infrastructure.map((item) => (
                    <div key={item} className="flex items-center gap-2 md:gap-3">
                      <Check className="w-3 h-3 text-green-500 shrink-0" />
                      <span className="font-mono text-xs text-muted-foreground truncate">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right - Project details */}
          <div>
            <div className="border border-border">
              {/* Table header - Hide complex columns on mobile */}
              <div className="hidden md:grid md:grid-cols-12 gap-4 px-6 py-3 border-b border-border bg-secondary/30">
                <span className="col-span-1 font-mono text-xs text-muted-foreground uppercase">ID</span>
                <span className="col-span-5 font-mono text-xs text-muted-foreground uppercase">Platform</span>
                <span className="col-span-3 font-mono text-xs text-muted-foreground uppercase">Status</span>
                <span className="col-span-3 font-mono text-xs text-muted-foreground uppercase text-right">Link</span>
              </div>

              {/* Mobile header */}
              <div className="md:hidden px-4 py-3 border-b border-border bg-secondary/30">
                <span className="font-mono text-xs text-muted-foreground uppercase">Platforms</span>
              </div>

              {/* Table rows / Cards */}
              {workData.platforms.map((platform, i) => (
                <div
                  key={platform.id}
                  className={`border-b border-border last:border-b-0 cursor-pointer transition-colors ${activeProject === i ? "bg-secondary/40" : "hover:bg-secondary/20"}`}
                  onClick={() => setActiveProject(i)}
                >
                  {/* Mobile Layout */}
                  <div className="md:hidden px-4 py-4">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="font-mono text-xs text-muted-foreground">{platform.id}</span>
                          <span className="inline-flex items-center gap-1 font-mono text-xs">
                            <span className="w-1.5 h-1.5 rounded-full bg-green-500" />
                            {platform.status}
                          </span>
                        </div>
                        <span className="font-mono text-sm block truncate">{platform.name}</span>
                      </div>
                      {platform.url && (
                        <a
                          href={`https://${platform.url}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-2 hover:bg-secondary rounded-full transition-colors shrink-0"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <ExternalLink className="w-4 h-4 text-accent" />
                        </a>
                      )}
                    </div>
                  </div>

                  {/* Desktop Layout */}
                  <div className="hidden md:grid md:grid-cols-12 gap-4 px-6 py-4">
                    <span className="col-span-1 font-mono text-sm text-muted-foreground">{platform.id}</span>
                    <span className="col-span-5 font-mono text-sm truncate">{platform.name}</span>
                    <span className="col-span-3">
                      <span className="inline-flex items-center gap-1.5 font-mono text-xs">
                        <span className="w-1.5 h-1.5 rounded-full bg-green-500" />
                        {platform.status}
                      </span>
                    </span>
                    <span className="col-span-3 text-right">
                      {platform.url ? (
                        <a
                          href={`https://${platform.url}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 font-mono text-xs text-accent hover:underline"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <span className="truncate max-w-[120px]">{platform.url}</span>
                          <ExternalLink className="w-3 h-3 shrink-0" />
                        </a>
                      ) : (
                        <span className="font-mono text-xs text-muted-foreground">Internal</span>
                      )}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* Active project details */}
            <div className="mt-4 md:mt-6 border border-border p-4 md:p-6">
              <div className="flex items-center gap-2 mb-3 md:mb-4">
                <span className="font-mono text-xs text-muted-foreground uppercase tracking-wider">Details</span>
                <span className="font-mono text-xs text-accent">#{workData.platforms[activeProject].id}</span>
              </div>

              <p className="font-mono text-sm text-muted-foreground mb-4 leading-relaxed">
                {workData.platforms[activeProject].description}
              </p>

              <div className="flex flex-wrap gap-2">
                {workData.platforms[activeProject].stack.map((tech) => (
                  <span key={tech} className="font-mono text-xs px-2 py-1 border border-border bg-secondary/30">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
