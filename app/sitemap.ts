import type { MetadataRoute } from "next"
import { getPortfolioData } from "@/lib/portfolioRepository"

export const dynamic = "force-dynamic"

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const { seo, projects } = await getPortfolioData()
  const baseUrl = (seo.siteUrl || "https://m-yudahasibuan.vercel.app").replace(
    /\/+$/,
    ""
  )
  const now = new Date()

  const projectRoutes: MetadataRoute.Sitemap = projects.map((project) => ({
    url: `${baseUrl}/projects/${project.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.7,
  }))

  return [
    {
      url: baseUrl,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 1,
    },
    ...projectRoutes,
  ]
}

