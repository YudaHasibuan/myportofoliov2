import Link from "next/link"
import { useEffect } from "react"

interface TiktokEmbedProps {
  tiktokUrl: string
  tiktokUniqueId: string
}

export default function TiktokEmbed({
  tiktokUrl,
  tiktokUniqueId,
}: TiktokEmbedProps) {
  useEffect(() => {
    const existing = document.querySelector(
      'script[src="https://www.tiktok.com/embed.js"]'
    )
    if (existing) return

    const script = document.createElement("script")
    script.src = "https://www.tiktok.com/embed.js"
    script.async = true
    document.body.appendChild(script)

    return () => {
      script.remove()
    }
  }, [tiktokUniqueId])

  const cleanHandle = tiktokUniqueId.replace(/^@/, "")
  const resolvedUrl =
    tiktokUrl || (cleanHandle ? `https://www.tiktok.com/@${cleanHandle}` : "")

  return (
    <div className="flex max-h-fit min-w-[250px] max-w-full items-center justify-center rounded-xl bg-zinc-200 p-3 dark:bg-zinc-800">
      <blockquote
        className="tiktok-embed rounded-xl"
        cite={resolvedUrl || "https://www.tiktok.com/"}
        data-unique-id={cleanHandle}
        data-embed-type="creator"
      >
        <section>
          <Link
            target="_blank"
            rel="noopener noreferrer"
            href={
              resolvedUrl
                ? `${resolvedUrl}?refer=creator_embed`
                : "https://www.tiktok.com/"
            }
          >
            {cleanHandle ? `@${cleanHandle}` : "TikTok"}
          </Link>
        </section>
      </blockquote>
    </div>
  )
}
