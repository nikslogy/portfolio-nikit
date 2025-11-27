"use client"

import { useState, useEffect, useRef } from "react"
import { ExternalLink, Github, ArrowRight, ChevronDown } from "lucide-react"

const projects = [
  {
    id: "01",
    title: "ScrapperX",
    type: "Open Source Platform",
    link: "https://scrapperx.run.place",
    github: "https://github.com/nikslogy",
    description: "Smart scraping system that chooses the best method for each website",
    stack: ["Next.js 15", "TypeScript", "Express", "MongoDB", "Redis", "Playwright"],
    inputs: ["URL", "Batch URLs", "Config"],
    outputs: ["Structured Data", "JSON Export", "Real-time Progress"],
    bestFor: "API development, data pipelines, web automation",
  },
  {
    id: "02",
    title: "AI Document Query",
    type: "RAG Implementation",
    description: "Ask questions about any document in plain English using vector search",
    stack: ["Next.js", "Python", "Flask", "ChromaDB", "Gemini AI"],
    inputs: ["PDF", "Word", "Excel", "CSV", "Question"],
    outputs: ["AI Response", "Source Citations", "Code Execution"],
    bestFor: "Document analysis, research assistants, knowledge bases",
  },
  {
    id: "03",
    title: "CertiGen AI",
    type: "SaaS Platform",
    link: "https://certigenai.com",
    description: "Drag-and-drop certificate designer with AI content generation",
    stack: ["React", "TypeScript", "Express", "Supabase", "Gemini AI"],
    inputs: ["Template", "Excel Data", "Prompt"],
    outputs: ["Bulk Certificates", "PDF Export", "Cloud Storage"],
    bestFor: "Event organizers, educators, HR teams",
  },
  {
    id: "04",
    title: "Learning Portal",
    type: "E-Learning Platform",
    description: "AI gives personalized feedback on quiz answers with performance analytics",
    stack: ["Java", "Servlets", "JSP", "PostgreSQL", "OpenAI API"],
    inputs: ["Quiz Answer", "User Profile", "Course"],
    outputs: ["AI Feedback", "Analytics", "Audio Learning"],
    bestFor: "Online courses, skill assessments, personalized learning",
  },
]

