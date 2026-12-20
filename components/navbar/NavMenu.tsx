"use client"

import useIsomorphicLayoutEffect from "@/hooks/UseIsomorphicLayoutEffect"
import { cn } from "@/lib/utils"
import { SocialsConfig } from "@/types/portfolio"
import gsap from "gsap"
import { useEffect, useRef, useState } from "react"
import ThemeSwitcher from "../ThemeSwitcher"
import MagneticEffect from "../providers/MagneticEffect"
import NavMenuBtn from "./NavMenuBtn"
import NavMenuLine from "./NavMenuLine"
import NavMenuLink from "./NavMenuLink"
import NavMenuSocial from "./NavMenuSocial"

interface NavMenuProps {
  socials: SocialsConfig
  cvUrl?: string
  cvLabel?: string
}

export default function NavMenu({ socials, cvUrl, cvLabel }: NavMenuProps) {
  const [active, setActive] = useState<boolean>(false)
  const [scroll, setScroll] = useState<LocomotiveScroll | null>(null)
  const menuRef = useRef<HTMLDivElement | null>(null)
  const menuBgRef = useRef<HTMLDivElement | null>(null)

  const toggleHamburger = (status: boolean) => {
    setActive(status)
  }

  useEffect(() => {
    import("locomotive-scroll").then((locomotiveModule) => {
      const locomotivescroll = new locomotiveModule.default()
      setScroll(locomotivescroll)
    })
  }, [])

  useIsomorphicLayoutEffect(() => {
    gsap.context(() => {
      if (active) {
        gsap.to(menuRef.current, { x: 0, duration: 0.8, ease: "power3.inOut" })
        gsap.to(".nav-rounded", {
          scaleX: 0,
          duration: 0.8,
          ease: "power3.inOut",
        })
        gsap.to(menuBgRef.current, {
          opacity: 1,
          duration: 0.8,
          ease: "power3.inOut",
        })
      } else {
        gsap.to(menuRef.current, {
          x: "140%",
          duration: 0.8,
          ease: "power3.inOut",
        })
        gsap.to(".nav-rounded", {
          scaleX: 1,
          duration: 0.8,
          ease: "power3.inOut",
        })
        gsap.to(menuBgRef.current, {
          opacity: 0,
          duration: 0.8,
          ease: "power3.inOut",
        })
      }
    }, menuRef)
  }, [active])

  const handleKeyDown = (e: KeyboardEvent) => {
    if (e.key === "Escape") {
      setActive(false)
    }
  }

  const handleScroll = (id: string) => {
    scroll && scroll.scrollTo(id, { duration: 2 })
    setActive(false)
  }

  return (
    <>
      <div
        ref={menuBgRef}
        className={cn(
          "nav-menu-bg absolute left-0 top-0 h-screen w-full bg-gradient-to-r from-black/[.13] via-black/[.16] to-black/[.35] opacity-0",
          active ? "pointer-events-auto" : "pointer-events-none"
        )}
        onClick={() => setActive(false)}
        onKeyDown={() => handleKeyDown}
      ></div>
      <div
        ref={menuRef}
        className={cn(
          "nav-menu pointer-events-auto absolute right-0 top-0 flex h-full w-full max-w-lg translate-x-[150%] flex-col justify-between bg-zinc-800 pb-12 pt-[clamp(3.5rem,10vh,5rem)] text-6xl text-white will-change-transform [-webkit-perspective:1000] dark:bg-zinc-200"
        )}
      >
        <div className="nav-rounded absolute left-0 top-[-10%] z-[-1] h-[120%] w-[80%] -translate-x-1/2 rounded-[100%_100%] bg-zinc-800 will-change-transform [-webkit-perspective:1000] dark:bg-zinc-200"></div>
        <div>
          <NavMenuLine title={"Navigation"} />
        </div>
        <div>
          <MagneticEffect>
            <NavMenuLink
              title={"Home"}
              active={active}
              duration={1}
              handleScroll={() => handleScroll("#hero")}
            />
          </MagneticEffect>
          <MagneticEffect>
            <NavMenuLink
              title={"About"}
              active={active}
              duration={1}
              handleScroll={() => handleScroll("#about")}
            />
          </MagneticEffect>
          <MagneticEffect>
            <NavMenuLink
              title={"Experience"}
              active={active}
              duration={1.1}
              handleScroll={() => handleScroll("#experience")}
            />
          </MagneticEffect>
          <MagneticEffect>
            <NavMenuLink
              title={"Projects"}
              active={active}
              duration={1.2}
              handleScroll={() => handleScroll("#projects")}
            />
          </MagneticEffect>
          <MagneticEffect>
            <NavMenuLink
              title={"Contact"}
              active={active}
              duration={1.3}
              handleScroll={() => handleScroll("#contact")}
            />
          </MagneticEffect>
        </div>
        <div>
          <NavMenuLine title={"Links"} />
          <div className="flex flex-wrap gap-x-2 px-[clamp(1.25rem,3vw,2.5rem)] text-base">
            {[
              { title: "Github", link: socials.githubUrl, duration: 1 },
              { title: "Linkedin", link: socials.linkedinUrl, duration: 1.2 },
              { title: "Instagram", link: socials.instagramUrl, duration: 1.4 },
              { title: "Tiktok", link: socials.tiktokUrl, duration: 1.6 },
              { title: "Spotify", link: socials.spotifyUrl, duration: 1.7 },
              {
                title: "Email",
                link: socials.email ? `mailto:${socials.email}` : "",
                duration: 1.8,
              },
            ]
              .filter((item) => Boolean(item.link))
              .map((item) => (
                <MagneticEffect key={item.title}>
                  <NavMenuSocial
                    title={item.title}
                    active={active}
                    classes="pr-6"
                    duration={item.duration}
                    link={item.link}
                  />
                </MagneticEffect>
              ))}
          </div>
          <div className="flex items-center justify-between gap-4 px-[clamp(1.25rem,3vw,2.5rem)]">
            <ThemeSwitcher />
            {cvUrl && (
              <a
                href={cvUrl}
                target="_blank"
                rel="noopener noreferrer"
                download
                className="rounded-full border border-zinc-500/40 px-4 py-1.5 text-xs font-semibold text-zinc-200 transition hover:bg-zinc-700 dark:text-zinc-800 dark:hover:bg-zinc-300"
              >
                {cvLabel || "Download CV"}
              </a>
            )}
          </div>
        </div>
      </div>
      <NavMenuBtn active={active} toggleHamburger={toggleHamburger} />
    </>
  )
}
