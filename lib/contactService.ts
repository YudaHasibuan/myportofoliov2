import { ReactElement } from "react"
import { render } from "@react-email/render"
import nodemailer from "nodemailer"
import Mail from "nodemailer/lib/mailer"
import ContactEmail from "@/email"
import {
  createContactMessage,
  getPortfolioData,
} from "@/lib/portfolioRepository"

export interface ContactSubmissionInput {
  name: string
  email: string
  subject: string
  message: string
}

export interface ContactSubmissionResult {
  ok: boolean
  saved: boolean
  emailSent: boolean
  error?: string
}

export async function processContactSubmission(
  input: ContactSubmissionInput
): Promise<ContactSubmissionResult> {
  const smtpUser = process.env.SMTP_EMAIL || process.env.NEXT_PUBLIC_EMAIL
  const smtpPass = process.env.SMTP_PASSWORD || process.env.NEXT_PUBLIC_PASSWORD
  const portfolio = await getPortfolioData()
  const recipientEmail = smtpUser || portfolio.socials.email

  let emailSent = false

  if (smtpUser && smtpPass && recipientEmail) {
    try {
      const transporter = nodemailer.createTransport({
        service: "gmail",
        auth: {
          user: smtpUser,
          pass: smtpPass,
        },
      })

      const emailHtml = render(
        ContactEmail({
          email: input.email,
          name: input.name,
          subject: input.subject,
          message: input.message,
          brandName: portfolio.profile.brandName,
          siteUrl: portfolio.seo.siteUrl,
        }) as ReactElement
      )

      const mailOptions: Mail.Options = {
        from: smtpUser,
        to: recipientEmail,
        subject: `[Portfolio] ${input.subject}`,
        replyTo: input.email,
        html: emailHtml,
      }

      await transporter.sendMail(mailOptions)
      emailSent = true
    } catch (err) {
      console.error("[contactService] SMTP send failed:", err)
    }
  }

  const savedRow = await createContactMessage({
    name: input.name,
    email: input.email,
    subject: input.subject,
    message: input.message,
    emailSent,
  })
  const saved = Boolean(savedRow)

  if (!saved && !emailSent) {
    return {
      ok: false,
      saved: false,
      emailSent: false,
      error:
        "Pesan belum dapat dikirim karena penyimpanan database maupun email SMTP belum aktif.",
    }
  }

  return {
    ok: true,
    saved,
    emailSent,
  }
}

