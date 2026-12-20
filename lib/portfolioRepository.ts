import { unstable_noStore as noStore } from "next/cache"
import {
  DEFAULT_ABOUT,
  DEFAULT_EXPERIENCES,
  DEFAULT_PORTFOLIO,
  DEFAULT_PROFILE,
  DEFAULT_PROJECTS,
  DEFAULT_SEO,
  DEFAULT_SOCIALS,
  DEFAULT_WIDGETS,
} from "@/lib/defaultPortfolio"
import {
  getSupabaseAdminClient,
  getSupabaseReadClient,
  isSupabaseWriteConfigured,
} from "@/lib/supabaseServer"
import {
  AboutConfig,
  ContactMessageItem,
  ExperienceCategory,
  ExperienceItem,
  PortfolioData,
  ProfileConfig,
  ProjectItem,
  SeoConfig,
  SocialsConfig,
  WidgetsConfig,
} from "@/types/portfolio"

interface ProjectRow {
  id: string
  slug: string
  title: string
  description: string
  image: string
  tech: string[] | null
  link_project: string
  repo: string
  category?: string | null
  role?: string | null
  period?: string | null
  highlights?: string[] | null
  case_study?: string | null
  gallery?: string[] | null
  sort_order: number
}

interface ExperienceRow {
  id: string
  category: string
  title: string
  organization: string
  period: string
  location: string
  description: string
  highlights: string[] | null
  sort_order: number
}

interface ContactMessageRow {
  id: string
  name: string
  email: string
  subject: string
  message: string
  is_read: boolean
  email_sent: boolean
  created_at: string
}

function mapProjectRow(row: ProjectRow): ProjectItem {
  return {
    id: row.id,
    slug: row.slug,
    title: row.title,
    description: row.description,
    image: row.image || "/images/project-1.png",
    tech: Array.isArray(row.tech) ? row.tech : [],
    linkProject: row.link_project || "",
    repo: row.repo || "",
    category: row.category || "Web Dev",
    role: row.role || "",
    period: row.period || "",
    highlights: Array.isArray(row.highlights) ? row.highlights : [],
    caseStudy: row.case_study || "",
    gallery: Array.isArray(row.gallery) ? row.gallery : [],
    sortOrder: typeof row.sort_order === "number" ? row.sort_order : 0,
  }
}

function mapExperienceRow(row: ExperienceRow): ExperienceItem {
  const validCategory: ExperienceCategory =
    row.category === "education" || row.category === "certification"
      ? row.category
      : "work"

  return {
    id: row.id,
    category: validCategory,
    title: row.title,
    organization: row.organization,
    period: row.period || "",
    location: row.location || "",
    description: row.description || "",
    highlights: Array.isArray(row.highlights) ? row.highlights : [],
    sortOrder: typeof row.sort_order === "number" ? row.sort_order : 0,
  }
}

function mapMessageRow(row: ContactMessageRow): ContactMessageItem {
  return {
    id: row.id,
    name: row.name,
    email: row.email,
    subject: row.subject,
    message: row.message,
    isRead: Boolean(row.is_read),
    emailSent: Boolean(row.email_sent),
    createdAt: row.created_at,
  }
}

const PROJECT_SELECT =
  "id, slug, title, description, image, tech, link_project, repo, category, role, period, highlights, case_study, gallery, sort_order"

const EXPERIENCE_SELECT =
  "id, category, title, organization, period, location, description, highlights, sort_order"

