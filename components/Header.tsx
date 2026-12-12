"use client"

import { ArrowUpRight, MoonStar, Sun } from "lucide-react"
import { useTheme } from "next-themes"
import { useEffect, useRef, useState } from "react"

export function Header() {
  const { resolvedTheme, setTheme } = useTheme()
  const marker = useRef<HTMLDivElement>(null)
  const [compact, setCompact] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      setCompact(!entry.isIntersecting)
    })
    observer.observe(marker.current!)
    return () => observer.disconnect()
  }, [])

  return (
    <>
      <div ref={marker} className="absolute top-0 h-12 w-px" />
      <a href="#work" className="skip-link">
        Skip to work
      </a>
      <header className="masthead" data-compact={compact}>
        <nav className="nav-inner" aria-label="Main">
          <a
            className="signature"
            href="#top"
            aria-label="Rayen Fassatoui, home"
          >
            <span lang="ar" dir="rtl">
              ريّان
            </span>
          </a>
          <div className="nav-pages">
            <a href="#work">Work</a>
            <a href="#about">About</a>
            <a
              className="resume-link"
              href="/resume.pdf"
              target="_blank"
              rel="noreferrer"
            >
              Résumé <ArrowUpRight size={16} />
            </a>
          </div>
          <div className="nav-actions">
            <button
              type="button"
              aria-label="Toggle day and night"
              title="Toggle day and night (D)"
              aria-keyshortcuts="D"
              className="theme-switch"
              onClick={() =>
                setTheme(resolvedTheme === "dark" ? "light" : "dark")
              }
            >
              <MoonStar className="day-icon" size={21} />
              <Sun className="night-icon" size={23} />
            </button>
            <a href="#contact" className="talk-link">
              Let’s talk <ArrowUpRight size={17} />
            </a>
          </div>
        </nav>
      </header>
    </>
  )
}
