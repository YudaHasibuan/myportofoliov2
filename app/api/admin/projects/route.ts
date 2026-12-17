import { revalidatePath } from "next/cache"
import { NextRequest, NextResponse } from "next/server"
import { isAdminAuthenticated, unauthorizedResponse } from "@/lib/adminAuth"
import {
  createProject,
  ProjectInput,
  reorderProjects,
} from "@/lib/portfolioRepository"

export async function POST(req: NextRequest) {
  if (!isAdminAuthenticated()) {
    return unauthorizedResponse()
  }

  try {
    const body = (await req.json()) as Partial<ProjectInput>
    if (!body.title?.trim() || !body.description?.trim()) {
      return NextResponse.json(
        { error: "Judul dan deskripsi proyek wajib diisi." },
        { status: 400 }
      )
    }

    const project = await createProject({
      slug: body.slug,
      title: body.title,
      description: body.description,
      image: body.image || "/images/project-1.png",
      tech: Array.isArray(body.tech) ? body.tech : [],
      linkProject: body.linkProject || "",
      repo: body.repo || "",
      sortOrder: body.sortOrder,
    })

    revalidatePath("/")
    return NextResponse.json({ project }, { status: 201 })
  } catch (err) {
    return NextResponse.json(
      {
        error: err instanceof Error ? err.message : "Gagal menambah proyek.",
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

    await reorderProjects(body.orderedIds)
    revalidatePath("/")
    return NextResponse.json({ ok: true })
  } catch (err) {
    return NextResponse.json(
      {
        error:
          err instanceof Error
            ? err.message
            : "Gagal mengubah urutan proyek.",
      },
      { status: 500 }
    )
  }
}

