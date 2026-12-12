import { Header } from "@/components/Header"
import { Hero } from "@/components/sections/Hero"
import { Work } from "@/components/sections/Work"
import { About } from "@/components/sections/About"
import { Footer } from "@/components/Footer"

export default function Home() {
  return (
    <>
      <Header />
      <main id="top">
        <Hero />
        <Work />
        <About />
      </main>
      <Footer />
    </>
  )
}
