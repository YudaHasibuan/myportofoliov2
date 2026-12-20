"use client"

import { RefreshCw } from "lucide-react"
import Link from "next/link"
import { useEffect } from "react"
import { Button } from "@/components/ui/button"

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    console.error(error)
  }, [error])

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-zinc-50 px-4 text-center text-zinc-900 dark:bg-neutral-900 dark:text-zinc-100">
      <p className="text-sm font-semibold uppercase tracking-widest text-red-500">
        Terjadi Kesalahan
      </p>
      <h1 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-5xl">
        Gagal Memuat Halaman
      </h1>
      <p className="mt-3 max-w-md text-sm text-zinc-600 dark:text-zinc-400">
        Silakan muat ulang halaman atau kembali ke beranda.
      </p>
      <div className="mt-6 flex flex-wrap gap-3">
        <Button onClick={reset} className="gap-2">
          <RefreshCw className="h-4 w-4" />
          Coba Lagi
        </Button>
        <Link href="/">
          <Button variant="outline">Kembali ke Beranda</Button>
        </Link>
      </div>
    </div>
  )
}

