"use client"

import { motion } from "framer-motion"
import { ProfileConfig } from "@/types/portfolio"
import HeroText from "./HeroText"
import ParallaxText from "./ParallaxText"
import HeroGraphic from "./HeroGraphic"
import DigitalGlobe from "../DigitalGlobe"

interface HeroProps {
  profile: ProfileConfig
}

export default function Hero({ profile }: HeroProps) {
  return (
    <motion.section
      id="hero"
      className="relative z-10 flex min-h-screen w-full flex-col items-center justify-center"
      initial="initial"
      animate="animate"
    >
      <HeroGraphic />
      <HeroText
        heroName={profile.heroName}
        heroImage={profile.heroImage}
        heroImageAlt={profile.heroImageAlt}
      />
      <div className="mt-10 w-full overflow-hidden">
        <ParallaxText direction={500} baseVelocity={-1}>
          {profile.parallaxLine1}
        </ParallaxText>
        <ParallaxText direction={-500} baseVelocity={1}>
          {profile.parallaxLine2}
        </ParallaxText>
      </div>
      <motion.div
        initial={{ opacity: 0, x: -500 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1, delay: 2 }}
        className="absolute left-0 top-[50%] hidden h-[121px] w-[350px] flex-col items-start justify-center rounded-br-full rounded-tr-full bg-zinc-800 px-5 dark:bg-zinc-100 lg:flex"
      >
        <p className="text-md font-medium text-zinc-200 dark:text-zinc-600">
          {profile.locationLine1}
        </p>
        <p className="text-md font-medium text-zinc-200 dark:text-zinc-600">
          {profile.locationLine2}
        </p>
        <p className="text-md font-medium text-zinc-200 dark:text-zinc-600">
          {profile.locationLine3}
        </p>
        <DigitalGlobe className="absolute right-3 top-[10%]" />
      </motion.div>
    </motion.section>
  )
}
