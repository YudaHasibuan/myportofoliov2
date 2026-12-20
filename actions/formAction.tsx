"use server"

import { processContactSubmission } from "@/lib/contactService"

export interface ContactFormState {
  status: "idle" | "success" | "error"
  feedback?: string
  errors: {
    email: boolean
    name: boolean
    message: boolean
    subject: boolean
  }
}

export const formSubmission = async (
  _prevState: ContactFormState,
  formData: FormData
): Promise<ContactFormState> => {
  const honeypot = String(formData.get("website") || "").trim()
  if (honeypot.length > 0) {
    return {
      status: "success",
      feedback: "Pesan Anda berhasil terkirim. Terima kasih telah menghubungi!",
      errors: { email: false, name: false, message: false, subject: false },
    }
  }

  const email = String(formData.get("email") || "").trim()
  const name = String(formData.get("name") || "").trim()
  const message = String(formData.get("message") || "").trim()
  const subject = String(formData.get("subject") || "").trim()

  const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)

  const errors = {
    email: !emailValid,
    name: name.length < 2,
    message: message.length < 3,
    subject: subject.length < 2,
  }

  if (errors.email || errors.name || errors.message || errors.subject) {
    return {
      status: "error",
      feedback: "Periksa kembali data yang Anda masukkan.",
      errors,
    }
  }

  const result = await processContactSubmission({
    name,
    email,
    subject,
    message,
  })

  if (!result.ok) {
    return {
      status: "error",
      feedback: result.error || "Gagal mengirim pesan. Coba lagi nanti.",
      errors,
    }
  }

  return {
    status: "success",
    feedback: "Pesan Anda berhasil terkirim. Terima kasih telah menghubungi!",
    errors,
  }
}
