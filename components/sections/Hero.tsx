"use client"

import Image from "next/image"
import { AnimatePresence, motion, useReducedMotion } from "framer-motion"
import { ArrowDown, ArrowLeft, ArrowRight } from "lucide-react"
import { useTheme } from "next-themes"
import { useEffect, useState } from "react"
import { DATA } from "@/data/resume"
import { Rosette } from "@/components/Rosette"
import styles from "./Hero.module.css"

const scenes = [
  { print: "sidi-bou-said", name: "Sidi Bou Saïd", arabic: "سيدي بو سعيد" },
  { print: "el-jem", name: "El Jem", arabic: "الجمّ" },
  { print: "douz", name: "Douz", arabic: "دوز" },
]

const tunis = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Africa/Tunis",
  timeStyle: "medium",
})

function TunisTime() {
  const [time, setTime] = useState(() => tunis.format())

  useEffect(() => {
    const clock = setInterval(() => setTime(tunis.format()), 1000)
    return () => clearInterval(clock)
  }, [])

  return <time suppressHydrationWarning>{time}</time>
}

function Sky({ showBirds }: { showBirds: boolean }) {
  const { resolvedTheme, setTheme } = useTheme()
  return (
    <div className={styles.sky}>
      <button
        type="button"
        className={styles.sun}
        onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
        aria-label="Change the light in Tunisia"
        title="Change the light"
      />
      {showBirds && (
        <svg className={styles.birds} aria-hidden="true" viewBox="0 0 300 245">
          <defs>
            <path
              id="gull"
              d="M0 8Q6 -1 17 5Q26 -3 38 3Q26 2 19 10L16 10Q9 4 0 8"
              fill="currentColor"
            />
          </defs>
          <use href="#gull" transform="translate(187 23) rotate(-12)" />
          <use href="#gull" transform="translate(242 58) rotate(8) scale(.7)" />
          <use
            href="#gull"
            transform="translate(252 109) rotate(-8) scale(.83)"
          />
          <use
            href="#gull"
            transform="translate(205 204) rotate(4) scale(.8)"
          />
          <use
            href="#gull"
            transform="translate(23 195) rotate(-14) scale(.72)"
          />
        </svg>
      )}
    </div>
  )
}

export function Hero() {
  const [index, setIndex] = useState(0)
  const reducedMotion = useReducedMotion()
  const scene = scenes[index]

  function turn(direction: number) {
    setIndex((i) => (i + direction + scenes.length) % scenes.length)
  }

  return (
    <section className={styles.hero} aria-labelledby="name">
      <div className={styles.panorama}>
        <AnimatePresence initial={false}>
          <motion.div
            className={styles.landscape}
            key={scene.print}
            onPanEnd={(_, { offset }) => {
              if (Math.abs(offset.x) > Math.max(48, Math.abs(offset.y) * 1.5)) {
                turn(offset.x < 0 ? 1 : -1)
              }
            }}
            initial={{ opacity: 0, y: reducedMotion ? 0 : 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{
              duration: reducedMotion ? 0 : 0.65,
              ease: [0.2, 0.7, 0.2, 1],
            }}
          >
            <Image
              fill
              unoptimized
              preload
              alt=""
              src={`/prints/${scene.print}.webp`}
            />
            <Image
              fill
              unoptimized
              loading="eager"
              alt=""
              src={`/prints/${scene.print}-night.webp`}
              className={styles.night}
            />
          </motion.div>
        </AnimatePresence>
        <Sky showBirds={scene.print !== "douz"} />
      </div>

      <div className={styles.intro}>
        <div className={`${styles.location} small-type`}>
          <Rosette />
          {DATA.location}
          <span />
          <TunisTime />
        </div>
        <h1 id="name" className={styles.name}>
          Rayen
          <br />
          Fassatoui<span>.</span>
        </h1>
        <p className={styles.role}>
          Full-stack developer <em>&amp;</em> AI engineer
        </p>
        <a className={styles.explore} href="#work">
          View my work <ArrowDown size={18} />
        </a>
      </div>

      <div
        className={styles.caption}
        role="group"
        aria-label="Postcards from Tunisia"
      >
        <button
          type="button"
          aria-label="Previous postcard"
          onClick={() => turn(-1)}
        >
          <ArrowLeft size={19} />
        </button>
        <button
          type="button"
          aria-label="Next postcard"
          onClick={() => turn(1)}
        >
          <ArrowRight size={19} />
        </button>
        <div aria-live="polite" aria-atomic="true">
          <p key={index}>
            <span className="sr-only">
              Postcard {index + 1} of {scenes.length}:{" "}
            </span>
            {scene.name}
            <span lang="ar" dir="rtl">
              {scene.arabic}
            </span>
          </p>
        </div>
      </div>
    </section>
  )
}
