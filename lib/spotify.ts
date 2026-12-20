"use server"

export const getAccessToken = async () => {
  const clientId =
    process.env.SPOTIFY_CLIENT_ID || process.env.NEXT_PUBLIC_CLIENT_ID_SPOTIFY
  const clientSecret =
    process.env.SPOTIFY_CLIENT_SECRET ||
    process.env.NEXT_PUBLIC_CLIENT_SECRET_SPOTIFY
  const refreshToken =
    process.env.SPOTIFY_REFRESH_TOKEN ||
    process.env.NEXT_PUBLIC_REFRESH_TOKEN_SPOTIFY

  if (!clientId || !clientSecret || !refreshToken) {
    return null
  }

  const myHeaders = new Headers()
  myHeaders.append("Content-Type", "application/x-www-form-urlencoded")

  const urlencoded = new URLSearchParams()
  urlencoded.append("client_id", clientId)
  urlencoded.append("client_secret", clientSecret)
  urlencoded.append("grant_type", "refresh_token")
  urlencoded.append("refresh_token", refreshToken)

  const requestOptions = {
    method: "POST",
    headers: myHeaders,
    body: urlencoded,
    next: { revalidate: 3600 },
  }

  try {
    const response = await fetch(
      "https://accounts.spotify.com/api/token",
      requestOptions
    )
    if (!response.ok) return null
    const data = await response.json()
    return data.access_token || null
  } catch {
    return null
  }
}

export async function getCurrentTrack(accessToken: string) {
  const myHeaders = new Headers()
  myHeaders.append("Authorization", `Bearer ${accessToken}`)

  const requestOptions = {
    method: "GET",
    headers: myHeaders,
    next: { revalidate: 0 },
  }

  try {
    const response = await fetch(
      "https://api.spotify.com/v1/me/player/currently-playing",
      requestOptions
    )

    if (response.status === 204 || !response.ok) {
      return null
    }

    const data = await response.json()
    return data?.item ? data : null
  } catch {
    return null
  }
}

export async function getLastPlayedTrack(accessToken: string) {
  const myHeaders = new Headers()
  myHeaders.append("Authorization", `Bearer ${accessToken}`)

  const requestOptions = {
    method: "GET",
    headers: myHeaders,
    next: { revalidate: 60 },
  }

  try {
    const response = await fetch(
      "https://api.spotify.com/v1/me/player/recently-played?limit=1",
      requestOptions
    )

    if (!response.ok) {
      return null
    }

    const data = await response.json()
    return data?.items?.length ? data : null
  } catch {
    return null
  }
}
