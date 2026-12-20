import { ArrowLeft } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-zinc-50 px-4 text-center text-zinc-900 dark:bg-neutral-900 dark:text-zinc-100">
      <p className="text-sm font-semibold uppercase tracking-widest text-zinc-500">
        Error 404
      </p>
      <h1 className="mt-2 text-4xl font-extrabold tracking-tight sm:text-6xl">
        Halaman Tidak Ditemukan
      </h1>
      <p className="mt-3 max-w-md text-sm text-zinc-600 dark:text-zinc-400">
        Halaman atau proyek yang Anda cari mungkin telah dipindahkan atau dihapus.
      </p>
      <Link href="/" className="mt-6">
        <Button className="gap-2">
          <ArrowLeft className="h-4 w-4" />
          Kembali ke Beranda
        </Button>
      </Link>
    </div>
  )
}

