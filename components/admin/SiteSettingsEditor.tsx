"use client"

import { Save, Upload } from "lucide-react"
import { ChangeEvent, FormEvent, useState } from "react"
import { Button } from "@/components/ui/button"
import { SeoConfig, SocialsConfig, WidgetsConfig } from "@/types/portfolio"

interface SiteSettingsEditorProps {
  seo: SeoConfig
  socials: SocialsConfig
  widgets: WidgetsConfig
  canPersist: boolean
  onUploadImage: (file: File, folder: string) => Promise<string>
  onSave: (next: {
    seo: SeoConfig
    socials: SocialsConfig
    widgets: WidgetsConfig
  }) => Promise<void>
}

export default function SiteSettingsEditor({
  seo,
  socials,
  widgets,
  canPersist,
  onUploadImage,
  onSave,
}: SiteSettingsEditorProps) {
  const [seoForm, setSeoForm] = useState<SeoConfig>(seo)
  const [keywordsText, setKeywordsText] = useState(seo.keywords.join(", "))
  const [socialsForm, setSocialsForm] = useState<SocialsConfig>(socials)
  const [widgetsForm, setWidgetsForm] = useState<WidgetsConfig>(widgets)
  const [saving, setSaving] = useState(false)
  const [uploading, setUploading] = useState(false)
  const [feedback, setFeedback] = useState<string | null>(null)

  const handleOgUpload = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    setUploading(true)
    setFeedback(null)
    try {
      const url = await onUploadImage(file, "seo")
      setSeoForm((prev) => ({ ...prev, ogImage: url }))
      setFeedback("Gambar OG berhasil diunggah. Klik Simpan untuk menerapkan.")
    } catch (err) {
      setFeedback(
        err instanceof Error ? err.message : "Gagal mengunggah gambar OG."
      )
    } finally {
      setUploading(false)
      e.target.value = ""
    }
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setSaving(true)
    setFeedback(null)

    try {
      const nextSeo: SeoConfig = {
        ...seoForm,
        keywords: keywordsText
          .split(",")
          .map((k) => k.trim())
          .filter(Boolean),
      }
      await onSave({
        seo: nextSeo,
        socials: socialsForm,
        widgets: widgetsForm,
      })
      setSeoForm(nextSeo)
      setFeedback("Pengaturan SEO, Sosial Media & Widget berhasil disimpan.")
    } catch (err) {
      setFeedback(
        err instanceof Error ? err.message : "Gagal menyimpan pengaturan."
      )
    } finally {
      setSaving(false)
    }
  }

  const toggleWidget = (key: keyof WidgetsConfig) => {
    setWidgetsForm((prev) => ({ ...prev, [key]: !prev[key] }))
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      <section className="space-y-4">
        <div>
          <h3 className="text-sm font-semibold">Tampilan Widget & Preloader</h3>
          <p className="text-xs text-zinc-500 dark:text-zinc-400">
            Aktifkan atau sembunyikan widget pihak ketiga dan preloader awal.
          </p>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {(
            [
              { key: "showPreloader", label: "Preloader Animasi Awal" },
              { key: "showGithubGraph", label: "GitHub Contribution Graph" },
              { key: "showSpotify", label: "Widget Spotify Now Playing" },
              { key: "showTiktok", label: "Widget TikTok Embed" },
              { key: "showDiscord", label: "Widget Discord Server" },
            ] as const
          ).map((item) => (
            <label
              key={item.key}
              className="flex cursor-pointer items-center justify-between rounded-xl border border-zinc-200 px-4 py-3 text-sm dark:border-zinc-800"
            >
              <span>{item.label}</span>
              <input
                type="checkbox"
                checked={widgetsForm[item.key]}
                onChange={() => toggleWidget(item.key)}
                className="h-4 w-4 accent-zinc-900 dark:accent-zinc-100"
              />
            </label>
          ))}
        </div>
      </section>

      <section className="space-y-4">
        <div>
          <h3 className="text-sm font-semibold">Link Sosial Media & Integrasi</h3>
          <p className="text-xs text-zinc-500 dark:text-zinc-400">
            Dipakai di Navbar Menu, Section Contact, tombol More Projects, dan Widget.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <div>
            <label className="mb-1 block text-xs font-medium">GitHub URL</label>
            <input
              type="url"
              value={socialsForm.githubUrl}
              onChange={(e) =>
                setSocialsForm({ ...socialsForm, githubUrl: e.target.value })
              }
              className="w-full rounded-lg border border-zinc-300 bg-transparent px-3 py-2 text-sm dark:border-zinc-700"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium">LinkedIn URL</label>
            <input
              type="url"
              value={socialsForm.linkedinUrl}
              onChange={(e) =>
                setSocialsForm({ ...socialsForm, linkedinUrl: e.target.value })
              }
              className="w-full rounded-lg border border-zinc-300 bg-transparent px-3 py-2 text-sm dark:border-zinc-700"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium">Instagram URL</label>
            <input
              type="url"
              value={socialsForm.instagramUrl}
              onChange={(e) =>
                setSocialsForm({ ...socialsForm, instagramUrl: e.target.value })
              }
              className="w-full rounded-lg border border-zinc-300 bg-transparent px-3 py-2 text-sm dark:border-zinc-700"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium">Email Publik</label>
            <input
              type="email"
              value={socialsForm.email}
              onChange={(e) =>
                setSocialsForm({ ...socialsForm, email: e.target.value })
              }
              className="w-full rounded-lg border border-zinc-300 bg-transparent px-3 py-2 text-sm dark:border-zinc-700"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium">TikTok URL</label>
            <input
              type="url"
              value={socialsForm.tiktokUrl}
              onChange={(e) =>
                setSocialsForm({ ...socialsForm, tiktokUrl: e.target.value })
              }
              className="w-full rounded-lg border border-zinc-300 bg-transparent px-3 py-2 text-sm dark:border-zinc-700"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium">
              TikTok Username (untuk embed)
            </label>
            <input
              type="text"
              value={socialsForm.tiktokUniqueId}
              onChange={(e) =>
                setSocialsForm({
                  ...socialsForm,
                  tiktokUniqueId: e.target.value,
                })
              }
              placeholder="contoh: code_byte_.code"
              className="w-full rounded-lg border border-zinc-300 bg-transparent px-3 py-2 text-sm dark:border-zinc-700"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium">
              Spotify Artist / Profile URL
            </label>
            <input
              type="url"
              value={socialsForm.spotifyUrl}
              onChange={(e) =>
                setSocialsForm({ ...socialsForm, spotifyUrl: e.target.value })
              }
              placeholder="https://open.spotify.com/artist/..."
              className="w-full rounded-lg border border-zinc-300 bg-transparent px-3 py-2 text-sm dark:border-zinc-700"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium">
              Discord Server Guild ID
            </label>
            <input
              type="text"
              value={socialsForm.discordGuildId}
              onChange={(e) =>
                setSocialsForm({
                  ...socialsForm,
                  discordGuildId: e.target.value,
                })
              }
              className="w-full rounded-lg border border-zinc-300 bg-transparent px-3 py-2 text-sm dark:border-zinc-700"
            />
          </div>
        </div>
      </section>

      <section className="space-y-4">
        <div>
          <h3 className="text-sm font-semibold">Metadata &amp; SEO Website</h3>
          <p className="text-xs text-zinc-500 dark:text-zinc-400">
            Mengatur judul tab browser, deskripsi Google, Open Graph, dan Twitter Card.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <div>
            <label className="mb-1 block text-xs font-medium">Site Title</label>
            <input
              type="text"
              value={seoForm.siteTitle}
              onChange={(e) =>
                setSeoForm({ ...seoForm, siteTitle: e.target.value })
              }
              required
              className="w-full rounded-lg border border-zinc-300 bg-transparent px-3 py-2 text-sm dark:border-zinc-700"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium">
              Title Template
            </label>
            <input
              type="text"
              value={seoForm.titleTemplate}
              onChange={(e) =>
                setSeoForm({ ...seoForm, titleTemplate: e.target.value })
              }
              placeholder="M Yuda Hasibuan | %s"
              className="w-full rounded-lg border border-zinc-300 bg-transparent px-3 py-2 text-sm dark:border-zinc-700"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium">Site URL</label>
            <input
              type="url"
              value={seoForm.siteUrl}
              onChange={(e) =>
                setSeoForm({ ...seoForm, siteUrl: e.target.value })
              }
              className="w-full rounded-lg border border-zinc-300 bg-transparent px-3 py-2 text-sm dark:border-zinc-700"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium">
              Twitter / X Handle
            </label>
            <input
              type="text"
              value={seoForm.twitterHandle}
              onChange={(e) =>
                setSeoForm({ ...seoForm, twitterHandle: e.target.value })
              }
              placeholder="@username"
              className="w-full rounded-lg border border-zinc-300 bg-transparent px-3 py-2 text-sm dark:border-zinc-700"
            />
          </div>
        </div>

        <div>
          <label className="mb-1 block text-xs font-medium">
            Meta Description
          </label>
          <textarea
            rows={2}
            value={seoForm.description}
            onChange={(e) =>
              setSeoForm({ ...seoForm, description: e.target.value })
            }
            className="w-full rounded-lg border border-zinc-300 bg-transparent px-3 py-2 text-sm dark:border-zinc-700"
          />
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <div>
            <label className="mb-1 block text-xs font-medium">
              Keywords (pisahkan dengan koma)
            </label>
            <input
              type="text"
              value={keywordsText}
              onChange={(e) => setKeywordsText(e.target.value)}
              className="w-full rounded-lg border border-zinc-300 bg-transparent px-3 py-2 text-sm dark:border-zinc-700"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium">
              OG Share Image
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                value={seoForm.ogImage}
                onChange={(e) =>
                  setSeoForm({ ...seoForm, ogImage: e.target.value })
                }
                className="w-full rounded-lg border border-zinc-300 bg-transparent px-3 py-2 text-sm dark:border-zinc-700"
              />
              <label className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-lg border border-zinc-300 px-3 py-2 text-xs font-medium hover:bg-zinc-100 dark:border-zinc-700 dark:hover:bg-zinc-800">
                <Upload className="h-3.5 w-3.5" />
                {uploading ? "..." : "Upload"}
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleOgUpload}
                  disabled={uploading || !canPersist}
                  className="hidden"
                />
              </label>
            </div>
          </div>
        </div>
      </section>

      {feedback && (
        <p className="rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-2 text-xs dark:border-zinc-800 dark:bg-zinc-900">
          {feedback}
        </p>
      )}

      <div className="flex justify-end">
        <Button type="submit" disabled={saving || !canPersist} className="gap-2">
          <Save className="h-4 w-4" />
          {saving ? "Menyimpan..." : "Simpan SEO, Sosial & Widget"}
        </Button>
      </div>
    </form>
  )
}

