"use client"

import { useEffect, useRef, useState } from "react"
import { ArrowUpRight, Copy, Check } from "lucide-react"

const contactMethods = [
  {
    type: "Email",
    value: "nikitpotdar13@gmail.com",
    href: "mailto:nikitpotdar13@gmail.com",
    action: "Send",
  },
  {
    type: "Phone",
    value: "+91 9518566424",
    href: "tel:+919518566424",
    action: "Call",
  },
  {
    type: "LinkedIn",
    value: "nikit-potdar",
    href: "https://linkedin.com/in/nikit-potdar",
    action: "Connect",
  },
  {
    type: "GitHub",
    value: "nikslogy",
    href: "https://github.com/nikslogy",
    action: "Follow",
  },
]

export function Contact() {
  const [isVisible, setIsVisible] = useState(false)
  const [copied, setCopied] = useState<string | null>(null)
  const [currentTime, setCurrentTime] = useState("")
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

  useEffect(() => {
    const updateTime = () => {
      const now = new Date()
      const options: Intl.DateTimeFormatOptions = {
        timeZone: "Asia/Kolkata",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      }
      setCurrentTime(now.toLocaleTimeString("en-US", options))
    }
    updateTime()
    const interval = setInterval(updateTime, 1000)
    return () => clearInterval(interval)
  }, [])

  const copyToClipboard = (text: string, type: string) => {
    navigator.clipboard.writeText(text)
    setCopied(type)
    setTimeout(() => setCopied(null), 2000)
  }

  return (
    <section id="contact" ref={sectionRef} className="py-16 md:py-32 px-4 md:px-12 lg:px-24 bg-neutral-900 text-white">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col lg:grid lg:grid-cols-2 gap-8 lg:gap-16 mb-12 md:mb-20">
          <div>
            <h2
              className="text-3xl md:text-5xl lg:text-6xl font-serif font-normal mb-4 md:mb-6 transition-all duration-1000"
              style={{
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? "translateY(0)" : "translateY(20px)",
              }}
            >
              Let&apos;s work
              <br />
              <span className="text-accent">together</span>
            </h2>
          </div>
          <div
            className="flex flex-col justify-end transition-all duration-1000 delay-200"
            style={{
              opacity: isVisible ? 1 : 0,
              transform: isVisible ? "translateY(0)" : "translateY(20px)",
            }}
          >
            <p className="text-base md:text-lg text-neutral-400 leading-relaxed mb-6 md:mb-8">
              I&apos;m always excited to collaborate on innovative projects or discuss new opportunities. Whether you
              have a project in mind or just want to connect, feel free to reach out.
            </p>
            <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse shrink-0" />
                <span className="font-mono text-sm text-neutral-400">Available for work</span>
              </div>
              <span className="hidden sm:block text-neutral-600">|</span>
              <div className="font-mono text-sm text-neutral-400">Pune, IN · {currentTime} IST</div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-neutral-800">
          {contactMethods.map((method, index) => (
            <div
              key={method.type}
              className="bg-neutral-900 p-5 md:p-8 group transition-all duration-500 hover:bg-neutral-800"
              style={{
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? "translateY(0)" : "translateY(20px)",
                transitionDelay: `${400 + index * 100}ms`,
              }}
            >
              <div className="flex items-start justify-between gap-4">
                <div className="min-w-0 flex-1">
                  <span className="font-mono text-xs text-neutral-500 uppercase tracking-wider">{method.type}</span>
                  <div className="text-lg md:text-2xl font-medium mt-2 group-hover:text-accent transition-colors break-all">
                    {method.value}
                  </div>
                </div>
                <div className="flex items-center gap-1 md:gap-2 shrink-0">
                  <button
                    onClick={() => copyToClipboard(method.value, method.type)}
                    className="p-2 rounded-full hover:bg-neutral-700 transition-colors"
                    aria-label={`Copy ${method.type}`}
                  >
                    {copied === method.type ? (
                      <Check className="w-4 h-4 text-green-500" />
                    ) : (
                      <Copy className="w-4 h-4 text-neutral-500" />
                    )}
                  </button>
                  <a
                    href={method.href}
                    target={method.type === "LinkedIn" || method.type === "GitHub" ? "_blank" : undefined}
                    rel={method.type === "LinkedIn" || method.type === "GitHub" ? "noopener noreferrer" : undefined}
                    className="flex items-center gap-1 md:gap-2 px-3 md:px-4 py-2 border border-neutral-700 rounded-full text-xs md:text-sm font-mono hover:border-accent hover:text-accent transition-colors"
                  >
                    {method.action}
                    <ArrowUpRight className="w-3 h-3" />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Location Bar */}
        <div
          className="mt-10 md:mt-16 p-5 md:p-8 border border-neutral-800 rounded-lg transition-all duration-1000 delay-800"
          style={{
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? "translateY(0)" : "translateY(20px)",
          }}
        >
          <div className="flex flex-col gap-5 md:gap-6">
            <div>
              <span className="font-mono text-xs text-neutral-500 uppercase tracking-wider">Location</span>
              <div className="text-base md:text-lg mt-1">Pune, Maharashtra, India</div>
            </div>
            <div className="flex flex-wrap gap-2 md:gap-3">
              <span className="px-3 md:px-4 py-2 bg-neutral-800 rounded-full text-xs md:text-sm font-mono">
                Open to remote
              </span>
              <span className="px-3 md:px-4 py-2 bg-neutral-800 rounded-full text-xs md:text-sm font-mono">
                Open to relocation
              </span>
              <span className="px-3 md:px-4 py-2 bg-accent/20 text-accent rounded-full text-xs md:text-sm font-mono border border-accent/30">
                Immediate availability
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
