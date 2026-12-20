"use client"

import {
  ArrowDown,
  ArrowUp,
  Pencil,
  Plus,
  Save,
  Trash2,
  X,
} from "lucide-react"
import { FormEvent, useState } from "react"
import { Button } from "@/components/ui/button"
import { ExperienceCategory, ExperienceItem } from "@/types/portfolio"

interface ExperienceEditorProps {
  experiences: ExperienceItem[]
  canPersist: boolean
  onRefresh: () => Promise<void>
}

interface ExperienceFormState {
  id?: string
  category: ExperienceCategory
  title: string
  organization: string
  period: string
  location: string
  description: string
  highlightsText: string
}

const EMPTY_FORM: ExperienceFormState = {
  category: "work",
  title: "",
  organization: "",
  period: "",
  location: "",
  description: "",
  highlightsText: "",
}

const CATEGORY_LABEL: Record<ExperienceCategory, string> = {
  work: "Pengalaman Kerja / Freelance",
  education: "Pendidikan",
  certification: "Sertifikasi / Penghargaan",
}

export default function ExperienceEditor({
  experiences,
  canPersist,
  onRefresh,
}: ExperienceEditorProps) {
  const [editing, setEditing] = useState<ExperienceFormState | null>(null)
  const [saving, setSaving] = useState(false)
  const [feedback, setFeedback] = useState<string | null>(null)

  const openCreate = () => {
    setFeedback(null)
    setEditing({ ...EMPTY_FORM })
  }

  const openEdit = (item: ExperienceItem) => {
    setFeedback(null)
    setEditing({
      id: item.id,
      category: item.category,
      title: item.title,
      organization: item.organization,
      period: item.period,
      location: item.location,
      description: item.description,
      highlightsText: item.highlights.join("\n"),
    })
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    if (!editing) return

    setSaving(true)
    setFeedback(null)

    const payload = {
      category: editing.category,
      title: editing.title,
      organization: editing.organization,
      period: editing.period,
      location: editing.location,
      description: editing.description,
      highlights: editing.highlightsText
        .split("\n")
        .map((line) => line.trim())
        .filter(Boolean),
    }

    try {
      const url = editing.id
        ? `/api/admin/experiences/${editing.id}`
        : "/api/admin/experiences"
      const method = editing.id ? "PATCH" : "POST"

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      })
      const data = (await res.json()) as { error?: string }

      if (!res.ok) {
        throw new Error(data.error || "Gagal menyimpan data.")
      }

      setEditing(null)
      await onRefresh()
      setFeedback(
        editing.id
          ? "Item experience diperbarui."
          : "Item experience ditambahkan."
      )
    } catch (err) {
      setFeedback(err instanceof Error ? err.message : "Gagal menyimpan.")
    } finally {
      setSaving(false)
    }
  }

  const handleDelete = async (item: ExperienceItem) => {
    if (!confirm(`Hapus "${item.title}"?`)) return
    setFeedback(null)

    try {
      const res = await fetch(`/api/admin/experiences/${item.id}`, {
        method: "DELETE",
      })
      const data = (await res.json()) as { error?: string }
      if (!res.ok) throw new Error(data.error || "Gagal menghapus.")
      await onRefresh()
      setFeedback("Item dihapus.")
    } catch (err) {
      setFeedback(err instanceof Error ? err.message : "Gagal menghapus.")
    }
  }

  const handleMove = async (index: number, direction: -1 | 1) => {
    const target = index + direction
    if (target < 0 || target >= experiences.length) return

    const reordered = [...experiences]
    const [moved] = reordered.splice(index, 1)
    reordered.splice(target, 0, moved)

    try {
      const res = await fetch("/api/admin/experiences", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ orderedIds: reordered.map((x) => x.id) }),
      })
      if (!res.ok) throw new Error("Gagal mengurutkan.")
      await onRefresh()
    } catch (err) {
      setFeedback(err instanceof Error ? err.message : "Gagal mengurutkan.")
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="text-base font-semibold">
            Timeline Experience, Pendidikan &amp; Sertifikasi ({experiences.length})
          </h3>
          <p className="text-xs text-zinc-500 dark:text-zinc-400">
            Kelola riwayat pengalaman kerja, pendidikan, maupun sertifikasi Anda.
          </p>
        </div>
        <Button
          type="button"
          onClick={openCreate}
          disabled={!canPersist}
          className="gap-2"
        >
          <Plus className="h-4 w-4" />
          Tambah Timeline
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
              {editing.id ? "Edit Item Timeline" : "Tambah Item Timeline"}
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
              <label className="mb-1 block text-xs font-medium">Kategori</label>
              <select
                value={editing.category}
                onChange={(e) =>
                  setEditing({
                    ...editing,
                    category: e.target.value as ExperienceCategory,
                  })
                }
                className="w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm dark:border-zinc-700 dark:bg-zinc-950"
              >
                <option value="work">Pengalaman Kerja / Freelance</option>
                <option value="education">Pendidikan</option>
                <option value="certification">Sertifikasi / Penghargaan</option>
              </select>
            </div>

            <div>
              <label className="mb-1 block text-xs font-medium">
                Peran / Jurusan / Judul Sertifikat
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
                Perusahaan / Kampus / Penerbit
              </label>
              <input
                type="text"
                value={editing.organization}
                onChange={(e) =>
                  setEditing({ ...editing, organization: e.target.value })
                }
                required
                className="w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm dark:border-zinc-700 dark:bg-zinc-950"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="mb-1 block text-xs font-medium">Periode</label>
                <input
                  type="text"
                  value={editing.period}
                  onChange={(e) =>
                    setEditing({ ...editing, period: e.target.value })
                  }
                  placeholder="2023 - Sekarang"
                  className="w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm dark:border-zinc-700 dark:bg-zinc-950"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium">Lokasi</label>
                <input
                  type="text"
                  value={editing.location}
                  onChange={(e) =>
                    setEditing({ ...editing, location: e.target.value })
                  }
                  placeholder="Lhokseumawe"
                  className="w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm dark:border-zinc-700 dark:bg-zinc-950"
                />
              </div>
            </div>
          </div>

          <div>
            <label className="mb-1 block text-xs font-medium">Deskripsi</label>
            <textarea
              rows={2}
              value={editing.description}
              onChange={(e) =>
                setEditing({ ...editing, description: e.target.value })
              }
              className="w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm dark:border-zinc-700 dark:bg-zinc-950"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-medium">
              Poin Highlight / Pencapaian (1 baris = 1 poin)
            </label>
            <textarea
              rows={3}
              value={editing.highlightsText}
              onChange={(e) =>
                setEditing({ ...editing, highlightsText: e.target.value })
              }
              placeholder="Membangun dashboard admin dengan Next.js&#10;Optimasi performa halaman"
              className="w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm dark:border-zinc-700 dark:bg-zinc-950"
            />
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
              {saving ? "Menyimpan..." : "Simpan Timeline"}
            </Button>
          </div>
        </form>
      )}

      <div className="space-y-3">
        {experiences.map((item, index) => (
          <div
            key={item.id}
            className="flex flex-col justify-between gap-4 rounded-xl border border-zinc-200 p-4 dark:border-zinc-800 sm:flex-row sm:items-center"
          >
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-zinc-200 px-2.5 py-0.5 text-[11px] font-semibold dark:bg-zinc-800">
                  {CATEGORY_LABEL[item.category]}
                </span>
                {item.period && (
                  <span className="text-xs text-zinc-500">{item.period}</span>
                )}
              </div>
              <h4 className="text-sm font-semibold">{item.title}</h4>
              <p className="text-xs text-zinc-500 dark:text-zinc-400">
                {item.organization}
                {item.location ? ` · ${item.location}` : ""}
              </p>
              {item.description && (
                <p className="line-clamp-2 text-xs text-zinc-600 dark:text-zinc-300">
                  {item.description}
                </p>
              )}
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
                disabled={!canPersist || index === experiences.length - 1}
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
                onClick={() => openEdit(item)}
                title="Edit"
              >
                <Pencil className="h-4 w-4" />
              </Button>
              <Button
                type="button"
                variant="ghost"
                size="icon"
                disabled={!canPersist}
                onClick={() => handleDelete(item)}
                title="Hapus"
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