export async function getPortfolioData(): Promise<PortfolioData> {
  noStore()

  const client = getSupabaseReadClient()
  if (!client) {
    return DEFAULT_PORTFOLIO
  }

  try {
    const [settingsRes, projectsRes, experiencesRes] = await Promise.all([
      client
        .from("portfolio_settings")
        .select("profile, about, seo, socials, widgets")
        .eq("id", "main")
        .maybeSingle(),
      client
        .from("portfolio_projects")
        .select(PROJECT_SELECT)
        .order("sort_order", { ascending: true })
        .order("created_at", { ascending: true }),
      client
        .from("portfolio_experiences")
        .select(EXPERIENCE_SELECT)
        .order("sort_order", { ascending: true })
        .order("created_at", { ascending: true }),
    ])

    if (settingsRes.error || projectsRes.error) {
      return DEFAULT_PORTFOLIO
    }

    const hasSettingsRow = Boolean(settingsRes.data)
    const rows = (projectsRes.data ?? []) as ProjectRow[]
    const expRows = experiencesRes.error
      ? []
      : ((experiencesRes.data ?? []) as ExperienceRow[])

    if (!hasSettingsRow && rows.length === 0 && expRows.length === 0) {
      return DEFAULT_PORTFOLIO
    }

    const profile: ProfileConfig = settingsRes.data?.profile
      ? {
          ...DEFAULT_PROFILE,
          ...(settingsRes.data.profile as Partial<ProfileConfig>),
        }
      : DEFAULT_PROFILE

    const about: AboutConfig = settingsRes.data?.about
      ? { ...DEFAULT_ABOUT, ...(settingsRes.data.about as Partial<AboutConfig>) }
      : DEFAULT_ABOUT

    const seo: SeoConfig = settingsRes.data?.seo
      ? { ...DEFAULT_SEO, ...(settingsRes.data.seo as Partial<SeoConfig>) }
      : DEFAULT_SEO

    const socials: SocialsConfig = settingsRes.data?.socials
      ? {
          ...DEFAULT_SOCIALS,
          ...(settingsRes.data.socials as Partial<SocialsConfig>),
        }
      : DEFAULT_SOCIALS

    const widgets: WidgetsConfig = settingsRes.data?.widgets
      ? {
          ...DEFAULT_WIDGETS,
          ...(settingsRes.data.widgets as Partial<WidgetsConfig>),
        }
      : DEFAULT_WIDGETS

    const projects =
      rows.length > 0 || hasSettingsRow
        ? rows.map(mapProjectRow)
        : DEFAULT_PROJECTS

    const experiences = experiencesRes.error
      ? DEFAULT_EXPERIENCES
      : expRows.map(mapExperienceRow)

    return {
      profile,
      about,
      seo,
      socials,
      widgets,
      experiences,
      projects,
      source: "supabase",
    }
  } catch {
    return DEFAULT_PORTFOLIO
  }
}

export async function getProjectBySlug(
  slug: string
): Promise<{ project: ProjectItem | null; portfolio: PortfolioData }> {
  const portfolio = await getPortfolioData()
  const project =
    portfolio.projects.find((p) => p.slug === slug || p.id === slug) ?? null
  return { project, portfolio }
}

export async function getSupabaseStatus() {
  noStore()

  const writeConfigured = isSupabaseWriteConfigured()
  const admin = getSupabaseAdminClient()

  if (!admin) {
    return {
      configured: false,
      tablesReady: false,
      hasSettings: false,
      projectCount: 0,
      experienceCount: 0,
      unreadMessages: 0,
      error: null as string | null,
    }
  }

  try {
    const [settingsRes, projectsRes, expRes, unreadRes] = await Promise.all([
      admin.from("portfolio_settings").select("id").eq("id", "main").maybeSingle(),
      admin.from("portfolio_projects").select("id", { count: "exact", head: true }),
      admin
        .from("portfolio_experiences")
        .select("id", { count: "exact", head: true }),
      admin
        .from("contact_messages")
        .select("id", { count: "exact", head: true })
        .eq("is_read", false),
    ])

    if (settingsRes.error || projectsRes.error || expRes.error) {
      return {
        configured: writeConfigured,
        tablesReady: false,
        hasSettings: false,
        projectCount: 0,
        experienceCount: 0,
        unreadMessages: 0,
        error:
          settingsRes.error?.message ||
          projectsRes.error?.message ||
          expRes.error?.message ||
          null,
      }
    }

    return {
      configured: writeConfigured,
      tablesReady: true,
      hasSettings: Boolean(settingsRes.data),
      projectCount: projectsRes.count ?? 0,
      experienceCount: expRes.count ?? 0,
      unreadMessages: unreadRes.error ? 0 : (unreadRes.count ?? 0),
      error: null as string | null,
    }
  } catch (err) {
    return {
      configured: writeConfigured,
      tablesReady: false,
      hasSettings: false,
      projectCount: 0,
      experienceCount: 0,
      unreadMessages: 0,
      error: err instanceof Error ? err.message : "Unknown error",
    }
  }
}

