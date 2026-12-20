import {
  getAccessToken,
  getCurrentTrack,
  getLastPlayedTrack,
} from "@/lib/spotify"
import { Artist, CurrentlyPlaying } from "@/types/currently-playing"
import {
  RecentlyPlayed,
  Artist as ArtistRecently,
} from "@/types/recently-played"
import { NextResponse } from "next/server"

export const dynamic = "force-dynamic"

export async function GET() {
  const accessToken = await getAccessToken()

  if (!accessToken) {
    return NextResponse.json(
      { error: "Spotify credentials not configured" },
      { status: 503 }
    )
  }

  const track = (await getCurrentTrack(accessToken)) as CurrentlyPlaying | null
  if (track?.item) {
    return NextResponse.json({
      name: track.item.name,
      artists: track.item.artists.map((artist: Artist) => ({
        name: artist.name,
        url: artist.external_urls.spotify,
      })),
      href: track.item.external_urls.spotify,
      albumArt: track.item.album.images[0],
      currentlyPlaying: true,
    })
  }

  const lastTrack = (await getLastPlayedTrack(
    accessToken
  )) as RecentlyPlayed | null
  if (lastTrack?.items?.length) {
    const item = lastTrack.items[0].track
    return NextResponse.json({
      name: item.name,
      artists: item.artists.map((artist: ArtistRecently) => ({
        name: artist.name,
        url: artist.external_urls.spotify,
      })),
      href: item.external_urls.spotify,
      albumArt: item.album.images[0],
      currentlyPlaying: false,
    })
  }

  return NextResponse.json(
    { error: "No Spotify track data available" },
    { status: 404 }
  )
}
