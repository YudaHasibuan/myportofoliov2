"use client"

import { ExternalLink, FileText, Save, Trash2, Upload } from "lucide-react"
import { ChangeEvent, FormEvent, useState } from "react"
import { Button } from "@/components/ui/button"
import { ProfileConfig } from "@/types/portfolio"

interface ProfileEditorProps {
  profile: ProfileConfig
  canPersist: boolean
  onSave: (nextProfile: ProfileConfig) => Promise<void>
  onUploadImage: (file: File, folder: string) => Promise<string>
}

export default function ProfileEditor({
  profile,
  canPersist,
  onSave,
  onUploadImage,
}: ProfileEditorProps) {
  const [form, setForm] = useState<ProfileConfig>(profile)
  const [saving, setSaving] = useState(false)
  const [uploadingImage, setUploadingImage] = useState(false)
  const [uploadingCv, setUploadingCv] = useState(false)
  const [feedback, setFeedback] = useState<string | null>(null)

  const updateField = (key: keyof ProfileConfig, value: string) => {
    setForm((prev) => ({ ...prev, [key]: value }))
  }

  const handleFileChange = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    setUploadingImage(true)
    setFeedback(null)
    try {
      const url = await onUploadImage(file, "profile")
      updateField("heroImage", url)
      setFeedback("Foto profil berhasil diunggah. Klik Simpan untuk menerapkan.")
    } catch (err) {
      setFeedback(
        err instanceof Error ? err.message : "Gagal mengunggah foto profil."
      )
    } finally {
      setUploadingImage(false)
      e.target.value = ""
    }
  }

  const handleCvChange = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    setUploadingCv(true)
    setFeedback(null)
    try {
      const url = await onUploadImage(file, "cv")
      updateField("cvUrl", url)
      setFeedback("File CV PDF berhasil diunggah. Klik Simpan untuk menerapkan.")
    } catch (err) {
      setFeedback(
        err instanceof Error ? err.message : "Gagal mengunggah file CV."
      )
    } finally {
      setUploadingCv(false)
      e.target.value = ""
    }
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setSaving(true)
    setFeedback(null)
    try {
      await onSave(form)
      setFeedback("Perubahan Hero, Profil & CV berhasil disimpan.")
    } catch (err) {
      setFeedback(
        err instanceof Error ? err.message : "Gagal menyimpan pengaturan."
      )
    } finally {
      setSaving(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid gap-5 md:grid-cols-2">
        <div>
          <label className="mb-1.5 block text-sm font-medium">
            Brand Navbar
          </label>
          <input
            type="text"
            value={form.brandName}
            onChange={(e) => updateField("brandName", e.target.value)}
            className="w-full rounded-lg border border-zinc-300 bg-transparent px-3 py-2 text-sm dark:border-zinc-700"
            required
          />
        </div>

        <div>
          <label className="mb-1.5 block text-sm font-medium">
            Nama Hero (spasi memisah baris)
          </label>
          <input
            type="text"
            value={form.heroName}
            onChange={(e) => updateField("heroName", e.target.value)}
            className="w-full rounded-lg border border-zinc-300 bg-transparent px-3 py-2 text-sm dark:border-zinc-700"
            required
          />
        </div>

        <div>
          <label className="mb-1.5 block text-sm font-medium">
            Teks Berjalan Baris 1
          </label>
          <input
            type="text"
            value={form.parallaxLine1}
            onChange={(e) => updateField("parallaxLine1", e.target.value)}
            className="w-full rounded-lg border border-zinc-300 bg-transparent px-3 py-2 text-sm dark:border-zinc-700"
            required
          />
        </div>

        <div>
          <label className="mb-1.5 block text-sm font-medium">
            Teks Berjalan Baris 2
          </label>
          <input
            type="text"
            value={form.parallaxLine2}
            onChange={(e) => updateField("parallaxLine2", e.target.value)}
            className="w-full rounded-lg border border-zinc-300 bg-transparent px-3 py-2 text-sm dark:border-zinc-700"
            required
          />
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <div>
          <label className="mb-1.5 block text-sm font-medium">
            Lokasi Baris 1
          </label>
          <input
            type="text"
            value={form.locationLine1}
            onChange={(e) => updateField("locationLine1", e.target.value)}
            className="w-full rounded-lg border border-zinc-300 bg-transparent px-3 py-2 text-sm dark:border-zinc-700"
          />
        </div>
        <div>
          <label className="mb-1.5 block text-sm font-medium">
            Lokasi Baris 2
          </label>
          <input
            type="text"
            value={form.locationLine2}
            onChange={(e) => updateField("locationLine2", e.target.value)}
            className="w-full rounded-lg border border-zinc-300 bg-transparent px-3 py-2 text-sm dark:border-zinc-700"
          />
        </div>
        <div>
          <label className="mb-1.5 block text-sm font-medium">
            Lokasi Baris 3
          </label>
          <input
            type="text"
            value={form.locationLine3}
            onChange={(e) => updateField("locationLine3", e.target.value)}
            className="w-full rounded-lg border border-zinc-300 bg-transparent px-3 py-2 text-sm dark:border-zinc-700"
          />
        </div>
      </div>

      <div className="rounded-xl border border-zinc-200 p-4 dark:border-zinc-800">
        <label className="mb-2 block text-sm font-medium">
          Foto Profil Hero
        </label>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
          <img
            src={form.heroImage || "/images/og-images.jpg"}
            alt={form.heroImageAlt || form.heroName}
            className="h-24 w-24 rounded-xl border border-zinc-200 object-cover dark:border-zinc-700"
          />
          <div className="flex-1 space-y-2.5">
            <input
              type="text"
              value={form.heroImage}
              onChange={(e) => updateField("heroImage", e.target.value)}
              placeholder="/images/og-images.jpg atau https://..."
              className="w-full rounded-lg border border-zinc-300 bg-transparent px-3 py-2 text-sm dark:border-zinc-700"
            />
            <div className="flex flex-wrap items-center gap-3">
              <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-zinc-300 px-3 py-1.5 text-xs font-medium hover:bg-zinc-100 dark:border-zinc-700 dark:hover:bg-zinc-800">
                <Upload className="h-3.5 w-3.5" />
                {uploadingImage ? "Mengunggah..." : "Upload Foto"}
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleFileChange}
                  disabled={uploadingImage || !canPersist}
                  className="hidden"
                />
              </label>
              <input
                type="text"
                value={form.heroImageAlt}
                onChange={(e) => updateField("heroImageAlt", e.target.value)}
                placeholder="Alt text gambar"
                className="flex-1 rounded-lg border border-zinc-300 bg-transparent px-3 py-1.5 text-xs dark:border-zinc-700"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="space-y-3 rounded-xl border border-zinc-200 p-4 dark:border-zinc-800">
        <div className="flex items-center gap-2">
          <FileText className="h-4 w-4 text-zinc-500" />
          <div>
            <h3 className="text-sm font-medium">CV / Resume (PDF)</h3>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              Jika diisi, tombol Download CV akan tampil di section About dan Menu Navigasi.
            </p>
          </div>
        </div>

        <div className="grid gap-3 md:grid-cols-3">
          <div className="md:col-span-2">
            <label className="mb-1 block text-xs font-medium">
              URL File CV (PDF)
            </label>
            <input
              type="text"
              value={form.cvUrl}
              onChange={(e) => updateField("cvUrl", e.target.value)}
              placeholder="Kosongkan untuk menyembunyikan tombol CV"
              className="w-full rounded-lg border border-zinc-300 bg-transparent px-3 py-2 text-sm dark:border-zinc-700"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium">
              Label Tombol CV
            </label>
            <input
              type="text"
              value={form.cvLabel}
              onChange={(e) => updateField("cvLabel", e.target.value)}
              placeholder="Download CV"
              className="w-full rounded-lg border border-zinc-300 bg-transparent px-3 py-2 text-sm dark:border-zinc-700"
            />
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-zinc-300 px-3 py-1.5 text-xs font-medium hover:bg-zinc-100 dark:border-zinc-700 dark:hover:bg-zinc-800">
            <Upload className="h-3.5 w-3.5" />
            {uploadingCv ? "Mengunggah PDF..." : "Upload CV PDF (maks 10 MB)"}
            <input
              type="file"
              accept="application/pdf"
              onChange={handleCvChange}
              disabled={uploadingCv || !canPersist}
              className="hidden"
            />
          </label>

          {form.cvUrl && (
            <>
              <a
                href={form.cvUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-lg border border-zinc-300 px-3 py-1.5 text-xs font-medium hover:bg-zinc-100 dark:border-zinc-700 dark:hover:bg-zinc-800"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                Lihat PDF
              </a>
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => updateField("cvUrl", "")}
                className="gap-1 text-xs text-red-500"
              >
                <Trash2 className="h-3.5 w-3.5" />
                Hapus CV
              </Button>
            </>
          )}
        </div>
      </div>

      {feedback && (
        <p className="rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-2 text-xs dark:border-zinc-800 dark:bg-zinc-900">
          {feedback}
        </p>
      )}

      <div className="flex justify-end">
        <Button type="submit" disabled={saving || !canPersist} className="gap-2">
          <Save className="h-4 w-4" />
          {saving ? "Menyimpan..." : "Simpan Hero, Profil & CV"}
        </Button>
      </div>
    </form>
  )
}
