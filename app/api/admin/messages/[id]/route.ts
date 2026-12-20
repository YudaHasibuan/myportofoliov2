import { NextRequest, NextResponse } from "next/server"
import { isAdminAuthenticated, unauthorizedResponse } from "@/lib/adminAuth"
import {
  deleteContactMessage,
  setContactMessageRead,
} from "@/lib/portfolioRepository"

export async function PATCH(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  if (!isAdminAuthenticated()) {
    return unauthorizedResponse()
  }

  try {
    const body = (await req.json()) as { isRead?: boolean }
    await setContactMessageRead(params.id, Boolean(body.isRead))
    return NextResponse.json({ ok: true })
  } catch (err) {
    return NextResponse.json(
      {
        error:
          err instanceof Error ? err.message : "Gagal memperbarui pesan.",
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
    await deleteContactMessage(params.id)
    return NextResponse.json({ ok: true })
  } catch (err) {
    return NextResponse.json(
      {
        error: err instanceof Error ? err.message : "Gagal menghapus pesan.",
      },
      { status: 500 }
    )
  }
}

