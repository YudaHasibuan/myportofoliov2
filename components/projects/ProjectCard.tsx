"use client"

import { motion } from "framer-motion"
import { ArrowUpRight, ExternalLink, GithubIcon } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

interface ProjectCardProps {
  slug: string
  category?: string
  period?: string
  title: string
  description: string
  image: string
  tech: string[]
  repo: string
  projectLink: string
  index?: number
  className?: string
}

export default function ProjectCard({
  slug,
  category,
  period,
  title,
  description,
  image,
  tech,
  repo,
  projectLink,
  index = 0,
  className = "",
}: ProjectCardProps) {
  const visibleTech = tech.slice(0, 4)
  const extraTechCount = tech.length - visibleTech.length

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 20, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{
        duration: 0.35,
        delay: Math.min(index * 0.04, 0.24),
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={{ y: -6 }}
      className={`group flex flex-col justify-between rounded-2xl border border-foreground/15 bg-zinc-200/75 p-4 transition-colors duration-300 hover:border-foreground/30 dark:bg-zinc-800/80 ${className}`}
    >
      <div>
        <Link
          href={`/projects/${slug}`}
          className="relative block aspect-[16/10] w-full overflow-hidden rounded-xl border border-foreground/10 bg-zinc-300/60 dark:bg-zinc-900/60"
        >
          <Image
            src={image || "/images/project-1.png"}
            alt={title}
            fill
            sizes="(max-width: 640px) 88vw, (max-width: 1024px) 48vw, 32vw"
            className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
          />
          <div className="pointer-events-none absolute inset-x-0 top-0 flex items-center justify-between gap-2 p-2.5">
            {category && (
              <span className="rounded-full bg-zinc-950/75 px-2.5 py-0.5 text-[11px] font-semibold text-zinc-100 backdrop-blur-md">
                {category}
              </span>
            )}
            {period && (
              <span className="rounded-md bg-zinc-950/70 px-2 py-0.5 font-mono text-[11px] font-medium text-zinc-200 backdrop-blur-md">
                {period}
              </span>
            )}
          </div>
        </Link>

        <div className="mt-4 space-y-2">
          <h3 className="line-clamp-1 text-lg font-bold leading-snug text-foreground">
            <Link href={`/projects/${slug}`} className="hover:underline">
              {title}
            </Link>
          </h3>

          <p className="line-clamp-2 min-h-[2.5rem] text-xs leading-relaxed text-foreground/70">
            {description}
          </p>

          <div className="flex flex-wrap gap-1.5 pt-1">
            {visibleTech.map((t, i) => (
              <span
                key={i}
                className="rounded-md border border-foreground/15 bg-zinc-50/70 px-2 py-0.5 text-[11px] font-medium text-foreground/80 dark:bg-zinc-900/60"
              >
                {t}
              </span>
            ))}
            {extraTechCount > 0 && (
              <span className="rounded-md border border-foreground/10 px-2 py-0.5 text-[11px] font-medium text-foreground/60">
                +{extraTechCount}
              </span>
            )}
          </div>
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between gap-2 border-t border-foreground/10 pt-3">
        <div className="flex items-center gap-2">
          {repo && (
            <Link
              href={repo}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`GitHub repository ${title}`}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-foreground/15 bg-zinc-50/80 text-foreground transition hover:bg-foreground hover:text-zinc-100 dark:bg-zinc-900/70 dark:hover:text-zinc-900"
            >
              <GithubIcon className="h-4 w-4" />
            </Link>
          )}
          {projectLink && (
            <Link
              href={projectLink}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Live demo ${title}`}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-foreground/15 bg-zinc-50/80 text-foreground transition hover:bg-foreground hover:text-zinc-100 dark:bg-zinc-900/70 dark:hover:text-zinc-900"
            >
              <ExternalLink className="h-4 w-4" />
            </Link>
          )}
        </div>

        <Link
          href={`/projects/${slug}`}
          className="inline-flex h-9 items-center gap-1.5 rounded-full bg-foreground px-3.5 text-xs font-semibold text-zinc-100 transition hover:opacity-85 dark:text-zinc-900"
        >
          <span>Studi Kasus</span>
          <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </Link>
      </div>
    </motion.article>
  )
}
