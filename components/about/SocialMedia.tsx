import React, { useRef } from "react"
import { SocialsConfig, WidgetsConfig } from "@/types/portfolio"
import Spotify from "./Spotify"
import TiktokEmbed from "./TiktokEmbed"
import DiscordServer from "./DiscordServer"
import { useAnimation, useInView, motion } from "framer-motion"

interface SocialMediaProps {
  socials: SocialsConfig
  widgets: WidgetsConfig
}

export default function SocialMedia({ socials, widgets }: SocialMediaProps) {
  const ref = useRef<HTMLDivElement | null>(null)
  const inView = useInView(ref)
  const ctrls = useAnimation()

  React.useEffect(() => {
    if (inView) {
      ctrls.start("visible")
    }
  }, [ctrls, inView])

  const AnimationSocialMedia = {
    hidden: {
      opacity: 0,
      y: `1em`,
    },
    visible: {
      opacity: 1,
      y: `0em`,
      transition: {
        duration: 1.8,
        delay: 1,
        ease: [0.2, 0.65, 0.3, 0.9],
      },
    },
  }

  const anyVisible =
    widgets.showSpotify || widgets.showTiktok || widgets.showDiscord
  if (!anyVisible) return null

  return (
    <motion.div
      ref={ref}
      aria-hidden="true"
      initial="hidden"
      animate={ctrls}
      variants={AnimationSocialMedia}
      className="flex w-full flex-col justify-between gap-4 lg:flex-row"
    >
      {widgets.showSpotify && <Spotify spotifyUrl={socials.spotifyUrl} />}
      {widgets.showTiktok && (
        <TiktokEmbed
          tiktokUrl={socials.tiktokUrl}
          tiktokUniqueId={socials.tiktokUniqueId}
        />
      )}
      {widgets.showDiscord && (
        <DiscordServer guildId={socials.discordGuildId} />
      )}
    </motion.div>
  )
}