function requireAdminClient() {
  const client = getSupabaseAdminClient()
  if (!client) {
    throw new Error(
      "Supabase belum dikonfigurasi. Isi NEXT_PUBLIC_SUPABASE_URL dan SUPABASE_SERVICE_ROLE_KEY di .env.local."
    )
  }
  return client
}

export async function saveSettings(input: {
  profile: ProfileConfig
  about: AboutConfig
  seo?: SeoConfig
  socials?: SocialsConfig
  widgets?: WidgetsConfig
}) {
  const client = requireAdminClient()

  const payload: Record<string, unknown> = {
    id: "main",
    profile: input.profile,
    about: input.about,
    updated_at: new Date().toISOString(),
  }

  if (input.seo) payload.seo = input.seo
  if (input.socials) payload.socials = input.socials
  if (input.widgets) payload.widgets = input.widgets

  const { error } = await client
    .from("portfolio_settings")
    .upsert(payload, { onConflict: "id" })

  if (error) {
    throw new Error(error.message)
  }
}

export interface ProjectInput {
  slug?: string
  title: string
  description: string
  image: string
  tech: string[]
  linkProject: string
  repo: string
  category?: string
  role?: string
  period?: string
  highlights?: string[]
  caseStudy?: string
  gallery?: string[]
  sortOrder?: number
}

function slugify(value: string): string {
  const cleaned = value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)+/g, "")
  return cleaned || `project-${Date.now()}`
}

export async function createProject(input: ProjectInput): Promise<ProjectItem> {
  const client = requireAdminClient()

  let sortOrder = input.sortOrder
  if (typeof sortOrder !== "number") {
    const { data: maxRow } = await client
      .from("portfolio_projects")
      .select("sort_order")
      .order("sort_order", { ascending: false })
      .limit(1)
      .maybeSingle()
    sortOrder = typeof maxRow?.sort_order === "number" ? maxRow.sort_order + 1 : 0
  }

  const { data, error } = await client
    .from("portfolio_projects")
    .insert({
      slug: input.slug?.trim() || slugify(input.title),
      title: input.title.trim(),
      description: input.description.trim(),
      image: input.image.trim() || "/images/project-1.png",
      tech: input.tech,
      link_project: input.linkProject.trim(),
      repo: input.repo.trim(),
      category: (input.category || "Web Dev").trim(),
      role: (input.role || "").trim(),
      period: (input.period || "").trim(),
      highlights: Array.isArray(input.highlights) ? input.highlights : [],
      case_study: (input.caseStudy || "").trim(),
      gallery: Array.isArray(input.gallery) ? input.gallery : [],
      sort_order: sortOrder,
    })
    .select(PROJECT_SELECT)
    .single()

  if (error || !data) {
    throw new Error(error?.message || "Gagal menambah proyek.")
  }

  return mapProjectRow(data as ProjectRow)
}

