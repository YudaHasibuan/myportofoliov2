import type { MetadataRoute } from "next"
import { getPortfolioData } from "@/lib/portfolioRepository"

export const dynamic = "force-dynamic"

export default async function robots(): Promise<MetadataRoute.Robots> {
  const { seo } = await getPortfolioData()
  const baseUrl = (seo.siteUrl || "https://myportofoliov2.vercel.app").replace(
    /\/+$/,
    ""
  )

  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/admin", "/api/"],
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
  }
}

