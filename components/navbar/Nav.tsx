import NavHome from "./NavHome"
import NavMenu from "./NavMenu"

interface NavProps {
  brandName?: string
}

export default function Nav({ brandName }: NavProps) {
  return (
    <nav className="pointer-events-none fixed z-[999] h-full w-full">
      <NavHome brandName={brandName} />
      <NavMenu />
    </nav>
  )
}
