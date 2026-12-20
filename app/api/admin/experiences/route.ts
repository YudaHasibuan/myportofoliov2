import { revalidatePath } from "next/cache"
import { NextRequest, NextResponse } from "next/server"
import { isAdminAuthenticated, unauthorizedResponse } from "@/lib/adminAuth"
import {
  createExperience,
  ExperienceInput,
  reorderExperiences,
} from "@/lib/portfolioRepository"

export async function POST(req: NextRequest) {
  if (!isAdminAuthenticated()) {
    return unauthorizedResponse()
  }

  try {
    const body = (await req.json()) as Partial<ExperienceInput>
    if (!body.title?.trim() || !body.organization?.trim()) {
      return NextResponse.json(
        { error: "Judul dan nama instansi/perusahaan wajib diisi." },
        { status: 400 }
      )
    }

    const experience = await createExperience({
      category:
        body.category === "education" || body.category === "certification"
          ? body.category
          : "work",
      title: body.title,
      organization: body.organization,
      period: body.period || "",
      location: body.location || "",
      description: body.description || "",
      highlights: Array.isArray(body.highlights) ? body.highlights : [],
      sortOrder: body.sortOrder,
    })

    revalidatePath("/")
    return NextResponse.json({ experience }, { status: 201 })
  } catch (err) {
    return NextResponse.json(
      {
        error:
          err instanceof Error ? err.message : "Gagal menambah pengalaman.",
      },
      { status: 500 }
    )
  }
}

export async function PUT(req: NextRequest) {
  if (!isAdminAuthenticated()) {
    return unauthorizedResponse()
  }

  try {
    const body = (await req.json()) as { orderedIds?: string[] }
    if (!Array.isArray(body.orderedIds)) {
      return NextResponse.json(
        { error: "orderedIds harus berupa array." },
        { status: 400 }
      )
    }

    await reorderExperiences(body.orderedIds)
    revalidatePath("/")
    return NextResponse.json({ ok: true })
  } catch (err) {
    return NextResponse.json(
      {
        error:
          err instanceof Error
            ? err.message
            : "Gagal mengubah urutan pengalaman.",
      },
      { status: 500 }
    )
  }
}