export async function updateProject(
  id: string,
  input: Partial<ProjectInput>
): Promise<ProjectItem> {
  const client = requireAdminClient()

  const payload: Record<string, unknown> = {
    updated_at: new Date().toISOString(),
  }

  if (input.title !== undefined) payload.title = input.title.trim()
  if (input.slug !== undefined) {
    payload.slug = input.slug.trim() || slugify(input.title || "project")
  }
  if (input.description !== undefined) payload.description = input.description.trim()
  if (input.image !== undefined) payload.image = input.image.trim()
  if (input.tech !== undefined) payload.tech = input.tech
  if (input.linkProject !== undefined) payload.link_project = input.linkProject.trim()
  if (input.repo !== undefined) payload.repo = input.repo.trim()
  if (input.category !== undefined) {
    payload.category = input.category.trim() || "Web Dev"
  }
  if (input.role !== undefined) payload.role = input.role.trim()
  if (input.period !== undefined) payload.period = input.period.trim()
  if (input.highlights !== undefined) payload.highlights = input.highlights
  if (input.caseStudy !== undefined) payload.case_study = input.caseStudy.trim()
  if (input.gallery !== undefined) payload.gallery = input.gallery
  if (input.sortOrder !== undefined) payload.sort_order = input.sortOrder

  const { data, error } = await client
    .from("portfolio_projects")
    .update(payload)
    .eq("id", id)
    .select(PROJECT_SELECT)
    .single()

  if (error || !data) {
    throw new Error(error?.message || "Gagal memperbarui proyek.")
  }

  return mapProjectRow(data as ProjectRow)
}

export async function deleteProject(id: string): Promise<void> {
  const client = requireAdminClient()
  const { error } = await client.from("portfolio_projects").delete().eq("id", id)
  if (error) {
    throw new Error(error.message)
  }
}

export async function reorderProjects(orderedIds: string[]): Promise<void> {
  const client = requireAdminClient()

  await Promise.all(
    orderedIds.map((id, index) =>
      client
        .from("portfolio_projects")
        .update({ sort_order: index, updated_at: new Date().toISOString() })
        .eq("id", id)
        .then(({ error }) => {
          if (error) throw new Error(error.message)
        })
    )
  )
}

export interface ExperienceInput {
  category: ExperienceCategory
  title: string
  organization: string
  period: string
  location: string
  description: string
  highlights: string[]
  sortOrder?: number
}

export async function createExperience(
  input: ExperienceInput
): Promise<ExperienceItem> {
  const client = requireAdminClient()

  let sortOrder = input.sortOrder
  if (typeof sortOrder !== "number") {
    const { data: maxRow } = await client
      .from("portfolio_experiences")
      .select("sort_order")
      .order("sort_order", { ascending: false })
      .limit(1)
      .maybeSingle()
    sortOrder = typeof maxRow?.sort_order === "number" ? maxRow.sort_order + 1 : 0
  }

  const { data, error } = await client
    .from("portfolio_experiences")
    .insert({
      category: input.category,
      title: input.title.trim(),
      organization: input.organization.trim(),
      period: input.period.trim(),
      location: input.location.trim(),
      description: input.description.trim(),
      highlights: input.highlights,
      sort_order: sortOrder,
    })
    .select(EXPERIENCE_SELECT)
    .single()

  if (error || !data) {
    throw new Error(error?.message || "Gagal menambah pengalaman.")
  }

  return mapExperienceRow(data as ExperienceRow)
}

export async function updateExperience(
  id: string,
  input: Partial<ExperienceInput>
): Promise<ExperienceItem> {
  const client = requireAdminClient()

  const payload: Record<string, unknown> = {
    updated_at: new Date().toISOString(),
  }
  if (input.category !== undefined) payload.category = input.category
  if (input.title !== undefined) payload.title = input.title.trim()
  if (input.organization !== undefined)
    payload.organization = input.organization.trim()
  if (input.period !== undefined) payload.period = input.period.trim()
  if (input.location !== undefined) payload.location = input.location.trim()
  if (input.description !== undefined)
    payload.description = input.description.trim()
  if (input.highlights !== undefined) payload.highlights = input.highlights
  if (input.sortOrder !== undefined) payload.sort_order = input.sortOrder

  const { data, error } = await client
    .from("portfolio_experiences")
    .update(payload)
    .eq("id", id)
    .select(EXPERIENCE_SELECT)
    .single()

  if (error || !data) {
    throw new Error(error?.message || "Gagal memperbarui pengalaman.")
  }

  return mapExperienceRow(data as ExperienceRow)
}

