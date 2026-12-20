"use client"

import {
  ArrowDown,
  ArrowUp,
  ExternalLink,
  FileText,
  Github,
  Pencil,
  Plus,
  Save,
  Trash2,
  Upload,
  X,
} from "lucide-react"
import Link from "next/link"
import { ChangeEvent, FormEvent, useState } from "react"
import { Button } from "@/components/ui/button"
import { ProjectItem } from "@/types/portfolio"

interface ProjectsEditorProps {
  projects: ProjectItem[]
  canPersist: boolean
  onRefresh: () => Promise<void>
  onUploadImage: (file: File, folder: string) => Promise<string>
}

interface ProjectFormState {
  id?: string
  slug: string
  category: string
  title: string
  role: string
  period: string
  description: string
  caseStudy: string
  highlightsText: string
  image: string
  galleryText: string
  techInput: string
  linkProject: string
  repo: string
}

const EMPTY_FORM: ProjectFormState = {
  slug: "",
  category: "Web Dev",
  title: "",
  role: "",
  period: "",
  description: "",
  caseStudy: "",
  highlightsText: "",
  image: "/images/project-1.png",
  galleryText: "",
  techInput: "",
  linkProject: "",
  repo: "",
}

export default function ProjectsEditor({
  projects,
  canPersist,
  onRefresh,
  onUploadImage,
}: ProjectsEditorProps) {
  const [editing, setEditing] = useState<ProjectFormState | null>(null)
  const [saving, setSaving] = useState(false)
  const [uploading, setUploading] = useState(false)
  const [uploadingGallery, setUploadingGallery] = useState(false)
  const [feedback, setFeedback] = useState<string | null>(null)

  const openCreate = () => {
    setFeedback(null)
    setEditing({ ...EMPTY_FORM })
  }

  const openEdit = (project: ProjectItem) => {
    setFeedback(null)
    setEditing({
      id: project.id,
      slug: project.slug,
      category: project.category || "Web Dev",
      title: project.title,
      role: project.role || "",
      period: project.period || "",
      description: project.description,
      caseStudy: project.caseStudy || "",
      highlightsText: (project.highlights || []).join("\n"),
      image: project.image,
      galleryText: (project.gallery || []).join("\n"),
      techInput: project.tech.join(", "),
      linkProject: project.linkProject,
      repo: project.repo,
    })
  }

  const handleUpload = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file || !editing) return

    setUploading(true)
    setFeedback(null)
    try {
      const url = await onUploadImage(file, "projects")
      setEditing((prev) => (prev ? { ...prev, image: url } : null))
      setFeedback("Gambar utama proyek berhasil diunggah.")
    } catch (err) {
      setFeedback(
        err instanceof Error ? err.message : "Gagal mengunggah gambar."
      )
    } finally {
      setUploading(false)
      e.target.value = ""
    }
  }

  const handleGalleryUpload = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file || !editing) return

    setUploadingGallery(true)
    setFeedback(null)
    try {
      const url = await onUploadImage(file, "projects-gallery")
      setEditing((prev) => {
        if (!prev) return null
        const existing = prev.galleryText
          .split("\n")
          .map((x) => x.trim())
          .filter(Boolean)
        return { ...prev, galleryText: [...existing, url].join("\n") }
      })
      setFeedback("Screenshot ditambahkan ke galeri proyek.")
    } catch (err) {
      setFeedback(
        err instanceof Error ? err.message : "Gagal mengunggah screenshot."
      )
    } finally {
      setUploadingGallery(false)
      e.target.value = ""
    }
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    if (!editing) return

    setSaving(true)
    setFeedback(null)

    const payload = {
      slug: editing.slug,
      category: editing.category || "Web Dev",
      title: editing.title,
      role: editing.role,
      period: editing.period,
      description: editing.description,
      caseStudy: editing.caseStudy,
      highlights: editing.highlightsText
        .split("\n")
        .map((line) => line.trim())
        .filter(Boolean),
      image: editing.image,
      gallery: editing.galleryText
        .split("\n")
        .map((line) => line.trim())
        .filter(Boolean),
      tech: editing.techInput
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean),
      linkProject: editing.linkProject,
      repo: editing.repo,
    }

    try {
      const url = editing.id
        ? `/api/admin/projects/${editing.id}`
        : "/api/admin/projects"
      const method = editing.id ? "PATCH" : "POST"

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      })
      const data = (await res.json()) as { error?: string }

      if (!res.ok) {
        throw new Error(data.error || "Gagal menyimpan proyek.")
      }

      setEditing(null)
      await onRefresh()
      setFeedback(
        editing.id ? "Proyek berhasil diperbarui." : "Proyek baru ditambahkan."
      )
    } catch (err) {
      setFeedback(
        err instanceof Error ? err.message : "Gagal menyimpan proyek."
      )
    } finally {
      setSaving(false)
    }
  }

  const handleDelete = async (project: ProjectItem) => {
    if (!confirm(`Hapus proyek "${project.title}"?`)) return
    setFeedback(null)

    try {
      const res = await fetch(`/api/admin/projects/${project.id}`, {
        method: "DELETE",
      })
      const data = (await res.json()) as { error?: string }
      if (!res.ok) {
        throw new Error(data.error || "Gagal menghapus proyek.")
      }
      await onRefresh()
      setFeedback("Proyek dihapus.")
    } catch (err) {
      setFeedback(
        err instanceof Error ? err.message : "Gagal menghapus proyek."
      )
    }
  }

  const handleMove = async (index: number, direction: -1 | 1) => {
    const targetIndex = index + direction
    if (targetIndex < 0 || targetIndex >= projects.length) return

    const reordered = [...projects]
    const [moved] = reordered.splice(index, 1)
    reordered.splice(targetIndex, 0, moved)

    try {
      const res = await fetch("/api/admin/projects", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ orderedIds: reordered.map((p) => p.id) }),
      })
      const data = (await res.json()) as { error?: string }
      if (!res.ok) {
        throw new Error(data.error || "Gagal mengurutkan proyek.")
      }
      await onRefresh()
    } catch (err) {
      setFeedback(
        err instanceof Error ? err.message : "Gagal mengurutkan proyek."
      )
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="text-base font-semibold">
            Daftar Proyek ({projects.length})
          </h3>
          <p className="text-xs text-zinc-500 dark:text-zinc-400">
            Kelola proyek, kategori filter, studi kasus (/projects/[slug]), dan galeri screenshot.
          </p>
        </div>
        <Button
          type="button"
          onClick={openCreate}
          disabled={!canPersist}
          className="gap-2"
        >
          <Plus className="h-4 w-4" />
          Tambah Proyek
        </Button>
      </div>

      {feedback && (
        <p className="rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-2 text-xs dark:border-zinc-800 dark:bg-zinc-900">
          {feedback}
        </p>
      )}

      {editing && (
        <form
          onSubmit={handleSubmit}
          className="space-y-4 rounded-xl border border-zinc-300 bg-zinc-50/70 p-5 dark:border-zinc-700 dark:bg-zinc-900/60"
        >
          <div className="flex items-center justify-between">
            <h4 className="text-sm font-semibold">
              {editing.id ? "Edit Proyek" : "Proyek Baru"}
            </h4>
            <Button
              type="button"
              variant="ghost"
              size="icon"
              onClick={() => setEditing(null)}
            >
              <X className="h-4 w-4" />
            </Button>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-medium">
                Judul Proyek
              </label>
              <input
                type="text"
                value={editing.title}
                onChange={(e) =>
                  setEditing({ ...editing, title: e.target.value })
                }
                required
                className="w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm dark:border-zinc-700 dark:bg-zinc-950"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-medium">
                Slug URL (/projects/slug)
              </label>
              <input
                type="text"
                value={editing.slug}
                onChange={(e) =>
                  setEditing({ ...editing, slug: e.target.value })
                }
                placeholder="otomatis dari judul jika kosong"
                className="w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm dark:border-zinc-700 dark:bg-zinc-950"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-medium">
                Kategori (untuk filter)
              </label>
              <input
                type="text"
                value={editing.category}
                onChange={(e) =>
                  setEditing({ ...editing, category: e.target.value })
                }
                placeholder="Web Dev / AI / ML / Cyber Security"
                className="w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm dark:border-zinc-700 dark:bg-zinc-950"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="mb-1 block text-xs font-medium">Peran</label>
                <input
                  type="text"
                  value={editing.role}
                  onChange={(e) =>
                    setEditing({ ...editing, role: e.target.value })
                  }
                  placeholder="Frontend Dev"
                  className="w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm dark:border-zinc-700 dark:bg-zinc-950"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium">Tahun</label>
                <input
                  type="text"
                  value={editing.period}
                  onChange={(e) =>
                    setEditing({ ...editing, period: e.target.value })
                  }
                  placeholder="2024"
                  className="w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm dark:border-zinc-700 dark:bg-zinc-950"
                />
              </div>
            </div>
          </div>

          <div>
            <label className="mb-1 block text-xs font-medium">
              Ringkasan Deskripsi (tampil di kartu beranda)
            </label>
            <textarea
              rows={2}
              value={editing.description}
              onChange={(e) =>
                setEditing({ ...editing, description: e.target.value })
              }
              required
              className="w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm dark:border-zinc-700 dark:bg-zinc-950"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-medium">
              Studi Kasus &amp; Detail Lengkap (tampil di /projects/[slug])
            </label>
            <textarea
              rows={4}
              value={editing.caseStudy}
              onChange={(e) =>
                setEditing({ ...editing, caseStudy: e.target.value })
              }
              placeholder="Jelaskan masalah yang diselesaikan, arsitektur, dan hasil proyek..."
              className="w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm dark:border-zinc-700 dark:bg-zinc-950"
            />
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-medium">
                Fitur Utama / Highlights (1 baris = 1 poin)
              </label>
              <textarea
                rows={3}
                value={editing.highlightsText}
                onChange={(e) =>
                  setEditing({ ...editing, highlightsText: e.target.value })
                }
                placeholder="Autentikasi aman&#10;Integrasi API real-time"
                className="w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm dark:border-zinc-700 dark:bg-zinc-950"
              />
            </div>

            <div>
              <div className="mb-1 flex items-center justify-between">
                <label className="text-xs font-medium">
                  Galeri Screenshot (1 URL per baris)
                </label>
                <label className="inline-flex cursor-pointer items-center gap-1 text-[11px] font-medium underline">
                  <Upload className="h-3 w-3" />
                  {uploadingGallery ? "Mengunggah..." : "Upload Screenshot"}
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleGalleryUpload}
                    disabled={uploadingGallery || !canPersist}
                    className="hidden"
                  />
                </label>
              </div>
              <textarea
                rows={3}
                value={editing.galleryText}
                onChange={(e) =>
                  setEditing({ ...editing, galleryText: e.target.value })
                }
                placeholder="https://..."
                className="w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm dark:border-zinc-700 dark:bg-zinc-950"
              />
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-medium">
                Tech Stack (pisahkan dengan koma)
              </label>
              <input
                type="text"
                value={editing.techInput}
                onChange={(e) =>
                  setEditing({ ...editing, techInput: e.target.value })
                }
                placeholder="React, Next.js, TailwindCSS"
                className="w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm dark:border-zinc-700 dark:bg-zinc-950"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-medium">
                URL Gambar Cover / Path
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={editing.image}
                  onChange={(e) =>
                    setEditing({ ...editing, image: e.target.value })
                  }
                  className="w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm dark:border-zinc-700 dark:bg-zinc-950"
                />
                <label className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-lg border border-zinc-300 bg-white px-3 py-2 text-xs font-medium hover:bg-zinc-100 dark:border-zinc-700 dark:bg-zinc-950 dark:hover:bg-zinc-800">
                  <Upload className="h-3.5 w-3.5" />
                  {uploading ? "..." : "Upload"}
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleUpload}
                    disabled={uploading || !canPersist}
                    className="hidden"
                  />
                </label>
              </div>
            </div>

            <div>
              <label className="mb-1 block text-xs font-medium">
                Link Demo / Live Project
              </label>
              <input
                type="url"
                value={editing.linkProject}
                onChange={(e) =>
                  setEditing({ ...editing, linkProject: e.target.value })
                }
                placeholder="https://..."
                className="w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm dark:border-zinc-700 dark:bg-zinc-950"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-medium">
                Link Repository GitHub
              </label>
              <input
                type="url"
                value={editing.repo}
                onChange={(e) =>
                  setEditing({ ...editing, repo: e.target.value })
                }
                placeholder="https://github.com/..."
                className="w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm dark:border-zinc-700 dark:bg-zinc-950"
              />
            </div>
          </div>

          <div className="flex justify-end gap-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => setEditing(null)}
            >
              Batal
            </Button>
            <Button type="submit" disabled={saving || !canPersist} className="gap-2">
              <Save className="h-4 w-4" />
              {saving ? "Menyimpan..." : "Simpan Proyek"}
            </Button>
          </div>
        </form>
      )}

      <div className="space-y-3">
        {projects.map((project, index) => (
          <div
            key={project.id}
            className="flex flex-col gap-4 rounded-xl border border-zinc-200 p-4 dark:border-zinc-800 sm:flex-row sm:items-center"
          >
            <img
              src={project.image || "/images/project-1.png"}
              alt={project.title}
              className="h-24 w-full rounded-lg border border-zinc-200 object-cover dark:border-zinc-700 sm:w-36"
            />
            <div className="min-w-0 flex-1 space-y-1.5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-zinc-200 px-2.5 py-0.5 text-[10px] font-semibold dark:bg-zinc-800">
                  {project.category || "Web Dev"}
                </span>
                {project.period && (
                  <span className="text-[11px] text-zinc-500">
                    {project.period}
                  </span>
                )}
              </div>
              <h4 className="truncate text-sm font-semibold">{project.title}</h4>
              <p className="line-clamp-2 text-xs text-zinc-500 dark:text-zinc-400">
                {project.description}
              </p>
              <div className="flex flex-wrap gap-1.5">
                {project.tech.map((t, i) => (
                  <span
                    key={i}
                    className="rounded-md bg-zinc-100 px-2 py-0.5 text-[11px] font-medium dark:bg-zinc-800"
                  >
                    {t}
                  </span>
                ))}
              </div>
              <div className="flex flex-wrap items-center gap-3 pt-1 text-xs text-zinc-500">
                <Link
                  href={`/projects/${project.slug}`}
                  target="_blank"
                  className="inline-flex items-center gap-1 hover:underline"
                >
                  <FileText className="h-3.5 w-3.5" /> Studi Kasus
                </Link>
                {project.repo && (
                  <a
                    href={project.repo}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 hover:underline"
                  >
                    <Github className="h-3.5 w-3.5" /> Repo
                  </a>
                )}
                {project.linkProject && (
                  <a
                    href={project.linkProject}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 hover:underline"
                  >
                    <ExternalLink className="h-3.5 w-3.5" /> Demo
                  </a>
                )}
              </div>
            </div>

            <div className="flex items-center gap-1 self-end sm:self-center">
              <Button
                type="button"
                variant="ghost"
                size="icon"
                disabled={!canPersist || index === 0}
                onClick={() => handleMove(index, -1)}
                title="Geser ke atas"
              >
                <ArrowUp className="h-4 w-4" />
              </Button>
              <Button
                type="button"
                variant="ghost"
                size="icon"
                disabled={!canPersist || index === projects.length - 1}
                onClick={() => handleMove(index, 1)}
                title="Geser ke bawah"
              >
                <ArrowDown className="h-4 w-4" />
              </Button>
              <Button
                type="button"
                variant="outline"
                size="icon"
                disabled={!canPersist}
                onClick={() => openEdit(project)}
                title="Edit proyek"
              >
                <Pencil className="h-4 w-4" />
              </Button>
              <Button
                type="button"
                variant="ghost"
                size="icon"
                disabled={!canPersist}
                onClick={() => handleDelete(project)}
                title="Hapus proyek"
              >
                <Trash2 className="h-4 w-4 text-red-500" />
              </Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
