import type { Metadata } from "next"
import { ArrowLeft, Calendar, CheckCircle2, Github, Globe, User } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import ThemeSwitcher from "@/components/ThemeSwitcher"
import { Button } from "@/components/ui/button"
import { getProjectBySlug } from "@/lib/portfolioRepository"

export const dynamic = "force-dynamic"

export async function generateMetadata({
  params,
}: {
  params: { slug: string }
}): Promise<Metadata> {
  const { project } = await getProjectBySlug(params.slug)
  if (!project) {
    return { title: "Proyek Tidak Ditemukan" }
  }

  return {
    title: project.title,
    description: project.description,
    openGraph: {
      title: project.title,
      description: project.description,
      images: project.image ? [{ url: project.image }] : undefined,
    },
  }
}

export default async function ProjectDetailPage({
  params,
}: {
  params: { slug: string }
}) {
  const { project, portfolio } = await getProjectBySlug(params.slug)

  if (!project) {
    notFound()
  }

  return (
    <div className="min-h-screen bg-zinc-50 px-4 py-8 text-zinc-900 dark:bg-neutral-900 dark:text-zinc-100 sm:px-8">
      <div className="mx-auto max-w-4xl space-y-8">
        <header className="flex flex-wrap items-center justify-between gap-4">
          <Link href="/#projects">
            <Button variant="outline" size="sm" className="gap-2">
              <ArrowLeft className="h-4 w-4" />
              Kembali ke Proyek
            </Button>
          </Link>
          <div className="flex items-center gap-3">
            <span className="text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
              {portfolio.profile.brandName}
            </span>
            <ThemeSwitcher />
          </div>
        </header>

        <article className="space-y-8">
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
              {project.category && (
                <span className="rounded-full bg-zinc-900 px-3 py-1 text-white dark:bg-zinc-100 dark:text-zinc-900">
                  {project.category}
                </span>
              )}
              {project.period && (
                <span className="inline-flex items-center gap-1 rounded-full border border-foreground/20 px-3 py-1 text-foreground/75">
                  <Calendar className="h-3.5 w-3.5" />
                  {project.period}
                </span>
              )}
              {project.role && (
                <span className="inline-flex items-center gap-1 rounded-full border border-foreground/20 px-3 py-1 text-foreground/75">
                  <User className="h-3.5 w-3.5" />
                  {project.role}
                </span>
              )}
            </div>

            <h1 className="text-3xl font-extrabold tracking-tight sm:text-5xl">
              {project.title}
            </h1>

            <p className="text-base leading-relaxed text-zinc-600 dark:text-zinc-300 sm:text-lg">
              {project.description}
            </p>

            <div className="flex flex-wrap gap-2 pt-1">
              {project.tech.map((t, index) => (
                <span
                  key={index}
                  className="rounded-lg bg-zinc-200 px-3 py-1 text-xs font-semibold dark:bg-zinc-800"
                >
                  {t}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              {project.linkProject && (
                <a
                  href={project.linkProject}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Button className="gap-2">
                    <Globe className="h-4 w-4" />
                    Buka Live Demo
                  </Button>
                </a>
              )}
              {project.repo && (
                <a
                  href={project.repo}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Button variant="outline" className="gap-2">
                    <Github className="h-4 w-4" />
                    Source Code
                  </Button>
                </a>
              )}
            </div>
          </div>

          <div className="overflow-hidden rounded-3xl border border-foreground/15 bg-zinc-200 dark:bg-zinc-800">
            <Image
              src={project.image || "/images/project-1.png"}
              alt={project.title}
              width={1200}
              height={720}
              priority
              className="h-auto w-full object-cover"
            />
          </div>

          {project.caseStudy && (
            <section className="space-y-3 rounded-2xl border border-foreground/15 bg-white p-6 dark:bg-zinc-950">
              <h2 className="text-xl font-bold">Studi Kasus &amp; Latar Belakang</h2>
              <div className="space-y-3 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300 sm:text-base">
                {project.caseStudy.split("\n").map((line, i) =>
                  line.trim() ? <p key={i}>{line}</p> : null
                )}
              </div>
            </section>
          )}

          {project.highlights.length > 0 && (
            <section className="space-y-3 rounded-2xl border border-foreground/15 bg-white p-6 dark:bg-zinc-950">
              <h2 className="text-xl font-bold">Fitur Utama &amp; Highlight</h2>
              <ul className="space-y-2.5">
                {project.highlights.map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 text-sm text-zinc-700 dark:text-zinc-300 sm:text-base"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {project.gallery.length > 0 && (
            <section className="space-y-4">
              <h2 className="text-xl font-bold">Galeri Screenshot</h2>
              <div className="grid gap-4 sm:grid-cols-2">
                {project.gallery.map((imgUrl, idx) => (
                  <div
                    key={idx}
                    className="overflow-hidden rounded-2xl border border-foreground/15 bg-zinc-200 dark:bg-zinc-800"
                  >
                    <Image
                      src={imgUrl}
                      alt={`${project.title} screenshot ${idx + 1}`}
                      width={900}
                      height={600}
                      className="h-auto w-full object-cover"
                    />
                  </div>
                ))}
              </div>
            </section>
          )}
        </article>
      </div>
    </div>
  )
}

