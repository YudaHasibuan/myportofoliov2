import { unstable_noStore as noStore } from "next/cache"
import {
  DEFAULT_ABOUT,
  DEFAULT_PORTFOLIO,
  DEFAULT_PROFILE,
  DEFAULT_PROJECTS,
} from "@/lib/defaultPortfolio"
import {
  getSupabaseAdminClient,
  getSupabaseReadClient,
  isSupabaseWriteConfigured,
} from "@/lib/supabaseServer"
import {
  AboutConfig,
  PortfolioData,
  ProfileConfig,
  ProjectItem,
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
  sort_order: number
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
    sortOrder: typeof row.sort_order === "number" ? row.sort_order : 0,
  }
}

export async function getPortfolioData(): Promise<PortfolioData> {
  noStore()

  const client = getSupabaseReadClient()
  if (!client) {
    return DEFAULT_PORTFOLIO
  }

  try {
    const [settingsRes, projectsRes] = await Promise.all([
      client
        .from("portfolio_settings")
        .select("profile, about")
        .eq("id", "main")
        .maybeSingle(),
      client
        .from("portfolio_projects")
        .select(
          "id, slug, title, description, image, tech, link_project, repo, sort_order"
        )
        .order("sort_order", { ascending: true })
        .order("created_at", { ascending: true }),
    ])

    if (settingsRes.error || projectsRes.error) {
      return DEFAULT_PORTFOLIO
    }

    const hasSettingsRow = Boolean(settingsRes.data)
    const rows = (projectsRes.data ?? []) as ProjectRow[]

    // If database tables exist but haven't been seeded yet, serve default data cleanly
    if (!hasSettingsRow && rows.length === 0) {
      return DEFAULT_PORTFOLIO
    }

    const profile: ProfileConfig = settingsRes.data?.profile
      ? { ...DEFAULT_PROFILE, ...(settingsRes.data.profile as Partial<ProfileConfig>) }
      : DEFAULT_PROFILE

    const about: AboutConfig = settingsRes.data?.about
      ? { ...DEFAULT_ABOUT, ...(settingsRes.data.about as Partial<AboutConfig>) }
      : DEFAULT_ABOUT

    const projects =
      rows.length > 0 || hasSettingsRow
        ? rows.map(mapProjectRow)
        : DEFAULT_PROJECTS

    return {
      profile,
      about,
      projects,
      source: "supabase",
    }
  } catch {
    return DEFAULT_PORTFOLIO
  }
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
      error: null as string | null,
    }
  }

  try {
    const [settingsRes, projectsRes] = await Promise.all([
      admin.from("portfolio_settings").select("id").eq("id", "main").maybeSingle(),
      admin.from("portfolio_projects").select("id", { count: "exact", head: true }),
    ])

    if (settingsRes.error || projectsRes.error) {
      return {
        configured: writeConfigured,
        tablesReady: false,
        hasSettings: false,
        projectCount: 0,
        error: settingsRes.error?.message || projectsRes.error?.message || null,
      }
    }

    return {
      configured: writeConfigured,
      tablesReady: true,
      hasSettings: Boolean(settingsRes.data),
      projectCount: projectsRes.count ?? 0,
      error: null as string | null,
    }
  } catch (err) {
    return {
      configured: writeConfigured,
      tablesReady: false,
      hasSettings: false,
      projectCount: 0,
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

export async function saveSettings(profile: ProfileConfig, about: AboutConfig) {
  const client = requireAdminClient()

  const { error } = await client.from("portfolio_settings").upsert(
    {
      id: "main",
      profile,
      about,
      updated_at: new Date().toISOString(),
    },
    { onConflict: "id" }
  )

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
      sort_order: sortOrder,
    })
    .select(
      "id, slug, title, description, image, tech, link_project, repo, sort_order"
    )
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
  if (input.sortOrder !== undefined) payload.sort_order = input.sortOrder

  const { data, error } = await client
    .from("portfolio_projects")
    .update(payload)
    .eq("id", id)
    .select(
      "id, slug, title, description, image, tech, link_project, repo, sort_order"
    )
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

export async function seedDefaultPortfolioToSupabase(): Promise<void> {
  const client = requireAdminClient()

  const { data: existingSettings } = await client
    .from("portfolio_settings")
    .select("id")
    .eq("id", "main")
    .maybeSingle()

  if (!existingSettings) {
    await saveSettings(DEFAULT_PROFILE, DEFAULT_ABOUT)
  }

  const { count } = await client
    .from("portfolio_projects")
    .select("id", { count: "exact", head: true })

  if ((count ?? 0) === 0) {
    const rows = DEFAULT_PROJECTS.map((project, index) => ({
      slug: project.slug,
      title: project.title,
      description: project.description,
      image: project.image,
      tech: project.tech,
      link_project: project.linkProject,
      repo: project.repo,
      sort_order: index,
    }))

    const { error } = await client.from("portfolio_projects").insert(rows)
    if (error) {
      throw new Error(error.message)
    }
  }
}

