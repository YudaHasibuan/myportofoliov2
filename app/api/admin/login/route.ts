import { NextRequest, NextResponse } from "next/server"
import {
  clearAdminSessionCookie,
  isAdminAuthenticated,
  isUsingDefaultAdminPassword,
  setAdminSessionCookie,
  verifyAdminPassword,
} from "@/lib/adminAuth"
import { getPortfolioData, getSupabaseStatus } from "@/lib/portfolioRepository"

export const dynamic = "force-dynamic"

export async function GET() {
  const authenticated = isAdminAuthenticated()
  const usingDefaultPassword = isUsingDefaultAdminPassword()

  if (!authenticated) {
    return NextResponse.json({
      authenticated: false,
      usingDefaultPassword,
    })
  }

  const [portfolio, supabase] = await Promise.all([
    getPortfolioData(),
    getSupabaseStatus(),
  ])

  return NextResponse.json({
    authenticated: true,
    usingDefaultPassword,
    supabase,
    portfolio,
  })
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as { password?: string }
    const result = verifyAdminPassword(body.password || "")

    if (!result.ok) {
      return NextResponse.json(
        { error: result.reason || "Login gagal." },
        { status: 401 }
      )
    }

    const response = NextResponse.json({ ok: true })
    setAdminSessionCookie(response, req)
    return response
  } catch {
    return NextResponse.json(
      { error: "Request tidak valid." },
      { status: 400 }
    )
  }
}

export async function DELETE(req: NextRequest) {
  const response = NextResponse.json({ ok: true })
  clearAdminSessionCookie(response, req)
  return response
}

