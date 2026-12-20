"use client"

import { usePathname } from "next/navigation"
import { createContext, useEffect, useState } from "react"

export const SmoothScrollContext = createContext({
  scroll: null as LocomotiveScroll | null,
})

interface SmoothScrollProviderProps {
  children: React.ReactNode
  options?: any
}

export const SmoothScrollProvider = ({
  children,
  options,
}: SmoothScrollProviderProps) => {
  const [scroll, setScroll] = useState<LocomotiveScroll | null>(null)
  const pathname = usePathname()
  const disableSmoothScroll =
    pathname?.startsWith("/admin") || pathname?.startsWith("/projects")

  useEffect(() => {
    if (disableSmoothScroll) {
      if (scroll) {
        scroll.destroy()
        setScroll(null)
      }
      return
    }

    if (!scroll) {
      ; (async () => {
        try {
          const LocomotiveScroll = (await import("locomotive-scroll")).default

          setScroll(
            new LocomotiveScroll({
              el: document.querySelector("[data-scroll-container]"),
              ...options,
            })
          )
        } catch (error) {
          throw Error(`[SmoothScrollProvider]: ${error}`)
        }
      })()
    }

    return () => {
      scroll?.destroy()
    }
  }, [disableSmoothScroll, options, scroll])

  return (
    <SmoothScrollContext.Provider
      value={{
        scroll,
      }}
    >
      {children}
    </SmoothScrollContext.Provider>
  )
}
