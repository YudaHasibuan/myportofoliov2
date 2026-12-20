import { revalidatePath } from "next/cache"
import { NextRequest, NextResponse } from "next/server"
import { isAdminAuthenticated, unauthorizedResponse } from "@/lib/adminAuth"
import {
  deleteExperience,
  ExperienceInput,
  updateExperience,
} from "@/lib/portfolioRepository"

export async function PATCH(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  if (!isAdminAuthenticated()) {
    return unauthorizedResponse()
  }

  try {
    const body = (await req.json()) as Partial<ExperienceInput>
    const experience = await updateExperience(params.id, body)
    revalidatePath("/")
    return NextResponse.json({ experience })
  } catch (err) {
    return NextResponse.json(
      {
        error:
          err instanceof Error ? err.message : "Gagal memperbarui pengalaman.",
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
    await deleteExperience(params.id)
    revalidatePath("/")
    return NextResponse.json({ ok: true })
  } catch (err) {
    return NextResponse.json(
      {
        error:
          err instanceof Error ? err.message : "Gagal menghapus pengalaman.",
      },
      { status: 500 }
    )
  }
}