export function Projects() {
  const [activeProject, setActiveProject] = useState<string | null>(null)
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 },
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  const toggleProject = (id: string) => {
    setActiveProject(activeProject === id ? null : id)
  }

  return (
    <section id="projects" ref={sectionRef} className="py-16 md:py-32 px-4 md:px-12 lg:px-24">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-12 md:mb-20">
          <h2
            className="text-3xl md:text-5xl lg:text-6xl font-serif font-normal mb-4 md:mb-6 transition-all duration-1000"
            style={{
              opacity: isVisible ? 1 : 0,
              transform: isVisible ? "translateY(0)" : "translateY(20px)",
            }}
          >
            Selected Projects
          </h2>
          <p
            className="text-lg md:text-2xl text-neutral-400 font-light transition-all duration-1000 delay-200"
            style={{
              opacity: isVisible ? 1 : 0,
              transform: isVisible ? "translateY(0)" : "translateY(20px)",
            }}
          >
            Production-ready applications <span className="text-accent">built for scale</span>
          </p>
        </div>

        {/* Projects - Card layout for mobile, Table for desktop */}
        <div className="border-t border-neutral-200">
          {projects.map((project, index) => (
            <div
              key={project.id}
              className="border-b border-neutral-200 transition-all duration-500"
              style={{
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? "translateY(0)" : "translateY(20px)",
                transitionDelay: `${300 + index * 100}ms`,
              }}
            >
              <div className="py-6 md:py-8 cursor-pointer group" onClick={() => toggleProject(project.id)}>
                {/* Mobile Layout */}
                <div className="flex md:hidden flex-col gap-3">
                  <div className="flex items-start justify-between">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-mono text-xs text-neutral-400">{project.id}</span>
                        <span className="font-mono text-xs text-neutral-400 px-2 py-0.5 bg-neutral-100 rounded">
                          {project.type}
                        </span>
                      </div>
                      <h3 className="text-lg font-medium group-hover:text-accent transition-colors">{project.title}</h3>
                    </div>
                    <div className="flex items-center gap-2 ml-4 shrink-0">
                      {project.link && (
                        <a
                          href={project.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-2 hover:bg-neutral-100 rounded-full transition-colors"
                          aria-label={`Visit ${project.title}`}
                          onClick={(e) => e.stopPropagation()}
                        >
                          <ExternalLink className="w-4 h-4" />
                        </a>
                      )}
                      <ChevronDown
                        className={`w-4 h-4 transition-transform ${activeProject === project.id ? "rotate-180" : ""}`}
                      />
                    </div>
                  </div>
                  <p className="text-sm text-neutral-600 leading-relaxed">{project.description}</p>
                </div>

                {/* Desktop Layout */}
                <div className="hidden md:grid md:grid-cols-12 gap-4 items-start">
                  <div className="col-span-1">
                    <span className="font-mono text-sm text-neutral-400">{project.id}</span>
                  </div>
                  <div className="col-span-3">
                    <h3 className="text-xl font-medium group-hover:text-accent transition-colors break-words">
                      {project.title}
                    </h3>
                    <p className="text-sm text-neutral-500 mt-1 font-mono">{project.type}</p>
                  </div>
                  <div className="col-span-6">
                    <p className="text-neutral-600 leading-relaxed">{project.description}</p>
                  </div>
                  <div className="col-span-2 flex items-center justify-end gap-2">
                    {project.link && (
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 hover:bg-neutral-100 rounded-full transition-colors"
                        aria-label={`Visit ${project.title}`}
                        onClick={(e) => e.stopPropagation()}
                      >
                        <ExternalLink className="w-5 h-5" />
                      </a>
                    )}
                    <a
                      href={project.github || "https://github.com/nikslogy"}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 hover:bg-neutral-100 rounded-full transition-colors"
                      aria-label={`View ${project.title} on GitHub`}
                      onClick={(e) => e.stopPropagation()}
                    >
                      <Github className="w-5 h-5" />
                    </a>
                    <ChevronDown
                      className={`w-5 h-5 transition-transform ${activeProject === project.id ? "rotate-180" : ""}`}
                    />
                  </div>
                </div>
              </div>

              <div
                className={`overflow-hidden transition-all duration-500 ${
                  activeProject === project.id ? "max-h-[600px] opacity-100 pb-6 md:pb-8" : "max-h-0 opacity-0"
                }`}
              >
                <div className="md:pl-[8.333%]">
                  {/* Mobile: Stack vertically, Desktop: Grid */}
                  <div className="flex flex-col md:grid md:grid-cols-3 gap-4 md:gap-8">
                    {/* Inputs */}
                    <div className="border-l-2 border-neutral-200 pl-4">
                      <span className="text-xs font-mono text-neutral-400 uppercase tracking-wider">Inputs</span>
                      <div className="flex flex-wrap gap-2 mt-3">
                        {project.inputs.map((input) => (
                          <span
                            key={input}
                            className="px-3 py-1 bg-neutral-100 text-sm font-mono rounded whitespace-nowrap"
                          >
                            {input}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Outputs */}
                    <div className="border-l-2 border-neutral-200 pl-4">
                      <span className="text-xs font-mono text-neutral-400 uppercase tracking-wider">Outputs</span>
                      <div className="flex flex-wrap gap-2 mt-3">
                        {project.outputs.map((output) => (
                          <span
                            key={output}
                            className="px-3 py-1 bg-accent/10 text-accent text-sm font-mono rounded border border-accent/20 whitespace-nowrap"
                          >
                            {output}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Best For */}
                    <div className="border-l-2 border-neutral-200 pl-4">
                      <span className="text-xs font-mono text-neutral-400 uppercase tracking-wider">Best for</span>
                      <p className="mt-3 text-sm text-neutral-600 leading-relaxed">{project.bestFor}</p>
                    </div>
                  </div>

                  {/* Tech Stack */}
                  <div className="mt-6">
                    <span className="text-xs font-mono text-neutral-400 uppercase tracking-wider">Stack</span>
                    <div className="flex flex-wrap gap-2 mt-3">
                      {project.stack.map((tech) => (
                        <span
                          key={tech}
                          className="px-3 py-1 border border-neutral-300 text-sm rounded-full hover:border-accent hover:text-accent transition-colors whitespace-nowrap"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Mobile: Show GitHub link */}
                  <div className="mt-6 md:hidden">
                    <a
                      href={project.github || "https://github.com/nikslogy"}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-sm font-mono text-neutral-600 hover:text-accent transition-colors"
                    >
                      <Github className="w-4 h-4" />
                      View on GitHub
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View More */}
        <div className="mt-8 md:mt-12 flex justify-center">
          <a
            href="https://github.com/nikslogy"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-2 px-5 md:px-6 py-3 border border-neutral-900 rounded-full hover:bg-neutral-900 hover:text-white transition-all font-mono text-xs md:text-sm"
          >
            VIEW ALL ON GITHUB
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </a>
        </div>
      </div>
    </section>
  )
}
