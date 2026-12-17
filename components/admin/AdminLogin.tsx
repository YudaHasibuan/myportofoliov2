"use client"

import { Lock, ArrowLeft, AlertTriangle } from "lucide-react"
import Link from "next/link"
import { FormEvent, useState } from "react"
import { Button } from "@/components/ui/button"

interface AdminLoginProps {
  usingDefaultPassword: boolean
  onSuccess: () => void
}

export default function AdminLogin({
  usingDefaultPassword,
  onSuccess,
}: AdminLoginProps) {
  const [password, setPassword] = useState("")
  const [error, setError] = useState<string | null>(null)
  const [submitting, setSubmitting] = useState(false)

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setError(null)
    setSubmitting(true)

    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      })
      const data = (await res.json()) as { error?: string }

      if (!res.ok) {
        setError(data.error || "Login gagal.")
        return
      }
      onSuccess()
    } catch {
      setError("Terjadi kesalahan jaringan saat login.")
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 px-4 dark:bg-neutral-900">
      <div className="w-full max-w-md rounded-2xl border border-zinc-200 bg-white p-8 shadow-sm dark:border-zinc-800 dark:bg-zinc-950">
        <div className="mb-6 flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900">
            <Lock className="h-5 w-5" />
          </div>
          <div>
            <h1 className="text-xl font-bold">Admin Portfolio</h1>
            <p className="text-sm text-zinc-500 dark:text-zinc-400">
              Masuk untuk mengelola konten website
            </p>
          </div>
        </div>

        {usingDefaultPassword && (
          <div className="mb-5 flex items-start gap-2.5 rounded-xl border border-amber-300 bg-amber-50 p-3 text-xs text-amber-900 dark:border-amber-800/70 dark:bg-amber-950/40 dark:text-amber-200">
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
            <p>
              Mode development: <code className="font-semibold">ADMIN_PASSWORD</code> belum diset di{" "}
              <code>.env.local</code>. Password sementara adalah{" "}
              <code className="font-semibold">admin123</code>.
            </p>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label
              htmlFor="admin-password"
              className="mb-1.5 block text-sm font-medium"
            >
              Password Admin
            </label>
            <input
              id="admin-password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Masukkan password admin..."
              required
              className="w-full rounded-lg border border-zinc-300 bg-transparent px-3.5 py-2.5 text-sm outline-none transition focus:border-zinc-900 dark:border-zinc-700 dark:focus:border-zinc-200"
            />
          </div>

          {error && (
            <p className="rounded-lg bg-red-50 px-3 py-2 text-xs font-medium text-red-600 dark:bg-red-950/40 dark:text-red-400">
              {error}
            </p>
          )}

          <Button type="submit" className="w-full" disabled={submitting}>
            {submitting ? "Memverifikasi..." : "Masuk ke Dashboard"}
          </Button>
        </form>

        <div className="mt-6 border-t border-zinc-200 pt-4 dark:border-zinc-800">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Kembali ke Website
          </Link>
        </div>
      </div>
    </div>
  )
}

