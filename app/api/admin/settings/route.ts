import { revalidatePath } from "next/cache"
import { NextRequest, NextResponse } from "next/server"
import { isAdminAuthenticated, unauthorizedResponse } from "@/lib/adminAuth"
import { saveSettings } from "@/lib/portfolioRepository"
import { AboutConfig, ProfileConfig } from "@/types/portfolio"

export async function PUT(req: NextRequest) {
  if (!isAdminAuthenticated()) {
    return unauthorizedResponse()
  }

  try {
    const body = (await req.json()) as {
      profile?: ProfileConfig
      about?: AboutConfig
    }

    if (!body.profile || !body.about) {
      return NextResponse.json(
        { error: "Data profile dan about wajib dikirim." },
        { status: 400 }
      )
    }

    await saveSettings(body.profile, body.about)
    revalidatePath("/")

    return NextResponse.json({ ok: true })
  } catch (err) {
    return NextResponse.json(
      {
        error:
          err instanceof Error
            ? err.message
            : "Gagal menyimpan pengaturan.",
      },
      { status: 500 }
    )
  }
}

