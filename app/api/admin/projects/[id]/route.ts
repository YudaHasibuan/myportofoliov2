import { revalidatePath } from "next/cache"
import { NextRequest, NextResponse } from "next/server"
import { isAdminAuthenticated, unauthorizedResponse } from "@/lib/adminAuth"
import {
  deleteProject,
  ProjectInput,
  updateProject,
} from "@/lib/portfolioRepository"

export async function PATCH(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  if (!isAdminAuthenticated()) {
    return unauthorizedResponse()
  }

  try {
    const body = (await req.json()) as Partial<ProjectInput>
    const project = await updateProject(params.id, body)
    revalidatePath("/")
    revalidatePath(`/projects/${project.slug}`)
    return NextResponse.json({ project })
  } catch (err) {
    return NextResponse.json(
      {
        error:
          err instanceof Error ? err.message : "Gagal memperbarui proyek.",
      },
      { status: 500 }
    )
  }
}

export async function DELETE(
  _req: NextRequest,
  { params }: { params: { id: string } }
) {
  if (!isAdminAuthenticated()) {
    return unauthorizedResponse()
  }

  try {
    await deleteProject(params.id)
    revalidatePath("/")
    return NextResponse.json({ ok: true })
  } catch (err) {
    return NextResponse.json(
      {
        error: err instanceof Error ? err.message : "Gagal menghapus proyek.",
      },
      { status: 500 }
    )
  }
}
