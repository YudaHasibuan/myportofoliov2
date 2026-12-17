import { revalidatePath } from "next/cache"
import { NextResponse } from "next/server"
import { isAdminAuthenticated, unauthorizedResponse } from "@/lib/adminAuth"
import { seedDefaultPortfolioToSupabase } from "@/lib/portfolioRepository"

export async function POST() {
  if (!isAdminAuthenticated()) {
    return unauthorizedResponse()
  }

  try {
    await seedDefaultPortfolioToSupabase()
    revalidatePath("/")
    return NextResponse.json({ ok: true })
  } catch (err) {
    return NextResponse.json(
      {
        error:
          err instanceof Error
            ? err.message
            : "Gagal menyinkronkan data awal ke Supabase.",
      },
      { status: 500 }
    )
  }
}

