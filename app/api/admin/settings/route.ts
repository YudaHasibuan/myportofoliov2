import { revalidatePath } from "next/cache"
import { NextRequest, NextResponse } from "next/server"
import { isAdminAuthenticated, unauthorizedResponse } from "@/lib/adminAuth"
import { saveSettings } from "@/lib/portfolioRepository"
import {
  AboutConfig,
  ProfileConfig,
  SeoConfig,
  SocialsConfig,
  WidgetsConfig,
} from "@/types/portfolio"

export async function PUT(req: NextRequest) {
  if (!isAdminAuthenticated()) {
    return unauthorizedResponse()
  }

  try {
    const body = (await req.json()) as {
      profile?: ProfileConfig
      about?: AboutConfig
      seo?: SeoConfig
      socials?: SocialsConfig
      widgets?: WidgetsConfig
    }

    if (!body.profile || !body.about) {
      return NextResponse.json(
        { error: "Data profile dan about wajib dikirim." },
        { status: 400 }
      )
    }

    await saveSettings({
      profile: body.profile,
      about: body.about,
      seo: body.seo,
      socials: body.socials,
      widgets: body.widgets,
    })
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
