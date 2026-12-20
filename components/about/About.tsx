import { FileDown } from "lucide-react"
import { AboutConfig, SocialsConfig, WidgetsConfig } from "@/types/portfolio"
import AboutGlobeAnimate from "./AboutGlobeAnimate"
import AnimateBody from "./AnimateBody"
import AnimateHeading from "./AnimateHeading"
import AnimateParagraph from "./AnimateParagraph"
import AnimateTitle from "./AnimateTitle"
import GithubGraph from "./GithubGraph"
import SocialMedia from "./SocialMedia"

interface AboutProps {
  about: AboutConfig
  socials: SocialsConfig
  widgets: WidgetsConfig
  cvUrl?: string
  cvLabel?: string
}

export default function About({
  about,
  socials,
  widgets,
  cvUrl,
  cvLabel = "Download CV",
}: AboutProps) {
  return (
    <section
      id="about"
      className="relative mb-10 flex min-h-screen w-full items-center justify-center overflow-hidden"
    >
      <div className="mx-auto flex w-[90%] flex-col items-start justify-center lg:max-w-[1212.8px]">
        <div className="mb-10 flex w-full items-center justify-between gap-x-2 md:mb-16">
          <AnimateTitle
            title={about.title || "About me"}
            className="text-left text-[40px] font-bold leading-[0.9em] tracking-tighter sm:text-[45px] md:text-[60px] lg:text-[80px]"
            wordSpace="mr-[14px]"
            charSpace="mr-[0.0001em]"
          />
          <AboutGlobeAnimate />
        </div>

        <div className="mx-auto flex w-full flex-col lg:max-w-[1200px] lg:flex-row lg:gap-20">
          <div className="lg:mg-16 mb-10 flex w-full flex-col gap-4 text-[18px] font-light leading-relaxed tracking-wide md:mb-16 md:gap-6 md:text-[20px] md:leading-relaxed lg:max-w-[90%] lg:text-base ">
            {about.paragraphs.map((paragraph, index) => (
              <AnimateParagraph
                key={index}
                paragraph={paragraph}
                delay={1.5 + index * 0.25}
              />
            ))}

            {cvUrl && (
              <div className="pt-2">
                <a
                  href={cvUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  download
                  className="inline-flex items-center gap-2 rounded-full bg-zinc-900 px-5 py-2.5 text-sm font-semibold text-zinc-50 transition hover:bg-zinc-700 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-300"
                >
                  <FileDown className="h-4 w-4" />
                  <span>{cvLabel || "Download CV"}</span>
                </a>
              </div>
            )}
          </div>

          <div className="mb-24 flex w-full flex-col gap-4 leading-relaxed tracking-wide sm:mb-32 md:mb-40 md:gap-6 md:leading-relaxed lg:mb-16 lg:max-w-[90%]">
            {about.skillGroups.map((group, groupIndex) => (
              <div
                key={group.id || groupIndex}
                className="flex flex-col gap-4 md:gap-3"
              >
                <AnimateHeading
                  title={group.title}
                  delay={groupIndex === 0 ? 0.5 : 1.4}
                />
                {group.items.map((item, itemIndex) => (
                  <AnimateBody
                    key={itemIndex}
                    text={item}
                    delay={groupIndex === 0 ? 1 : 1.5}
                    className="text-sm"
                  />
                ))}
              </div>
            ))}
          </div>
        </div>

        <div className="flex w-full flex-col justify-between gap-4 lg:max-w-[1200px] ">
          {widgets.showGithubGraph && (
            <GithubGraph username={about.githubUsername} />
          )}
          <SocialMedia socials={socials} widgets={widgets} />
        </div>
      </div>
    </section>
  )
}
