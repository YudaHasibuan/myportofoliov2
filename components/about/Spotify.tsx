"use client"

import { useGetDataSpotify } from "@/hooks/useGetDataSpotify"
import { ArrowUpRight } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { LogoSpotify } from "../LogoIcon"

interface SpotifyProps {
  spotifyUrl?: string
}

export default function Spotify({ spotifyUrl }: SpotifyProps) {
  const { data, error, isLoading } = useGetDataSpotify()

  if (isLoading) {
    return (
      <div className="inline-flex min-w-[250px] rounded-xl bg-zinc-200 p-3 pr-3 dark:bg-zinc-800 md:pr-10">
        <div className="w-[75px] animate-pulse overflow-hidden rounded-lg p-5 sm:w-[100px]">
          <LogoSpotify className="h-8 w-8" />
        </div>

        <div className="mx-5">
          <div className="mb-5 mt-1">
            <div className="w-28 animate-pulse rounded-full bg-zinc-300 p-2 dark:bg-zinc-700 sm:w-40"></div>
          </div>
          <div className="mb-2 w-32 animate-pulse rounded-full bg-zinc-300 p-3 dark:bg-zinc-700 sm:w-48"></div>
          <div className="w-40 animate-pulse rounded-full bg-zinc-300 p-2 dark:bg-zinc-700 sm:w-52"></div>
        </div>
      </div>
    )
  }

  if (error || !data) {
    if (spotifyUrl) {
      return (
        <Link
          href={spotifyUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex min-w-[250px] items-center justify-between gap-4 rounded-xl bg-zinc-200 p-4 text-xs text-zinc-700 transition hover:bg-zinc-300/80 dark:bg-zinc-800 dark:text-zinc-200 dark:hover:bg-zinc-700/80"
        >
          <div className="flex items-center gap-4">
            <LogoSpotify className="h-8 w-8 shrink-0 text-[#1DB954]" />
            <div>
              <p className="text-sm font-bold">Spotify Artist</p>
              <p className="text-xs opacity-75 group-hover:underline">
                Dengarkan profil Spotify saya
              </p>
            </div>
          </div>
          <ArrowUpRight className="h-4 w-4 shrink-0 opacity-60 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </Link>
      )
    }

    return (
      <div className="flex min-w-[250px] items-center gap-4 rounded-xl bg-zinc-200 p-4 text-xs text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300">
        <LogoSpotify className="h-8 w-8 shrink-0" />
        <div>
          <p className="font-semibold">Spotify</p>
          <p className="text-[11px] opacity-75">Tidak sedang memutar lagu</p>
        </div>
      </div>
    )
  }

  return (
    <div className="flex min-w-[250px] max-w-full items-center justify-start rounded-xl bg-zinc-200 p-3 pr-3 dark:bg-zinc-800 md:pr-10">
      <Link href={data.href} target="_blank" rel="noopener noreferrer">
        <div className="relative w-[75px] overflow-hidden rounded-lg sm:w-[100px]">
          <Image
            src={data?.albumArt?.url || "/images/og-images.jpg"}
            alt="Album art"
            width={100}
            height={100}
          />
          <div className="absolute bottom-0 right-3 z-20 w-6">
            <LogoSpotify className="h-8 w-8" />
          </div>
        </div>
      </Link>

      <div className="mx-5 overflow-x-hidden">
        <div className="mb-3 flex items-center gap-2">
          <h3 className="text-xs font-semibold sm:text-sm">
            {data.currentlyPlaying ? "LISTENING TO SPOTIFY" : "LAST PLAYED"}
          </h3>
          {spotifyUrl && (
            <Link
              href={spotifyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[11px] font-medium underline opacity-75 hover:opacity-100"
            >
              Profile
            </Link>
          )}
        </div>
        <a
          href={data.href}
          target="_blank"
          rel="noopener noreferrer"
          className="hover:animate-marquee line-clamp-1 text-base font-bold hover:line-clamp-none hover:whitespace-nowrap hover:underline sm:text-lg"
        >
          {data.name}
        </a>
        <div className="hover:animate-marquee line-clamp-1 text-sm font-semibold hover:line-clamp-none hover:whitespace-nowrap sm:text-base">
          By
          {data?.artists.map((artist, i) => (
            <span key={`artist${i}`} className="ml-1">
              <a
                className="hover:cursor-pointer hover:underline"
                href={artist.url}
                target="_blank"
                rel="noopener noreferrer"
              >
                {artist.name}
              </a>
              {i === data.artists.length - 1 ? "" : ","}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}
