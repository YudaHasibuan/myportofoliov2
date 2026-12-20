"use client"

import About from "@/components/about/About"
import Contact from "@/components/contact/Contact"
import Experience from "@/components/experience/Experience"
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
  const [loadingPreloader, setLoadingPreloader] = useState<boolean>(
    data.widgets.showPreloader
  )
  const [endedLoading, setEndedLoading] = useState<boolean>(false)

  useEffect(() => {
    const body = document.querySelector("body")

    if (!data.widgets.showPreloader) {
      setLoadingPreloader(false)
      body?.classList.remove("overflow-hidden")
      return
    }

    if (
      typeof window !== "undefined" &&
      sessionStorage.getItem("porto_preloaded") === "1"
    ) {
      setLoadingPreloader(false)
      body?.classList.remove("overflow-hidden")
      return
    }

    if (loadingPreloader) {
      body?.classList.add("overflow-hidden")
      const endTimer = setTimeout(() => {
        setEndedLoading(true)
      }, 1700)
      const hideTimer = setTimeout(() => {
        setLoadingPreloader(false)
        if (typeof window !== "undefined") {
          sessionStorage.setItem("porto_preloaded", "1")
        }
      }, 2200)
      return () => {
        clearTimeout(endTimer)
        clearTimeout(hideTimer)
      }
    } else {
      body?.classList.remove("overflow-hidden")
    }
  }, [data.widgets.showPreloader, loadingPreloader])

  return (
    <>
      <AnimatePresence mode="wait" initial={true}>
        {loadingPreloader && <Preload endedLoading={endedLoading} />}
      </AnimatePresence>
      <Nav
        brandName={data.profile.brandName}
        socials={data.socials}
        cvUrl={data.profile.cvUrl}
        cvLabel={data.profile.cvLabel}
      />
      <main data-scroll-container className="flex flex-col items-center">
        <Hero profile={data.profile} />
        <About
          about={data.about}
          socials={data.socials}
          widgets={data.widgets}
          cvUrl={data.profile.cvUrl}
          cvLabel={data.profile.cvLabel}
        />
        <Experience experiences={data.experiences} />
        <Projects
          projects={data.projects}
          githubUrl={data.socials.githubUrl}
        />
        <Contact socials={data.socials} />
      </main>
    </>
  )
}
