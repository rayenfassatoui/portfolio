"use client"

import Image from "next/image"
import { ArrowDownToLine, ArrowUpRight } from "lucide-react"
import { Tabs } from "radix-ui"
import { DATA } from "@/data/resume"
import { Experience } from "./Experience"
import { Skills } from "./Skills"
import { Education } from "./Education"
import { Certifications } from "./Certifications"

const chapters = { Experience, Skills, Education, Certifications }

function StudioStamp() {
  return (
    <div className="stamp">
      <div className="stamp-paper">
        <Image
          src="/prints/tunis.webp"
          width={880}
          height={1173}
          sizes="(max-width: 760px) 63vw, 370px"
          alt="An illustrated desk by an open window overlooking Tunis, with jasmine and a glass of mint tea"
        />
        <div aria-hidden="true">
          <span>Tunisie</span>
          <span lang="ar">تونس</span>
        </div>
      </div>
      <svg
        className="postmark"
        aria-hidden="true"
        viewBox="0 0 224 132"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      >
        <circle cx="158" cy="66" r="62" />
        <circle cx="158" cy="66" r="57" strokeDasharray="1 3" />
        <circle cx="158" cy="66" r="39" strokeWidth="1" />
        <path id="postmark-top" d="M111 66a47 47 0 0 1 94 0" stroke="none" />
        <path
          id="postmark-bottom"
          d="M106 66a52 52 0 0 0 104 0"
          stroke="none"
        />
        <g
          fill="currentColor"
          stroke="none"
          textAnchor="middle"
          letterSpacing="3"
          fontSize="11"
          fontWeight="700"
        >
          <text>
            <textPath href="#postmark-top" startOffset="50%">
              MONTFLEURY
            </textPath>
          </text>
          <text>
            <textPath href="#postmark-bottom" startOffset="50%">
              TUNIS
            </textPath>
          </text>
          <text x="158" y="77" lang="ar" fontSize="34" letterSpacing="0">
            تونس
          </text>
        </g>
        {[44, 56, 68, 80, 92].map((y) => (
          <path key={y} d={`M2 ${y}c32-24 56 24 92 0`} />
        ))}
      </svg>
    </div>
  )
}

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="section-wrap">
      <div className="about-spread">
        <StudioStamp />
        <div className="bio">
          <h2 id="about-title" className="display-title">
            <em lang="aeb-Latn">Aslema,</em>
            <br />
            I’m Rayen.
          </h2>
          <p>
            I’m a full-stack AI engineer based in{" "}
            <a href={DATA.locationLink} target="_blank" rel="noreferrer">
              Montfleury, Tunis
            </a>
            . I build search tools, from the interface people type into to the
            models and databases that find an answer.
          </p>
          <p>
            At Capgemini Engineering, I help recruiters find people whose skills
            match a role, even when their résumés use different words. I’ve
            also built a tool for the other side of the interview table:
            Entretien AI lets candidates rehearse and get feedback.
          </p>
          <div className="bio-links">
            <a
              className="text-link"
              href="/resume.pdf"
              download="Rayen_Fassatoui_Resume.pdf"
            >
              Résumé <ArrowDownToLine size={16} />
            </a>
            {Object.values(DATA.contact.social).map(({ name, url }) => (
              <a
                className="text-link"
                key={name}
                href={url}
                target="_blank"
                rel="noreferrer"
              >
                {name} <ArrowUpRight size={16} />
              </a>
            ))}
          </div>
        </div>
      </div>
      <Tabs.Root defaultValue="Experience" className="history">
        <Tabs.List aria-label="Background" className="history-tabs">
          {Object.keys(chapters).map((title) => (
            <Tabs.Trigger key={title} value={title}>
              {title}
            </Tabs.Trigger>
          ))}
        </Tabs.List>
        {Object.entries(chapters).map(([title, Chapter]) => (
          <Tabs.Content key={title} value={title} className="history-page">
            <Chapter />
          </Tabs.Content>
        ))}
      </Tabs.Root>
    </section>
  )
}
