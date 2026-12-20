"use client"

import {
  AlertCircle,
  CheckCircle2,
  Database,
  ExternalLink,
  LogOut,
  RefreshCw,
} from "lucide-react"
import Link from "next/link"
import { useCallback, useEffect, useState } from "react"
import ThemeSwitcher from "@/components/ThemeSwitcher"
import { Button } from "@/components/ui/button"
import {
  AboutConfig,
  PortfolioData,
  ProfileConfig,
  SeoConfig,
  SocialsConfig,
  WidgetsConfig,
} from "@/types/portfolio"
import AboutEditor from "./AboutEditor"
import AdminLogin from "./AdminLogin"
import ExperienceEditor from "./ExperienceEditor"
import InboxViewer from "./InboxViewer"
import ProfileEditor from "./ProfileEditor"
import ProjectsEditor from "./ProjectsEditor"
import SiteSettingsEditor from "./SiteSettingsEditor"

interface SupabaseStatus {
  configured: boolean
  tablesReady: boolean
  hasSettings: boolean
  projectCount: number
  experienceCount?: number
  unreadMessages?: number
  error: string | null
}

interface AdminSessionResponse {
  authenticated: boolean
  usingDefaultPassword: boolean
  supabase?: SupabaseStatus
  portfolio?: PortfolioData
}

type AdminTab =
  | "profile"
  | "about"
  | "experience"
  | "projects"
  | "site"
  | "inbox"

