"use client"

import { AnimatePresence, motion } from "framer-motion"
import { ChevronLeft, ChevronRight, Columns, LayoutGrid } from "lucide-react"
import { useCallback, useEffect, useMemo, useRef, useState } from "react"
import { ProjectItem } from "@/types/portfolio"
import ProjectButton from "./ProjectButton"
import ProjectCard from "./ProjectCard"
import ProjectTitleAnimate from "./ProjectTitleAnimate"

interface ProjectsProps {
  projects: ProjectItem[]
  githubUrl?: string
}

export default function Projects({ projects, githubUrl }: ProjectsProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("Semua")
  const [viewMode, setViewMode] = useState<"carousel" | "grid">("carousel")
  const [scrollProgress, setScrollProgress] = useState<number>(0)
  const [canScrollPrev, setCanScrollPrev] = useState<boolean>(false)
  const [canScrollNext, setCanScrollNext] = useState<boolean>(true)
  const trackRef = useRef<HTMLDivElement | null>(null)

  const categories = useMemo(() => {
    const unique = Array.from(
      new Set(projects.map((p) => p.category?.trim() || "Web Dev"))
    )
    return ["Semua", ...unique]
  }, [projects])

  const filteredProjects = useMemo(() => {
    if (selectedCategory === "Semua") return projects
    return projects.filter(
      (p) => (p.category?.trim() || "Web Dev") === selectedCategory
    )
  }, [projects, selectedCategory])

  const updateScrollState = useCallback(() => {
    const el = trackRef.current
    if (!el) return
    const maxScroll = el.scrollWidth - el.clientWidth
    if (maxScroll <= 4) {
      setScrollProgress(100)
      setCanScrollPrev(false)
      setCanScrollNext(false)
      return
    }
    const progress = Math.min(100, Math.max(0, (el.scrollLeft / maxScroll) * 100))
    setScrollProgress(progress)
    setCanScrollPrev(el.scrollLeft > 8)
    setCanScrollNext(el.scrollLeft < maxScroll - 8)
  }, [])

  useEffect(() => {
    if (viewMode !== "carousel") return
    const el = trackRef.current
    if (el) {
      el.scrollTo({ left: 0 })
    }
    const timer = setTimeout(updateScrollState, 80)
    window.addEventListener("resize", updateScrollState)
    return () => {
      clearTimeout(timer)
      window.removeEventListener("resize", updateScrollState)
    }
  }, [filteredProjects.length, selectedCategory, viewMode, updateScrollState])

  const scrollByStep = (direction: -1 | 1) => {
    const el = trackRef.current
    if (!el) return
    const step = Math.max(el.clientWidth * 0.72, 300)
    el.scrollBy({ left: direction * step, behavior: "smooth" })
  }

  return (
    <section
      id="projects"
      className="z-[20] mx-auto mt-20 flex w-[90%] flex-col items-center justify-center lg:max-w-[1212.8px]"
    >
      <ProjectTitleAnimate />

      <div className="mb-8 flex w-full flex-wrap items-center justify-between gap-4 lg:max-w-[1200px]">
        {categories.length > 2 ? (
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => {
              const isActive = selectedCategory === cat
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`relative rounded-full px-4 py-1.5 text-xs font-semibold transition-colors md:text-sm ${
                    isActive
                      ? "text-zinc-100 dark:text-zinc-900"
                      : "border border-foreground/20 text-foreground/70 hover:text-foreground"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="project-category-pill"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      className="absolute inset-0 -z-10 rounded-full bg-zinc-900 dark:bg-zinc-100"
                    />
                  )}
                  <span className="relative z-10">{cat}</span>
                </button>
              )
            })}
          </div>
        ) : (
          <span className="text-xs font-semibold text-foreground/60">
            {filteredProjects.length} Proyek
          </span>
        )}

        <div className="flex items-center gap-3">
          <span className="hidden text-xs font-medium text-foreground/60 sm:inline">
            {filteredProjects.length} proyek
          </span>
          <div className="inline-flex rounded-full border border-foreground/15 bg-zinc-200/70 p-1 dark:bg-zinc-800/70">
            {(
              [
                { id: "carousel", label: "Carousel", icon: Columns },
                { id: "grid", label: "Grid", icon: LayoutGrid },
              ] as const
            ).map((mode) => {
              const active = viewMode === mode.id
              const Icon = mode.icon
              return (
                <button
                  key={mode.id}
                  type="button"
                  onClick={() => setViewMode(mode.id)}
                  className={`relative inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                    active
                      ? "text-zinc-100 dark:text-zinc-900"
                      : "text-foreground/70 hover:text-foreground"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="project-view-pill"
                      transition={{ type: "spring", stiffness: 400, damping: 32 }}
                      className="absolute inset-0 -z-10 rounded-full bg-zinc-900 dark:bg-zinc-100"
                    />
                  )}
                  <Icon className="relative z-10 h-3.5 w-3.5" />
                  <span className="relative z-10">{mode.label}</span>
                </button>
              )
            })}
          </div>
        </div>
      </div>

      <div className="mb-16 w-full lg:max-w-[1200px]">
        <AnimatePresence mode="wait">
          {viewMode === "carousel" ? (
            <motion.div
              key="carousel-view"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.25 }}
              className="space-y-4"
            >
              <div
                ref={trackRef}
                onScroll={updateScrollState}
                className="flex snap-x snap-mandatory gap-5 overflow-x-auto pb-3 pt-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
              >
                <AnimatePresence mode="popLayout">
                  {filteredProjects.map((project, index) => (
                    <ProjectCard
                      key={project.id || project.slug}
                      index={index}
                      slug={project.slug}
                      category={project.category}
                      period={project.period}
                      title={project.title}
                      description={project.description}
                      image={project.image}
                      tech={project.tech}
                      repo={project.repo}
                      projectLink={project.linkProject}
                      className="w-[86%] shrink-0 snap-start sm:w-[48%] lg:w-[32.1%]"
                    />
                  ))}
                </AnimatePresence>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-1 items-center gap-3">
                  <div className="h-1.5 w-full max-w-xs overflow-hidden rounded-full bg-zinc-300/70 dark:bg-zinc-700/70">
                    <motion.div
                      className="h-full rounded-full bg-zinc-900 dark:bg-zinc-100"
                      animate={{ width: `${Math.max(12, scrollProgress)}%` }}
                      transition={{ type: "spring", stiffness: 260, damping: 28 }}
                    />
                  </div>
                  <span className="hidden text-xs text-foreground/60 sm:inline">
                    Geser horizontal atau gunakan tombol navigasi
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => scrollByStep(-1)}
                    disabled={!canScrollPrev}
                    aria-label="Proyek sebelumnya"
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-foreground/20 bg-zinc-200/70 text-foreground transition hover:bg-foreground hover:text-zinc-100 disabled:cursor-not-allowed disabled:opacity-35 dark:bg-zinc-800/70 dark:hover:text-zinc-900"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => scrollByStep(1)}
                    disabled={!canScrollNext}
                    aria-label="Proyek berikutnya"
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-foreground/20 bg-zinc-200/70 text-foreground transition hover:bg-foreground hover:text-zinc-100 disabled:cursor-not-allowed disabled:opacity-35 dark:bg-zinc-800/70 dark:hover:text-zinc-900"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="grid-view"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.25 }}
              className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
            >
              <AnimatePresence mode="popLayout">
                {filteredProjects.map((project, index) => (
                  <ProjectCard
                    key={project.id || project.slug}
                    index={index}
                    slug={project.slug}
                    category={project.category}
                    period={project.period}
                    title={project.title}
                    description={project.description}
                    image={project.image}
                    tech={project.tech}
                    repo={project.repo}
                    projectLink={project.linkProject}
                  />
                ))}
              </AnimatePresence>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <ProjectButton githubUrl={githubUrl} />
    </section>
  )
}
