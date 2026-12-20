import { useAnimation, useInView, motion } from "framer-motion"
import { useTheme } from "next-themes"
import { useEffect, useRef, useState } from "react"
import GitHubCalendar from "react-github-calendar"

interface GithubGraphProps {
  username?: string
}

export default function GithubGraph({
  username = "YudaHasibuan23",
}: GithubGraphProps) {
  const { resolvedTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  const ref = useRef<HTMLDivElement | null>(null)
  const inView = useInView(ref)
  const ctrls = useAnimation()

  useEffect(() => {
    if (inView) {
      ctrls.start("visible")
    }
  }, [ctrls, inView])

  const AnimationGithub = {
    hidden: {
      opacity: 0,
      y: `1em`,
    },
    visible: {
      opacity: 1,
      y: `0em`,
      transition: {
        duration: 1.8,
        delay: 1,
        ease: [0.2, 0.65, 0.3, 0.9],
      },
    },
  }

  return (
    <motion.div
      ref={ref}
      aria-hidden="true"
      initial="hidden"
      animate={ctrls}
      variants={AnimationGithub}
      className="flex min-h-[180px] items-center justify-center rounded-xl bg-zinc-200 p-4 dark:bg-zinc-800"
    >
      {mounted ? (
        <GitHubCalendar
          username={username || "YudaHasibuan23"}
          labels={{
            totalCount: "{{count}} contributions in the last half year",
          }}
          colorScheme={resolvedTheme === "dark" ? "dark" : "light"}
          showWeekdayLabels
          weekStart={1}
        />
      ) : (
        <div className="h-[140px] w-full animate-pulse rounded-lg bg-zinc-300/60 dark:bg-zinc-700/40" />
      )}
    </motion.div>
  )
}
