"use client"

import { useState } from "react"
import Image from "next/image"
import { ArrowLeft, ArrowRight, ArrowUpRight, ChevronDown } from "lucide-react"
import { DATA } from "@/data/resume"
import { Rosette } from "@/components/Rosette"
import styles from "./Work.module.css"

const { projects } = DATA
const number = (n: number) => String(n).padStart(2, "0")

export function Work() {
  const [index, setIndex] = useState(0)
  const project = projects[index]

  function step(direction: number) {
    setIndex((i) => (i + direction + projects.length) % projects.length)
  }

  return (
    <section
      id="work"
      className={`section-wrap ${styles.work}`}
      aria-labelledby="work-title"
    >
      <div className={styles.heading}>
        <h2 id="work-title" className="display-title">
          Selected <em>work</em>
        </h2>
        <div className={styles.controls}>
          <span className="small-type">
            {number(index + 1)} / {number(projects.length)}
          </span>
          <button
            type="button"
            aria-label="Previous project"
            className="circle"
            onClick={() => step(-1)}
          >
            <ArrowLeft size={19} />
          </button>
          <button
            type="button"
            aria-label="Next project"
            className="circle"
            onClick={() => step(1)}
          >
            <ArrowRight size={19} />
          </button>
        </div>
      </div>
      <div className={styles.spread}>
        <div className={styles.index} role="group" aria-label="Project index">
          {projects.map((item, i) => (
            <button
              key={item.title}
              type="button"
              onClick={() => setIndex(i)}
              aria-pressed={i === index}
              aria-controls="project"
            >
              <span className="small-type">{number(i + 1)}</span>
              {item.title}
              {i === index && <Rosette />}
            </button>
          ))}
        </div>
        <div className={styles.picker}>
          <select
            aria-label="Choose project"
            value={index}
            onChange={(event) => setIndex(Number(event.target.value))}
          >
            {projects.map((item, i) => (
              <option key={item.title} value={i}>
                {item.title}
              </option>
            ))}
          </select>
          <ChevronDown size={22} />
        </div>
        <article
          id="project"
          className={styles.project}
          aria-live="polite"
          aria-atomic="true"
        >
          <div key={project.title} className={styles.sheet}>
            <h3 className="sr-only">{project.title}</h3>
            <a
              className={styles.preview}
              href={project.href}
              target="_blank"
              rel="noreferrer"
            >
              <Image
                width={1900}
                height={930}
                sizes="(max-width: 760px) 92vw, (max-width: 1550px) 54vw, 860px"
                src={project.image}
                alt={`Visit ${project.title}`}
              />
            </a>
            <p className={styles.description}>{project.description}</p>
            <p className={styles.stack}>{project.technologies.join("  ·  ")}</p>
            <div className="flex gap-7">
              {project.links.map((link) => (
                <a
                  key={link.type}
                  className="text-link"
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                >
                  {link.type === "Website" ? "Visit site" : link.type}{" "}
                  <ArrowUpRight size={17} />
                </a>
              ))}
            </div>
          </div>
        </article>
      </div>
    </section>
  )
}
