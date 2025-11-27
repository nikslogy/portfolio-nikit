"use client"

import { useEffect, useRef, useState } from "react"

const skillMatrix = [
  {
    category: "Languages",
    skills: [
      { name: "JavaScript", level: 95 },
      { name: "TypeScript", level: 90 },
      { name: "Python", level: 85 },
      { name: "Java", level: 75 },
      { name: "SQL", level: 85 },
      { name: "C", level: 70 },
    ],
  },
  {
    category: "Frontend",
    skills: [
      { name: "React.js", level: 95 },
      { name: "Next.js 15", level: 90 },
      { name: "Tailwind CSS", level: 95 },
      { name: "HTML5/CSS3", level: 95 },
      { name: "Chart.js", level: 80 },
      { name: "Bootstrap", level: 85 },
    ],
  },
  {
    category: "Backend",
    skills: [
      { name: "Node.js", level: 90 },
      { name: "Express.js", level: 90 },
      { name: "Django", level: 80 },
      { name: "Flask", level: 85 },
      { name: "REST APIs", level: 95 },
    ],
  },
  {
    category: "Database",
    skills: [
      { name: "MongoDB", level: 90 },
      { name: "PostgreSQL", level: 85 },
      { name: "MySQL", level: 80 },
      { name: "Redis", level: 75 },
    ],
  },
  {
    category: "AI/ML",
    skills: [
      { name: "LangChain", level: 85 },
      { name: "ChromaDB", level: 80 },
      { name: "OpenAI API", level: 90 },
      { name: "Gemini API", level: 85 },
      { name: "RAG Systems", level: 85 },
    ],
  },
  {
    category: "DevOps",
    skills: [
      { name: "AWS", level: 75 },
      { name: "Docker", level: 80 },
      { name: "DigitalOcean", level: 85 },
      { name: "Vercel", level: 95 },
      { name: "Git", level: 90 },
      { name: "CI/CD", level: 80 },
    ],
  },
]

export function Skills() {
  const [isVisible, setIsVisible] = useState(false)
  const [animatedLevels, setAnimatedLevels] = useState<{ [key: string]: number }>({})
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          // Animate skill levels
          skillMatrix.forEach((category) => {
            category.skills.forEach((skill) => {
              const key = `${category.category}-${skill.name}`
              let current = 0
              const interval = setInterval(() => {
                current += 2
                if (current >= skill.level) {
                  current = skill.level
                  clearInterval(interval)
                }
                setAnimatedLevels((prev) => ({ ...prev, [key]: current }))
              }, 20)
            })
          })
        }
      },
      { threshold: 0.1 },
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section id="skills" ref={sectionRef} className="py-16 md:py-32 px-4 md:px-12 lg:px-24 bg-neutral-50">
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
            Technical Stack
          </h2>
          <p
            className="text-lg md:text-2xl text-neutral-400 font-light transition-all duration-1000 delay-200"
            style={{
              opacity: isVisible ? 1 : 0,
              transform: isVisible ? "translateY(0)" : "translateY(20px)",
            }}
          >
            Tools and technologies <span className="text-accent">I work with daily</span>
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-neutral-200">
          {skillMatrix.map((category, catIndex) => (
            <div
              key={category.category}
              className="bg-white p-6 md:p-8 transition-all duration-500"
              style={{
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? "translateY(0)" : "translateY(20px)",
                transitionDelay: `${300 + catIndex * 100}ms`,
              }}
            >
              <div className="flex items-center gap-3 mb-5 md:mb-6">
                <span className="font-mono text-xs text-neutral-400">{String(catIndex + 1).padStart(2, "0")}</span>
                <h3 className="font-mono text-sm uppercase tracking-wider text-neutral-900">{category.category}</h3>
              </div>

              <div className="space-y-3 md:space-y-4">
                {category.skills.map((skill) => {
                  const key = `${category.category}-${skill.name}`
                  const level = animatedLevels[key] || 0

                  return (
                    <div key={skill.name} className="group">
                      <div className="flex justify-between items-center mb-1.5 md:mb-2">
                        <span className="text-sm text-neutral-700 group-hover:text-accent transition-colors truncate mr-2">
                          {skill.name}
                        </span>
                        <span className="font-mono text-xs text-neutral-400 shrink-0">{level}%</span>
                      </div>
                      <div className="h-1 bg-neutral-100 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-neutral-900 group-hover:bg-accent transition-all duration-300 rounded-full"
                          style={{ width: `${level}%` }}
                        />
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          ))}
        </div>

        <div
          className="mt-10 md:mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 text-center transition-all duration-1000 delay-700"
          style={{
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? "translateY(0)" : "translateY(20px)",
          }}
        >
          <div>
            <div className="text-3xl md:text-5xl font-serif text-accent mb-1 md:mb-2">6</div>
            <div className="text-xs md:text-sm font-mono text-neutral-500 uppercase">Languages</div>
          </div>
          <div>
            <div className="text-3xl md:text-5xl font-serif text-accent mb-1 md:mb-2">12+</div>
            <div className="text-xs md:text-sm font-mono text-neutral-500 uppercase">Frameworks</div>
          </div>
          <div>
            <div className="text-3xl md:text-5xl font-serif text-accent mb-1 md:mb-2">5</div>
            <div className="text-xs md:text-sm font-mono text-neutral-500 uppercase">AI Tools</div>
          </div>
          <div>
            <div className="text-3xl md:text-5xl font-serif text-accent mb-1 md:mb-2">6</div>
            <div className="text-xs md:text-sm font-mono text-neutral-500 uppercase">Cloud Platforms</div>
          </div>
        </div>
      </div>
    </section>
  )
}
