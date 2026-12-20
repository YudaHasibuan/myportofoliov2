import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider"
import { ThemeProvider } from "@/components/providers/ThemeProvider"
import { getPortfolioData } from "@/lib/portfolioRepository"
import { cn } from "@/lib/utils"
import type { Metadata } from "next"
import { Work_Sans } from "next/font/google"
import "./globals.css"

const font = Work_Sans({ subsets: ["latin"] })

function safeUrl(value: string): URL {
  try {
    return new URL(value)
  } catch {
    return new URL("https://myportofoliov2.vercel.app")
  }
}

export async function generateMetadata(): Promise<Metadata> {
  const { seo, profile } = await getPortfolioData()
  const metadataBase = safeUrl(seo.siteUrl)
  const ogImage = seo.ogImage || "/images/og-images.jpg"

  return {
    title: {
      template: seo.titleTemplate || `${profile.brandName} | %s`,
      default: seo.siteTitle,
    },
    description: seo.description,
    metadataBase,
    openGraph: {
      title: {
        template: seo.titleTemplate || `${profile.brandName} | %s`,
        default: seo.siteTitle,
      },
      description: seo.description,
      url: metadataBase.toString(),
      siteName: profile.brandName,
      images: [
        {
          url: ogImage,
          width: 1000,
          height: 1200,
        },
      ],
      locale: "id_ID",
      type: "website",
    },
    keywords: seo.keywords,
    twitter: {
      card: "summary_large_image",
      title: {
        template: seo.titleTemplate || `${profile.brandName} | %s`,
        default: seo.siteTitle,
      },
      description: seo.description,
      creator: seo.twitterHandle || undefined,
      images: [
        {
          url: ogImage,
          width: 1000,
          height: 1200,
        },
      ],
    },
    category: "technology",
  }
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="id" suppressHydrationWarning>
      <body
        className={cn(
          "bg-zinc-50 text-zinc-800 antialiased dark:bg-neutral-900 dark:text-zinc-50",
          font.className
        )}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          storageKey="theme-mode"
        >
          <SmoothScrollProvider
            options={{
              smooth: true,
              mobile: {
                smooth: true,
              },
              tablet: {
                smooth: true,
              },
            }}
          >
            {children}
          </SmoothScrollProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
