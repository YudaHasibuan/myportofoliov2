import PortfolioClient from "@/components/PortfolioClient"
import { getPortfolioData } from "@/lib/portfolioRepository"

export const dynamic = "force-dynamic"

export default async function Home() {
  const data = await getPortfolioData()
  return <PortfolioClient data={data} />
}