export async function deleteExperience(id: string): Promise<void> {
  const client = requireAdminClient()
  const { error } = await client
    .from("portfolio_experiences")
    .delete()
    .eq("id", id)
  if (error) throw new Error(error.message)
}

export async function reorderExperiences(orderedIds: string[]): Promise<void> {
  const client = requireAdminClient()

  await Promise.all(
    orderedIds.map((id, index) =>
      client
        .from("portfolio_experiences")
        .update({ sort_order: index, updated_at: new Date().toISOString() })
        .eq("id", id)
        .then(({ error }) => {
          if (error) throw new Error(error.message)
        })
    )
  )
}

export async function seedDefaultPortfolioToSupabase(): Promise<void> {
  const client = requireAdminClient()

  const { data: existingSettings } = await client
    .from("portfolio_settings")
    .select("id")
    .eq("id", "main")
    .maybeSingle()

  if (!existingSettings) {
    await saveSettings({
      profile: DEFAULT_PROFILE,
      about: DEFAULT_ABOUT,
      seo: DEFAULT_SEO,
      socials: DEFAULT_SOCIALS,
      widgets: DEFAULT_WIDGETS,
    })
  }

  const [{ count: projectCount }, { count: expCount }] = await Promise.all([
    client.from("portfolio_projects").select("id", { count: "exact", head: true }),
    client
      .from("portfolio_experiences")
      .select("id", { count: "exact", head: true }),
  ])

  if ((projectCount ?? 0) === 0) {
    const rows = DEFAULT_PROJECTS.map((project, index) => ({
      slug: project.slug,
      title: project.title,
      description: project.description,
      image: project.image,
      tech: project.tech,
      link_project: project.linkProject,
      repo: project.repo,
      category: project.category,
      role: project.role,
      period: project.period,
      highlights: project.highlights,
      case_study: project.caseStudy,
      gallery: project.gallery,
      sort_order: index,
    }))

    const { error } = await client.from("portfolio_projects").insert(rows)
    if (error) throw new Error(error.message)
  }

  if ((expCount ?? 0) === 0) {
    const expRows = DEFAULT_EXPERIENCES.map((exp, index) => ({
      category: exp.category,
      title: exp.title,
      organization: exp.organization,
      period: exp.period,
      location: exp.location,
      description: exp.description,
      highlights: exp.highlights,
      sort_order: index,
    }))

    const { error } = await client.from("portfolio_experiences").insert(expRows)
    if (error) throw new Error(error.message)
  }
}

export async function createContactMessage(input: {
  name: string
  email: string
  subject: string
  message: string
  emailSent: boolean
}): Promise<ContactMessageItem | null> {
  const client = getSupabaseAdminClient()
  if (!client) return null

  const { data, error } = await client
    .from("contact_messages")
    .insert({
      name: input.name.trim(),
      email: input.email.trim(),
      subject: input.subject.trim(),
      message: input.message.trim(),
      email_sent: input.emailSent,
    })
    .select("id, name, email, subject, message, is_read, email_sent, created_at")
    .single()

  if (error || !data) {
    return null
  }
  return mapMessageRow(data as ContactMessageRow)
}

export async function getContactMessages(): Promise<ContactMessageItem[]> {
  noStore()
  const client = getSupabaseAdminClient()
  if (!client) return []

  const { data, error } = await client
    .from("contact_messages")
    .select("id, name, email, subject, message, is_read, email_sent, created_at")
    .order("created_at", { ascending: false })
    .limit(100)

  if (error || !data) return []
  return (data as ContactMessageRow[]).map(mapMessageRow)
}

export async function setContactMessageRead(
  id: string,
  isRead: boolean
): Promise<void> {
  const client = requireAdminClient()
  const { error } = await client
    .from("contact_messages")
    .update({ is_read: isRead })
    .eq("id", id)
  if (error) throw new Error(error.message)
}

export async function deleteContactMessage(id: string): Promise<void> {
  const client = requireAdminClient()
  const { error } = await client.from("contact_messages").delete().eq("id", id)
  if (error) throw new Error(error.message)
}
