"use client"

import { Check, Inbox, Mail, RefreshCw, Trash2 } from "lucide-react"
import { useCallback, useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { ContactMessageItem } from "@/types/portfolio"

interface InboxViewerProps {
  canPersist: boolean
  onUnreadChange: () => Promise<void>
}

export default function InboxViewer({
  canPersist,
  onUnreadChange,
}: InboxViewerProps) {
  const [messages, setMessages] = useState<ContactMessageItem[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchMessages = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const res = await fetch("/api/admin/messages", { cache: "no-store" })
      if (!res.ok) throw new Error("Gagal memuat pesan masuk.")
      const data = (await res.json()) as { messages?: ContactMessageItem[] }
      setMessages(data.messages || [])
    } catch (err) {
      setError(err instanceof Error ? err.message : "Terjadi kesalahan.")
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    void fetchMessages()
  }, [fetchMessages])

  const toggleRead = async (msg: ContactMessageItem) => {
    await fetch(`/api/admin/messages/${msg.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ isRead: !msg.isRead }),
    })
    await Promise.all([fetchMessages(), onUnreadChange()])
  }

  const handleDelete = async (msg: ContactMessageItem) => {
    if (!confirm(`Hapus pesan dari ${msg.name}?`)) return
    await fetch(`/api/admin/messages/${msg.id}`, { method: "DELETE" })
    await Promise.all([fetchMessages(), onUnreadChange()])
  }

  if (!canPersist) {
    return (
      <p className="text-xs text-zinc-500">
        Hubungkan Supabase dan jalankan skema terbaru untuk melihat Inbox pesan masuk.
      </p>
    )
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-base font-semibold">
            Inbox Pesan Masuk ({messages.length})
          </h3>
          <p className="text-xs text-zinc-500 dark:text-zinc-400">
            Semua pesan dari form Contact otomatis tersimpan di sini.
          </p>
        </div>
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={() => void fetchMessages()}
          className="gap-1.5"
        >
          <RefreshCw className="h-3.5 w-3.5" />
          Muat Ulang
        </Button>
      </div>

      {error && <p className="text-xs text-red-500">{error}</p>}

      {loading ? (
        <p className="py-8 text-center text-xs text-zinc-500">
          Memuat pesan...
        </p>
      ) : messages.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-zinc-300 py-12 text-center dark:border-zinc-800">
          <Inbox className="mb-2 h-8 w-8 text-zinc-400" />
          <p className="text-sm font-medium">Belum ada pesan masuk</p>
          <p className="text-xs text-zinc-500">
            Pesan yang dikirim pengunjung lewat form Contact akan muncul di sini.
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`rounded-xl border p-4 transition ${
                msg.isRead
                  ? "border-zinc-200 bg-transparent dark:border-zinc-800"
                  : "border-emerald-500/40 bg-emerald-500/5"
              }`}
            >
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <div className="flex items-center gap-2">
                    <h4 className="text-sm font-semibold">{msg.subject}</h4>
                    {!msg.isRead && (
                      <span className="rounded-full bg-emerald-500 px-2 py-0.5 text-[10px] font-semibold text-white">
                        Baru
                      </span>
                    )}
                    {msg.emailSent && (
                      <span className="rounded-full bg-zinc-200 px-2 py-0.5 text-[10px] font-medium dark:bg-zinc-800">
                        Email Terkirim
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400">
                    Dari <span className="font-medium">{msg.name}</span> (
                    <a
                      href={`mailto:${msg.email}?subject=Re: ${encodeURIComponent(
                        msg.subject
                      )}`}
                      className="underline"
                    >
                      {msg.email}
                    </a>
                    ) · {new Date(msg.createdAt).toLocaleString("id-ID")}
                  </p>
                </div>

                <div className="flex items-center gap-1">
                  <a
                    href={`mailto:${msg.email}?subject=Re: ${encodeURIComponent(
                      msg.subject
                    )}`}
                  >
                    <Button type="button" variant="outline" size="sm" className="gap-1 text-xs">
                      <Mail className="h-3.5 w-3.5" />
                      Balas
                    </Button>
                  </a>
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => toggleRead(msg)}
                    className="gap-1 text-xs"
                  >
                    <Check className="h-3.5 w-3.5" />
                    {msg.isRead ? "Tandai Belum Dibaca" : "Tandai Dibaca"}
                  </Button>
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    onClick={() => handleDelete(msg)}
                    aria-label="Hapus pesan"
                  >
                    <Trash2 className="h-4 w-4 text-red-500" />
                  </Button>
                </div>
              </div>

              <p className="mt-3 whitespace-pre-wrap text-sm text-zinc-700 dark:text-zinc-300">
                {msg.message}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