export default function AdminDashboard() {
  const [loading, setLoading] = useState(true)
  const [session, setSession] = useState<AdminSessionResponse | null>(null)
  const [activeTab, setActiveTab] = useState<AdminTab>("profile")
  const [seeding, setSeeding] = useState(false)
  const [seedMessage, setSeedMessage] = useState<string | null>(null)

  const loadSession = useCallback(async () => {
    setLoading(true)
    try {
      const res = await fetch("/api/admin/login", { cache: "no-store" })
      const data = (await res.json()) as AdminSessionResponse
      setSession(data)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    void loadSession()
  }, [loadSession])

  const handleLogout = async () => {
    await fetch("/api/admin/login", { method: "DELETE" })
    await loadSession()
  }

  const handleUploadImage = async (file: File, folder: string) => {
    const formData = new FormData()
    formData.append("file", file)
    formData.append("folder", folder)

    const res = await fetch("/api/admin/upload", {
      method: "POST",
      body: formData,
    })
    const data = (await res.json()) as { url?: string; error?: string }
    if (!res.ok || !data.url) {
      throw new Error(data.error || "Upload gagal.")
    }
    return data.url
  }

  const saveSettings = async (input: {
    profile: ProfileConfig
    about: AboutConfig
    seo: SeoConfig
    socials: SocialsConfig
    widgets: WidgetsConfig
  }) => {
    const res = await fetch("/api/admin/settings", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(input),
    })
    const data = (await res.json()) as { error?: string }
    if (!res.ok) {
      throw new Error(data.error || "Gagal menyimpan.")
    }
    await loadSession()
  }

  const handleSeed = async () => {
    setSeeding(true)
    setSeedMessage(null)
    try {
      const res = await fetch("/api/admin/seed", { method: "POST" })
      const data = (await res.json()) as { error?: string }
      if (!res.ok) {
        throw new Error(data.error || "Seed gagal.")
      }
      setSeedMessage("Data bawaan berhasil disinkronkan ke Supabase.")
      await loadSession()
    } catch (err) {
      setSeedMessage(err instanceof Error ? err.message : "Seed gagal.")
    } finally {
      setSeeding(false)
    }
  }

  if (loading && !session) {
    return (
      <div className="flex min-h-screen items-center justify-center text-sm text-zinc-500">
        Memuat dashboard admin...
      </div>
    )
  }

  if (!session?.authenticated || !session.portfolio) {
    return (
      <AdminLogin
        usingDefaultPassword={Boolean(session?.usingDefaultPassword)}
        onSuccess={loadSession}
      />
    )
  }

  const { portfolio, supabase, usingDefaultPassword } = session
  const canPersist = Boolean(supabase?.configured && supabase?.tablesReady)
  const needsSeed =
    canPersist && (!supabase?.hasSettings || (supabase?.projectCount ?? 0) === 0)
  const unreadCount = supabase?.unreadMessages ?? 0

  return (
    <div className="min-h-screen bg-zinc-50 px-4 py-8 text-zinc-900 dark:bg-neutral-900 dark:text-zinc-100 sm:px-8">
      <div className="mx-auto max-w-5xl space-y-6">
        <header className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm dark:border-zinc-800 dark:bg-zinc-950">
          <div>
            <h1 className="text-xl font-bold">Dashboard Portfolio Dinamis</h1>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              Kelola Hero &amp; Profil, About &amp; Skills, Projects, SEO &amp; Sosial, serta Inbox Pesan.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <ThemeSwitcher />
            <Link href="/" target="_blank">
              <Button variant="outline" size="sm" className="gap-1.5">
                <ExternalLink className="h-3.5 w-3.5" />
                Lihat Website
              </Button>
            </Link>
            <Button
              variant="ghost"
              size="sm"
              onClick={handleLogout}
              className="gap-1.5 text-red-600 hover:text-red-700 dark:text-red-400"
            >
              <LogOut className="h-3.5 w-3.5" />
              Keluar
            </Button>
          </div>
        </header>

        {usingDefaultPassword && (
          <div className="rounded-xl border border-amber-300 bg-amber-50 px-4 py-3 text-xs text-amber-900 dark:border-amber-800/70 dark:bg-amber-950/40 dark:text-amber-200">
            Peringatan: Anda masih memakai password default development (<code>admin123</code>). Tambahkan{" "}
            <code>ADMIN_PASSWORD</code> di <code>.env.local</code> sebelum deploy ke produksi.
          </div>
        )}

        <div className="rounded-2xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-950">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              {canPersist ? (
                <CheckCircle2 className="h-5 w-5 text-emerald-500" />
              ) : (
                <AlertCircle className="h-5 w-5 text-amber-500" />
              )}
              <div className="text-xs">
                <p className="font-semibold">
                  {canPersist
                    ? "Terhubung ke Supabase Cloud"
                    : "Mode Fallback Lokal (Database Cloud belum siap)"}
                </p>
                <p className="text-zinc-500 dark:text-zinc-400">
                  {!supabase?.configured
                    ? "Isi NEXT_PUBLIC_SUPABASE_URL, NEXT_PUBLIC_SUPABASE_ANON_KEY, dan SUPABASE_SERVICE_ROLE_KEY di .env.local untuk mengaktifkan penyimpanan cloud."
                    : !supabase?.tablesReady
                      ? `Tabel Supabase belum ditemukan (${supabase.error || "jalankan supabase/schema.sql di SQL Editor Supabase"}).`
                      : `Sumber data aktif: ${portfolio.source === "supabase" ? "Supabase" : "Fallback Default"} (${supabase.projectCount} proyek di database).`}
                </p>
              </div>
            </div>

            {needsSeed && (
              <Button
                type="button"
                size="sm"
                variant="outline"
                onClick={handleSeed}
                disabled={seeding}
                className="gap-1.5"
              >
                <Database className="h-3.5 w-3.5" />
                {seeding ? "Menyinkronkan..." : "Seed Data Awal ke Supabase"}
              </Button>
            )}

            {canPersist && !needsSeed && (
              <Button
                type="button"
                size="sm"
                variant="ghost"
                onClick={() => void loadSession()}
                className="gap-1.5 text-xs"
              >
                <RefreshCw className="h-3.5 w-3.5" />
                Refresh
              </Button>
            )}
          </div>
          {seedMessage && (
            <p className="mt-2 text-xs text-emerald-600 dark:text-emerald-400">
              {seedMessage}
            </p>
          )}
        </div>

        <div className="flex flex-wrap gap-2">
          {(
            [
              { id: "profile", label: "Hero, Profil & CV" },
              { id: "about", label: "About & Skills" },
              { id: "experience", label: "Experience" },
              { id: "projects", label: "Projects" },
              { id: "site", label: "SEO, Sosial & Widget" },
              { id: "inbox", label: "Inbox Pesan", badge: unreadCount },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-medium transition ${
                activeTab === tab.id
                  ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900"
                  : "border border-zinc-200 bg-white text-zinc-600 hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300 dark:hover:bg-zinc-900"
              }`}
            >
              <span>{tab.label}</span>
              {"badge" in tab && tab.badge > 0 && (
                <span className="rounded-full bg-emerald-500 px-1.5 py-0.5 text-[10px] font-bold text-white">
                  {tab.badge}
                </span>
              )}
            </button>
          ))}
        </div>

        <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-950">
          {activeTab === "profile" && (
            <ProfileEditor
              profile={portfolio.profile}
              canPersist={canPersist}
              onUploadImage={handleUploadImage}
              onSave={(nextProfile) =>
                saveSettings({
                  profile: nextProfile,
                  about: portfolio.about,
                  seo: portfolio.seo,
                  socials: portfolio.socials,
                  widgets: portfolio.widgets,
                })
              }
            />
          )}

          {activeTab === "about" && (
            <AboutEditor
              about={portfolio.about}
              canPersist={canPersist}
              onSave={(nextAbout) =>
                saveSettings({
                  profile: portfolio.profile,
                  about: nextAbout,
                  seo: portfolio.seo,
                  socials: portfolio.socials,
                  widgets: portfolio.widgets,
                })
              }
            />
          )}

          {activeTab === "experience" && (
            <ExperienceEditor
              experiences={portfolio.experiences}
              canPersist={canPersist}
              onRefresh={loadSession}
            />
          )}

          {activeTab === "projects" && (
            <ProjectsEditor
              projects={portfolio.projects}
              canPersist={canPersist}
              onRefresh={loadSession}
              onUploadImage={handleUploadImage}
            />
          )}

          {activeTab === "site" && (
            <SiteSettingsEditor
              seo={portfolio.seo}
              socials={portfolio.socials}
              widgets={portfolio.widgets}
              canPersist={canPersist}
              onUploadImage={handleUploadImage}
              onSave={(next) =>
                saveSettings({
                  profile: portfolio.profile,
                  about: portfolio.about,
                  seo: next.seo,
                  socials: next.socials,
                  widgets: next.widgets,
                })
              }
            />
          )}

          {activeTab === "inbox" && (
            <InboxViewer
              canPersist={canPersist}
              onUnreadChange={loadSession}
            />
          )}
        </div>
      </div>
    </div>
  )
}
