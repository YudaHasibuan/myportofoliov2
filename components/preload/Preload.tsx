import { cn } from "@/lib/utils"
import { useRef } from "react"
import useIsomorphicLayoutEffect from "@/hooks/UseIsomorphicLayoutEffect"
import gsap from "gsap"
import { Logo } from "@/components/LogoIcon"

interface PreloadProps {
  endedLoading: boolean
}

export default function Preload({ endedLoading }: PreloadProps) {
  const counterRef = useRef<HTMLDivElement>(null)

  useIsomorphicLayoutEffect(() => {
    const counter = counterRef.current

    if (counter) {
      gsap.to(counter, {
        innerHTML: 100,
        duration: 1.6,
        ease: "power1.out",
        onUpdate: () => {
          counter.innerHTML = `${Math.floor(parseInt(counter.innerHTML || "0", 10))}%`
        },
      })
    }
  }, [])

  return (
    <div
      aria-hidden="true"
      className={cn(
        "fixed inset-0 z-[9999] flex min-h-screen w-full items-center justify-center bg-zinc-50 opacity-100 transition-opacity duration-500 ease-in-out dark:bg-neutral-900",
        endedLoading && "pointer-events-none opacity-0"
      )}
    >
      <div className="stroke">
        <Logo />
        <div className="text-center font-semibold" ref={counterRef}>
          0%
        </div>
      </div>
    </div>
  )
}
