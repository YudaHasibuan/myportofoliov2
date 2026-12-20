"use client"

import { motion, useAnimation, useInView } from "framer-motion"
import { useEffect, useRef } from "react"
import { Button } from "../ui/button"
import { projectCardAnimation } from "./animationCard"
import MagneticEffect from "../providers/MagneticEffect"

interface ProjectButtonProps {
  githubUrl?: string
}

export default function ProjectButton({
  githubUrl = "https://github.com/YudaHasibuan23",
}: ProjectButtonProps) {
  const ref = useRef(null)
  const isInView = useInView(ref)

  const ctrls = useAnimation()

  useEffect(() => {
    if (isInView) {
      ctrls.start("visible")
    }
  }, [ctrls, isInView])

  if (!githubUrl) return null

  return (
    <motion.div
      ref={ref}
      animate={ctrls}
      initial="hidden"
      aria-hidden="true"
      variants={projectCardAnimation}
      className="mb-10 flex flex-col items-center justify-center gap-4"
    >
      <h2 className="text-center text-2xl font-bold md:text-3xl lg:text-5xl">
        See other projects
      </h2>
      <MagneticEffect>
        <a href={githubUrl} target="_blank" rel="noopener noreferrer">
          <Button size="lg" variant="outline">
            Load More
          </Button>
        </a>
      </MagneticEffect>
    </motion.div>
  )
}
