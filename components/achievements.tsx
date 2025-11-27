"use client"

import { useEffect, useRef, useState } from "react"

const achievements = [
  {
    id: "01",
    category: "IMPACT",
    title: "Cultural Heritage Documentation",
    metric: "1000s+",
    metricLabel: "researchers reached",
    description: "Built platforms documenting India's cultural heritage for FLAME University",
  },
  {
    id: "02",
    category: "RECOGNITION",
    title: "COVID-19 Community App",
    metric: "Featured",
    metricLabel: "KMS News",
    description: "Created 'Claps: For Karad' app helping local businesses during pandemic",
  },
  {
    id: "03",
    category: "PROJECT",
    title: "Agricultural E-commerce",
    metric: "Live",
    metricLabel: "Platform",
    description: "Built Bhatsheti Agro platform, recognized by Dr. Vishwajeet Kadam",
  },
  {
    id: "04",
    category: "PUBLICATION",
    title: "Virtual World and AI",
    metric: "Published",
    metricLabel: "College Magazine",
    description: "Authored article exploring technology's intersection with society",
  },
]

const certifications = [{ name: "ChatGPT and AI Training", provider: "Excelr", hours: "30" }]

export function Achievements() {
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

  return (
    <section ref={sectionRef} className="py-16 md:py-32 px-4 md:px-12 lg:px-24">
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
            Recognition
          </h2>
          <p
            className="text-lg md:text-2xl text-neutral-400 font-light transition-all duration-1000 delay-200"
            style={{
              opacity: isVisible ? 1 : 0,
              transform: isVisible ? "translateY(0)" : "translateY(20px)",
            }}
          >
            Impact beyond <span className="text-accent">lines of code</span>
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-neutral-200 mb-10 md:mb-16">
          {achievements.map((achievement, index) => (
            <div
              key={achievement.id}
              className="bg-white p-5 md:p-8 group hover:bg-neutral-50 transition-all duration-500"
              style={{
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? "translateY(0)" : "translateY(20px)",
                transitionDelay: `${300 + index * 100}ms`,
              }}
            >
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-4 md:mb-6">
                <div className="min-w-0">
                  <span className="font-mono text-xs text-neutral-400 uppercase tracking-wider">
                    {achievement.category}
                  </span>
                  <h3 className="text-lg md:text-xl font-medium mt-1 md:mt-2 group-hover:text-accent transition-colors">
                    {achievement.title}
                  </h3>
                </div>
                <div className="sm:text-right shrink-0">
                  <div className="text-xl md:text-3xl font-serif text-accent">{achievement.metric}</div>
                  <div className="text-xs font-mono text-neutral-400 uppercase">{achievement.metricLabel}</div>
                </div>
              </div>
              <p className="text-neutral-600 text-sm leading-relaxed border-l-2 border-neutral-200 pl-4 group-hover:border-accent transition-colors">
                {achievement.description}
              </p>
            </div>
          ))}
        </div>

        {/* Certifications */}
        <div
          className="transition-all duration-1000 delay-700"
          style={{
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? "translateY(0)" : "translateY(20px)",
          }}
        >
          <h3 className="font-mono text-sm uppercase tracking-wider text-neutral-400 mb-4 md:mb-6">Certifications</h3>
          <div className="flex flex-wrap gap-3 md:gap-4">
            {certifications.map((cert) => (
              <div
                key={cert.name}
                className="flex items-center gap-3 md:gap-4 px-4 md:px-6 py-3 md:py-4 border border-neutral-200 rounded-lg hover:border-accent transition-colors group w-full sm:w-auto"
              >
                <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-accent/10 flex items-center justify-center shrink-0">
                  <span className="font-mono text-accent text-xs md:text-sm">{cert.hours}h</span>
                </div>
                <div className="min-w-0">
                  <div className="font-medium text-sm md:text-base group-hover:text-accent transition-colors truncate">
                    {cert.name}
                  </div>
                  <div className="text-xs md:text-sm text-neutral-500">{cert.provider}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
