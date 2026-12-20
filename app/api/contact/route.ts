import { NextRequest, NextResponse } from "next/server"
import { processContactSubmission } from "@/lib/contactService"

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as {
      name?: string
      email?: string
      subject?: string
      message?: string
      website?: string
    }

    if ((body.website || "").trim().length > 0) {
      return NextResponse.json({ ok: true, saved: false, emailSent: false })
    }

    const name = (body.name || "").trim()
    const email = (body.email || "").trim()
    const subject = (body.subject || "").trim()
    const message = (body.message || "").trim()

    if (!name || !email || !subject || message.length < 3) {
      return NextResponse.json(
        { error: "Semua field wajib diisi (pesan minimal 3 karakter)." },
        { status: 400 }
      )
    }

    const result = await processContactSubmission({
      name,
      email,
      subject,
      message,
    })

    if (!result.ok) {
      return NextResponse.json(
        { error: result.error || "Gagal mengirim pesan." },
        { status: 500 }
      )
    }

    return NextResponse.json(result, { status: 200 })
  } catch {
    return NextResponse.json(
      { error: "Permintaan tidak valid." },
      { status: 400 }
    )
  }
}
