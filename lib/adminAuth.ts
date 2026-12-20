import crypto from "crypto"
import { cookies } from "next/headers"
import { NextRequest, NextResponse } from "next/server"

const COOKIE_NAME = "porto_admin_session"
const SESSION_TTL_MS = 1000 * 60 * 60 * 24 * 7 // 7 days
const DEV_FALLBACK_PASSWORD = "admin123"
const DEV_FALLBACK_SECRET = "local-dev-admin-session-secret-change-in-prod"

function getAdminPassword(): { password: string | null; isDevDefault: boolean } {
  const configured = process.env.ADMIN_PASSWORD
  if (configured && configured.length > 0) {
    return { password: configured, isDevDefault: false }
  }
  if (process.env.NODE_ENV !== "production") {
    return { password: DEV_FALLBACK_PASSWORD, isDevDefault: true }
  }
  return { password: null, isDevDefault: false }
}

function getSessionSecret(): string {
  return (
    process.env.ADMIN_SESSION_SECRET ||
    process.env.ADMIN_PASSWORD ||
    DEV_FALLBACK_SECRET
  )
}

function signPayload(payloadB64: string): string {
  return crypto
    .createHmac("sha256", getSessionSecret())
    .update(payloadB64)
    .digest("base64url")
}

function safeEqual(a: string, b: string): boolean {
  const bufA = Buffer.from(a)
  const bufB = Buffer.from(b)
  if (bufA.length !== bufB.length) return false
  return crypto.timingSafeEqual(bufA, bufB)
}

export function isUsingDefaultAdminPassword(): boolean {
  return getAdminPassword().isDevDefault
}

export function verifyAdminPassword(inputPassword: string): {
  ok: boolean
  reason?: string
} {
  const { password } = getAdminPassword()
  if (!password) {
    return {
      ok: false,
      reason: "ADMIN_PASSWORD belum diset di environment variables server.",
    }
  }
  if (!inputPassword || !safeEqual(inputPassword, password)) {
    return { ok: false, reason: "Password admin salah." }
  }
  return { ok: true }
}

export function createSessionToken(): string {
  const payload = JSON.stringify({
    role: "admin",
    exp: Date.now() + SESSION_TTL_MS,
  })
  const payloadB64 = Buffer.from(payload).toString("base64url")
  const signature = signPayload(payloadB64)
  return `${payloadB64}.${signature}`
}

export function verifySessionToken(token: string | undefined): boolean {
  if (!token) return false
  const parts = token.split(".")
  if (parts.length !== 2) return false

  const [payloadB64, signature] = parts
  const expectedSig = signPayload(payloadB64)
  if (!safeEqual(signature, expectedSig)) return false

  try {
    const parsed = JSON.parse(
      Buffer.from(payloadB64, "base64url").toString("utf8")
    ) as { role?: string; exp?: number }
    if (parsed.role !== "admin") return false
    if (!parsed.exp || Date.now() > parsed.exp) return false
    return true
  } catch {
    return false
  }
}

export function isAdminAuthenticated(): boolean {
  const token = cookies().get(COOKIE_NAME)?.value
  return verifySessionToken(token)
}

function shouldUseSecureCookie(req?: NextRequest): boolean {
  if (!req) return process.env.NODE_ENV === "production"
  const forwardedProto = req.headers.get("x-forwarded-proto")
  if (forwardedProto) {
    return forwardedProto.split(",")[0].trim() === "https"
  }
  return req.nextUrl.protocol === "https:"
}

export function setAdminSessionCookie(
  response: NextResponse,
  req?: NextRequest
) {
  response.cookies.set({
    name: COOKIE_NAME,
    value: createSessionToken(),
    httpOnly: true,
    sameSite: "lax",
    secure: shouldUseSecureCookie(req),
    path: "/",
    maxAge: SESSION_TTL_MS / 1000,
  })
}

export function clearAdminSessionCookie(
  response: NextResponse,
  req?: NextRequest
) {
  response.cookies.set({
    name: COOKIE_NAME,
    value: "",
    httpOnly: true,
    sameSite: "lax",
    secure: shouldUseSecureCookie(req),
    path: "/",
    maxAge: 0,
  })
}

export function unauthorizedResponse() {
  return NextResponse.json(
    { error: "Unauthorized. Silakan login terlebih dahulu." },
    { status: 401 }
  )
}

