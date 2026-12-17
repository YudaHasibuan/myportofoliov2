"use client"

import About from "@/components/about/About"
import Contact from "@/components/contact/Contact"
import Hero from "@/components/hero/Hero"
import Nav from "@/components/navbar/Nav"
import Preload from "@/components/preload/Preload"
import Projects from "@/components/projects/Projects"
import { PortfolioData } from "@/types/portfolio"
import { AnimatePresence } from "framer-motion"
import { useEffect, useState } from "react"

interface PortfolioClientProps {
  data: PortfolioData
}

export default function PortfolioClient({ data }: PortfolioClientProps) {
  const [loadingPreloader, setLoadingPreloader] = useState<boolean>(true)
  const [endedLoading, setEndedLoading] = useState<boolean>(false)

  useEffect(() => {
    const body = document.querySelector("body")

    if (loadingPreloader) {
      body?.classList.add("overflow-hidden")
      const endTimer = setTimeout(() => {
        setEndedLoading(true)
      }, 3000)
      const hideTimer = setTimeout(() => {
        setLoadingPreloader(false)
      }, 4000)
      return () => {
        clearTimeout(endTimer)
        clearTimeout(hideTimer)
      }
    } else {
      body?.classList.remove("overflow-hidden")
    }
  }, [loadingPreloader])

  if (loadingPreloader) {
    return (
      <AnimatePresence mode="wait" initial={true}>
        {loadingPreloader && <Preload endedLoading={endedLoading} />}
      </AnimatePresence>
    )
  }

  return (
    <>
      <Nav brandName={data.profile.brandName} />
      <main data-scroll-container className="flex flex-col items-center">
        <Hero profile={data.profile} />
        <About about={data.about} />
        <Projects projects={data.projects} />
        <Contact />
      </main>
    </>
  )
}

