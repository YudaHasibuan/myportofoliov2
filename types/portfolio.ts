export interface ProfileConfig {
  brandName: string
  heroName: string
  heroImage: string
  heroImageAlt: string
  parallaxLine1: string
  parallaxLine2: string
  locationLine1: string
  locationLine2: string
  locationLine3: string
}

export interface SkillGroup {
  id: string
  title: string
  items: string[]
}

export interface AboutConfig {
  title: string
  paragraphs: string[]
  skillGroups: SkillGroup[]
  githubUsername: string
}

export interface ProjectItem {
  id: string
  slug: string
  title: string
  description: string
  image: string
  tech: string[]
  linkProject: string
  repo: string
  sortOrder: number
}

export interface PortfolioData {
  profile: ProfileConfig
  about: AboutConfig
  projects: ProjectItem[]
  source: "supabase" | "fallback"
}

