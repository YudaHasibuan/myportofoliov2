import { ArrowUpRight, GithubIcon, LinkIcon } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

import { motion, useAnimation, useInView } from "framer-motion"
import { useEffect, useRef } from "react"
import {
  projectCardAnimation,
  projectCardDescriptionAnimation,
  projectCardImageAnimation,
  projectCardLinksAnimation,
  projectCardTechAnimation,
  projectCardTitleAnimation,
} from "./animationCard"

interface ProjectCardProps {
  slug: string
  category?: string
  title: string
  description: string
  image: string
  tech: string[]
  repo: string
  projectLink: string
}

export default function ProjectCard({
  slug,
  category,
  title,
  description,
  image,
  tech,
  repo,
  projectLink,
}: ProjectCardProps) {
  const ref = useRef(null)
  const isInView = useInView(ref)
  const ctrls = useAnimation()

  useEffect(() => {
    if (isInView) {
      ctrls.start("visible")
    }
  }, [ctrls, isInView])

  return (
    <motion.div
      ref={ref}
      animate={ctrls}
      initial="hidden"
      variants={projectCardAnimation}
      className="relative z-10 h-[550px] w-full items-stretch justify-center overflow-hidden rounded-3xl border border-foreground/20 bg-zinc-200 dark:bg-zinc-800"
    >
      <motion.div
        ref={ref}
        animate={ctrls}
        initial="hidden"
        variants={projectCardImageAnimation}
        aria-hidden="true"
      >
        <Image
          width={1000}
          height={600}
          src={image}
          alt={title}
          className="absolute -bottom-2 right-0 w-[85%] object-contain md:w-[60%] lg:max-w-[55%]"
        />
      </motion.div>
      <motion.div
        ref={ref}
        animate={ctrls}
        initial="hidden"
        variants={projectCardLinksAnimation}
        className="absolute left-0 top-0 ml-8 mt-6 flex flex-wrap items-center justify-start gap-3 lg:ml-14 lg:mt-10"
      >
        {repo && (
          <Link
            href={repo}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-foreground p-2 transition-all duration-300 ease-in-out hover:bg-foreground/50"
            aria-label="Open Github Repo"
          >
            <GithubIcon className="h-6 w-6 text-zinc-100 dark:text-zinc-800 md:h-8 md:w-8 lg:h-10 lg:w-10" />
          </Link>
        )}
        {projectLink && (
          <Link
            href={projectLink}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-foreground p-2 transition-all duration-300 ease-in-out hover:bg-foreground/50"
            aria-label="Open Live Demo"
          >
            <LinkIcon className="h-6 w-6 text-zinc-100 dark:text-zinc-800 md:h-8 md:w-8 lg:h-10 lg:w-10" />
          </Link>
        )}
        {category && (
          <span className="rounded-full border border-foreground/20 bg-zinc-50/80 px-3 py-1 text-xs font-semibold text-foreground dark:bg-zinc-900/70">
            {category}
          </span>
        )}
      </motion.div>

      <div className="absolute left-10 top-28 mb-10 ml-0 text-foreground lg:top-44 lg:mb-14 lg:ml-4">
        <h3 className="max-w-[90%] text-4xl font-bold leading-none text-foreground md:text-4xl md:leading-none lg:max-w-[450px] lg:text-5xl lg:leading-none">
          <Link href={`/projects/${slug}`} className="hover:underline">
            <motion.span
              ref={ref}
              animate={ctrls}
              initial="hidden"
              variants={projectCardTitleAnimation}
            >
              {title}
            </motion.span>
          </Link>
        </h3>
        <p className="mt-4 w-[90%] max-w-[454px] text-xs font-semibold text-foreground/60">
          <motion.span
            ref={ref}
            animate={ctrls}
            initial="hidden"
            variants={projectCardDescriptionAnimation}
          >
            {description}
          </motion.span>
        </p>
        <motion.div
          ref={ref}
          animate={ctrls}
          initial="hidden"
          variants={projectCardTechAnimation}
          className="mt-6 flex flex-wrap gap-3"
        >
          {tech.map((t, index) => (
            <p
              key={index}
              className="text-xs font-semibold text-foreground/50 md:text-sm"
            >
              {t}
            </p>
          ))}
        </motion.div>

        <div className="mt-5">
          <Link
            href={`/projects/${slug}`}
            className="inline-flex items-center gap-1.5 rounded-full bg-foreground px-4 py-1.5 text-xs font-semibold text-zinc-100 transition hover:opacity-80 dark:text-zinc-900"
          >
            <span>Lihat Studi Kasus</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </motion.div>
  )
}
