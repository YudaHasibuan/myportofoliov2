"use client"

import { Plus, Save, Trash2 } from "lucide-react"
import { FormEvent, useState } from "react"
import { Button } from "@/components/ui/button"
import { AboutConfig, SkillGroup } from "@/types/portfolio"

interface AboutEditorProps {
  about: AboutConfig
  canPersist: boolean
  onSave: (nextAbout: AboutConfig) => Promise<void>
}

export default function AboutEditor({
  about,
  canPersist,
  onSave,
}: AboutEditorProps) {
  const [form, setForm] = useState<AboutConfig>(about)
  const [saving, setSaving] = useState(false)
  const [feedback, setFeedback] = useState<string | null>(null)

  const updateParagraph = (index: number, value: string) => {
    setForm((prev) => ({
      ...prev,
      paragraphs: prev.paragraphs.map((p, i) => (i === index ? value : p)),
    }))
  }

  const addParagraph = () => {
    setForm((prev) => ({ ...prev, paragraphs: [...prev.paragraphs, ""] }))
  }

  const removeParagraph = (index: number) => {
    setForm((prev) => ({
      ...prev,
      paragraphs: prev.paragraphs.filter((_, i) => i !== index),
    }))
  }

  const addSkillGroup = () => {
    const newGroup: SkillGroup = {
      id: `skill-${Date.now()}`,
      title: "Kategori Baru",
      items: [""],
    }
    setForm((prev) => ({
      ...prev,
      skillGroups: [...prev.skillGroups, newGroup],
    }))
  }

  const removeSkillGroup = (groupIndex: number) => {
    setForm((prev) => ({
      ...prev,
      skillGroups: prev.skillGroups.filter((_, i) => i !== groupIndex),
    }))
  }

  const updateGroupTitle = (groupIndex: number, title: string) => {
    setForm((prev) => ({
      ...prev,
      skillGroups: prev.skillGroups.map((g, i) =>
        i === groupIndex ? { ...g, title } : g
      ),
    }))
  }

  const addSkillItem = (groupIndex: number) => {
    setForm((prev) => ({
      ...prev,
      skillGroups: prev.skillGroups.map((g, i) =>
        i === groupIndex ? { ...g, items: [...g.items, ""] } : g
      ),
    }))
  }

  const updateSkillItem = (
    groupIndex: number,
    itemIndex: number,
    value: string
  ) => {
    setForm((prev) => ({
      ...prev,
      skillGroups: prev.skillGroups.map((g, i) =>
        i === groupIndex
          ? {
              ...g,
              items: g.items.map((item, j) => (j === itemIndex ? value : item)),
            }
          : g
      ),
    }))
  }

  const removeSkillItem = (groupIndex: number, itemIndex: number) => {
    setForm((prev) => ({
      ...prev,
      skillGroups: prev.skillGroups.map((g, i) =>
        i === groupIndex
          ? { ...g, items: g.items.filter((_, j) => j !== itemIndex) }
          : g
      ),
    }))
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setSaving(true)
    setFeedback(null)

    try {
      const cleaned: AboutConfig = {
        ...form,
        paragraphs: form.paragraphs.filter((p) => p.trim().length > 0),
        skillGroups: form.skillGroups.map((g) => ({
          ...g,
          items: g.items.filter((item) => item.trim().length > 0),
        })),
      }
      await onSave(cleaned)
      setForm(cleaned)
      setFeedback("Perubahan About & Skills berhasil disimpan.")
    } catch (err) {
      setFeedback(
        err instanceof Error ? err.message : "Gagal menyimpan About & Skills."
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
            Judul Section About
          </label>
          <input
            type="text"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            className="w-full rounded-lg border border-zinc-300 bg-transparent px-3 py-2 text-sm dark:border-zinc-700"
            required
          />
        </div>
        <div>
          <label className="mb-1.5 block text-sm font-medium">
            Username GitHub (untuk Contribution Graph)
          </label>
          <input
            type="text"
            value={form.githubUsername}
            onChange={(e) =>
              setForm({ ...form, githubUsername: e.target.value })
            }
            className="w-full rounded-lg border border-zinc-300 bg-transparent px-3 py-2 text-sm dark:border-zinc-700"
          />
        </div>
      </div>

      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-semibold">Paragraf Bio</h3>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={addParagraph}
            className="gap-1.5"
          >
            <Plus className="h-3.5 w-3.5" />
            Tambah Paragraf
          </Button>
        </div>

        <div className="space-y-3">
          {form.paragraphs.map((paragraph, index) => (
            <div key={index} className="flex items-start gap-2">
              <textarea
                rows={3}
                value={paragraph}
                onChange={(e) => updateParagraph(index, e.target.value)}
                placeholder={`Paragraf ${index + 1}`}
                className="w-full rounded-lg border border-zinc-300 bg-transparent px-3 py-2 text-sm dark:border-zinc-700"
              />
              <Button
                type="button"
                variant="ghost"
                size="icon"
                onClick={() => removeParagraph(index)}
                aria-label="Hapus paragraf"
              >
                <Trash2 className="h-4 w-4 text-red-500" />
              </Button>
            </div>
          ))}
        </div>
      </div>

      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-semibold">Kategori Skill & Tools</h3>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={addSkillGroup}
            className="gap-1.5"
          >
            <Plus className="h-3.5 w-3.5" />
            Tambah Kategori
          </Button>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {form.skillGroups.map((group, groupIndex) => (
            <div
              key={group.id || groupIndex}
              className="space-y-3 rounded-xl border border-zinc-200 p-4 dark:border-zinc-800"
            >
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={group.title}
                  onChange={(e) =>
                    updateGroupTitle(groupIndex, e.target.value)
                  }
                  placeholder="Nama Kategori"
                  className="w-full rounded-lg border border-zinc-300 bg-transparent px-3 py-1.5 text-sm font-semibold dark:border-zinc-700"
                />
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  onClick={() => removeSkillGroup(groupIndex)}
                  aria-label="Hapus kategori"
                >
                  <Trash2 className="h-4 w-4 text-red-500" />
                </Button>
              </div>

              <div className="space-y-2">
                {group.items.map((item, itemIndex) => (
                  <div key={itemIndex} className="flex items-center gap-2">
                    <input
                      type="text"
                      value={item}
                      onChange={(e) =>
                        updateSkillItem(groupIndex, itemIndex, e.target.value)
                      }
                      placeholder="Baris skill / tools..."
                      className="w-full rounded-lg border border-zinc-300 bg-transparent px-3 py-1.5 text-xs dark:border-zinc-700"
                    />
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      onClick={() => removeSkillItem(groupIndex, itemIndex)}
                      aria-label="Hapus baris skill"
                    >
                      <Trash2 className="h-3.5 w-3.5 text-red-500" />
                    </Button>
                  </div>
                ))}
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => addSkillItem(groupIndex)}
                  className="w-full gap-1 text-xs"
                >
                  <Plus className="h-3.5 w-3.5" />
                  Tambah Baris Skill
                </Button>
              </div>
            </div>
          ))}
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
          {saving ? "Menyimpan..." : "Simpan About & Skills"}
        </Button>
      </div>
    </form>
  )
}

