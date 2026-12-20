import { SocialsConfig } from "@/types/portfolio"
import NavHome from "./NavHome"
import NavMenu from "./NavMenu"

interface NavProps {
  brandName?: string
  socials: SocialsConfig
  cvUrl?: string
  cvLabel?: string
}

export default function Nav({ brandName, socials, cvUrl, cvLabel }: NavProps) {
  return (
    <nav className="pointer-events-none fixed z-[999] h-full w-full">
      <NavHome brandName={brandName} />
      <NavMenu socials={socials} cvUrl={cvUrl} cvLabel={cvLabel} />
    </nav>
  )
}
