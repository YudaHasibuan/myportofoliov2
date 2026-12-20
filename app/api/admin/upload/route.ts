import { NextRequest, NextResponse } from "next/server"
import { isAdminAuthenticated, unauthorizedResponse } from "@/lib/adminAuth"
import { getSupabaseAdminClient, PORTFOLIO_BUCKET } from "@/lib/supabaseServer"

const MAX_IMAGE_SIZE = 5 * 1024 * 1024 // 5MB
const MAX_PDF_SIZE = 10 * 1024 * 1024 // 10MB
const ALLOWED_IMAGE_TYPES = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/gif",
  "image/avif",
])

export async function POST(req: NextRequest) {
  if (!isAdminAuthenticated()) {
    return unauthorizedResponse()
  }

  const client = getSupabaseAdminClient()
  if (!client) {
    return NextResponse.json(
      {
        error:
          "Supabase Storage belum dikonfigurasi. Isi NEXT_PUBLIC_SUPABASE_URL dan SUPABASE_SERVICE_ROLE_KEY di .env.local.",
      },
      { status: 400 }
    )
  }

  try {
    const formData = await req.formData()
    const file = formData.get("file")
    const folder = String(formData.get("folder") || "uploads").replace(
      /[^a-z0-9-_]/gi,
      ""
    )

    if (!(file instanceof File)) {
      return NextResponse.json(
        { error: "File tidak ditemukan." },
        { status: 400 }
      )
    }

    const isPdf = file.type === "application/pdf"
    const isImage = ALLOWED_IMAGE_TYPES.has(file.type)

    if (!isPdf && !isImage) {
      return NextResponse.json(
        {
          error:
            "Format file harus gambar (JPG, PNG, WebP, GIF, AVIF) atau PDF.",
        },
        { status: 400 }
      )
    }

    if (isPdf && file.size > MAX_PDF_SIZE) {
      return NextResponse.json(
        { error: "Ukuran file PDF maksimal 10 MB." },
        { status: 400 }
      )
    }

    if (isImage && file.size > MAX_IMAGE_SIZE) {
      return NextResponse.json(
        { error: "Ukuran gambar maksimal 5 MB." },
        { status: 400 }
      )
    }

    const fallbackExt = isPdf ? "pdf" : "png"
    const ext = file.name.split(".").pop()?.toLowerCase() || fallbackExt
    const safeName = file.name
      .replace(/\.[^.]+$/, "")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .slice(0, 40)
    const filePath = `${folder}/${Date.now()}-${safeName || "asset"}.${ext}`

    const arrayBuffer = await file.arrayBuffer()
    const buffer = Buffer.from(arrayBuffer)

    const { error } = await client.storage
      .from(PORTFOLIO_BUCKET)
      .upload(filePath, buffer, {
        contentType: file.type,
        upsert: false,
      })

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 })
    }

    const {
      data: { publicUrl },
    } = client.storage.from(PORTFOLIO_BUCKET).getPublicUrl(filePath)

    return NextResponse.json({ url: publicUrl })
  } catch (err) {
    return NextResponse.json(
      {
        error: err instanceof Error ? err.message : "Gagal mengunggah file.",
      },
      { status: 500 }
    )
  }
}
