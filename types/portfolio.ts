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
  cvUrl: string
  cvLabel: string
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

export interface SeoConfig {
  siteTitle: string
  titleTemplate: string
  description: string
  siteUrl: string
  ogImage: string
  twitterHandle: string
  keywords: string[]
}

export interface SocialsConfig {
  githubUrl: string
  linkedinUrl: string
  instagramUrl: string
  tiktokUrl: string
  tiktokUniqueId: string
  spotifyUrl: string
  email: string
  discordGuildId: string
}

export interface WidgetsConfig {
  showGithubGraph: boolean
  showSpotify: boolean
  showTiktok: boolean
  showDiscord: boolean
  showPreloader: boolean
}

export type ExperienceCategory = "work" | "education" | "certification"

export interface ExperienceItem {
  id: string
  category: ExperienceCategory
  title: string
  organization: string
  period: string
  location: string
  description: string
  highlights: string[]
  sortOrder: number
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
  category: string
  role: string
  period: string
  highlights: string[]
  caseStudy: string
  gallery: string[]
  sortOrder: number
}

export interface ContactMessageItem {
  id: string
  name: string
  email: string
  subject: string
  message: string
  isRead: boolean
  emailSent: boolean
  createdAt: string
}

export interface PortfolioData {
  profile: ProfileConfig
  about: AboutConfig
  seo: SeoConfig
  socials: SocialsConfig
  widgets: WidgetsConfig
  experiences: ExperienceItem[]
  projects: ProjectItem[]
  source: "supabase" | "fallback"
}
