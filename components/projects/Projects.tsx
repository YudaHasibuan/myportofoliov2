"use client"

import { useMemo, useState } from "react"
import { ProjectItem } from "@/types/portfolio"
import ProjectCard from "./ProjectCard"
import ProjectTitleAnimate from "./ProjectTitleAnimate"
import ProjectButton from "./ProjectButton"

interface ProjectsProps {
  projects: ProjectItem[]
  githubUrl?: string
}

export default function Projects({ projects, githubUrl }: ProjectsProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("Semua")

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

  return (
    <section
      id="projects"
      className="z-[20] mx-auto mt-24 flex w-[90%] flex-col items-center justify-center lg:max-w-[1212.8px]"
    >
      <ProjectTitleAnimate />

      {categories.length > 2 && (
        <div className="mb-8 flex w-[90%] flex-wrap gap-2 lg:max-w-[1200px]">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`rounded-full px-4 py-1.5 text-xs font-semibold transition md:text-sm ${
                selectedCategory === cat
                  ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900"
                  : "border border-foreground/20 text-foreground/70 hover:text-foreground"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      )}

      <div className="mb-24 grid w-[90%] grid-cols-1 gap-x-6 gap-y-6 lg:max-w-[1200px] lg:grid-cols-1">
        {filteredProjects.map((project, index) => (
          <ProjectCard
            key={project.id || index}
            slug={project.slug}
            category={project.category}
            title={project.title}
            description={project.description}
            image={project.image}
            tech={project.tech}
            repo={project.repo}
            projectLink={project.linkProject}
          />
        ))}
      </div>
      <ProjectButton githubUrl={githubUrl} />
    </section>
  )
}
