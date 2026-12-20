import { NextResponse } from "next/server"
import { isAdminAuthenticated, unauthorizedResponse } from "@/lib/adminAuth"
import { getContactMessages } from "@/lib/portfolioRepository"

export const dynamic = "force-dynamic"

export async function GET() {
  if (!isAdminAuthenticated()) {
    return unauthorizedResponse()
  }

  const messages = await getContactMessages()
  return NextResponse.json({ messages })
}

