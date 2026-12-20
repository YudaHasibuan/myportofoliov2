"use client"

import { motion } from "framer-motion"
import { Award, Briefcase, GraduationCap, MapPin } from "lucide-react"
import { useMemo, useState } from "react"
import { ExperienceCategory, ExperienceItem } from "@/types/portfolio"
import AnimateTitle from "../about/AnimateTitle"

interface ExperienceProps {
  experiences: ExperienceItem[]
}

const CATEGORY_META: Record<
  ExperienceCategory,
  { label: string; icon: typeof Briefcase }
> = {
  work: { label: "Pengalaman", icon: Briefcase },
  education: { label: "Pendidikan", icon: GraduationCap },
  certification: { label: "Sertifikasi", icon: Award },
}

export default function Experience({ experiences }: ExperienceProps) {
  const [filter, setFilter] = useState<"all" | ExperienceCategory>("all")

  const availableCategories = useMemo(() => {
    const set = new Set<ExperienceCategory>()
    experiences.forEach((exp) => set.add(exp.category))
    return Array.from(set)
  }, [experiences])

  const filtered = useMemo(() => {
    if (filter === "all") return experiences
    return experiences.filter((exp) => exp.category === filter)
  }, [experiences, filter])

  if (experiences.length === 0) return null

  return (
    <section
      id="experience"
      className="relative z-10 mx-auto my-24 flex w-[90%] flex-col items-start justify-center lg:max-w-[1212.8px]"
    >
      <div className="mb-10 flex w-full flex-col justify-between gap-6 md:mb-14 md:flex-row md:items-end">
        <AnimateTitle
          title="Experience"
          className="text-left text-[40px] font-bold leading-[0.9em] tracking-tighter sm:text-[45px] md:text-[60px] lg:text-[80px]"
          wordSpace="mr-[14px]"
          charSpace="mr-[0.0001em]"
        />

        {availableCategories.length > 1 && (
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setFilter("all")}
              className={`rounded-full px-4 py-1.5 text-xs font-semibold transition md:text-sm ${
                filter === "all"
                  ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900"
                  : "border border-foreground/20 text-foreground/70 hover:text-foreground"
              }`}
            >
              Semua
            </button>
            {availableCategories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                className={`rounded-full px-4 py-1.5 text-xs font-semibold transition md:text-sm ${
                  filter === cat
                    ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900"
                    : "border border-foreground/20 text-foreground/70 hover:text-foreground"
                }`}
              >
                {CATEGORY_META[cat].label}
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="relative w-full space-y-6 border-l-2 border-zinc-300 pl-6 dark:border-zinc-700 md:pl-8">
        {filtered.map((item, index) => {
          const meta = CATEGORY_META[item.category] || CATEGORY_META.work
          const Icon = meta.icon

          return (
            <motion.article
              key={item.id || index}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: index * 0.06 }}
              className="relative rounded-2xl border border-foreground/15 bg-zinc-200/70 p-6 dark:bg-zinc-800/70"
            >
              <span className="absolute -left-[35px] top-6 flex h-5 w-5 items-center justify-center rounded-full border-2 border-zinc-50 bg-zinc-900 text-white dark:border-neutral-900 dark:bg-zinc-100 dark:text-zinc-900 md:-left-[43px]">
                <Icon className="h-3 w-3" />
              </span>

              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <span className="mb-1 inline-block rounded-full bg-zinc-300/80 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-zinc-700 dark:bg-zinc-700 dark:text-zinc-200">
                    {meta.label}
                  </span>
                  <h3 className="text-xl font-bold md:text-2xl">{item.title}</h3>
                  <p className="text-sm font-semibold text-foreground/80">
                    {item.organization}
                  </p>
                </div>

                <div className="flex flex-col items-start text-xs text-foreground/70 md:items-end">
                  {item.period && (
                    <span className="rounded-lg border border-foreground/15 px-2.5 py-1 font-medium">
                      {item.period}
                    </span>
                  )}
                  {item.location && (
                    <span className="mt-1 inline-flex items-center gap-1">
                      <MapPin className="h-3 w-3" />
                      {item.location}
                    </span>
                  )}
                </div>
              </div>

              {item.description && (
                <p className="mt-3 text-sm leading-relaxed text-foreground/80">
                  {item.description}
                </p>
              )}

              {item.highlights.length > 0 && (
                <ul className="mt-3 flex flex-wrap gap-2">
                  {item.highlights.map((h, i) => (
                    <li
                      key={i}
                      className="rounded-lg border border-foreground/15 bg-zinc-50/70 px-3 py-1 text-xs font-medium dark:bg-zinc-900/60"
                    >
                      {h}
                    </li>
                  ))}
                </ul>
              )}
            </motion.article>
          )
        })}
      </div>
    </section>
  )
}

