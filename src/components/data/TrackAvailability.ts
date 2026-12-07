import { apiCall } from "helpers"
import { Track } from "spotify"

export interface Availability {
  playable: "TRUE" | "FALSE" | "UNKNOWN"
  reason: string
  relinked: "TRUE" | "FALSE" | "UNKNOWN"
}

const unknown: Availability = { playable: "UNKNOWN", reason: "", relinked: "UNKNOWN" }

// Query the user's registered Spotify market explicitly. A missing is_playable
// field must never be interpreted as false.
export async function getTrackAvailability(tracks: Track[]): Promise<Map<string, Availability>> {
  const byUri = new Map<string, Availability>()
  const ids = [...new Set(tracks.filter(t => !t.is_local && t.id).map(t => t.id!))]
  for (let offset = 0; offset < ids.length; offset += 50) {
    const batch = ids.slice(offset, offset + 50)
    const url = `https://api.spotify.com/v1/tracks?ids=${batch.join(",")}&market=from_token`
    const response = await apiCall<{ tracks: (Track | null)[] }>(url)
    response.data.tracks.forEach((track, index) => {
      const uri = `spotify:track:${batch[index]}`
      byUri.set(uri, track ? {
        playable: track.is_playable === true ? "TRUE" : track.is_playable === false ? "FALSE" : "UNKNOWN",
        reason: track.restrictions?.reason || "",
        relinked: track.linked_from ? "TRUE" : "FALSE"
      } : { ...unknown })
    })
  }
  tracks.forEach(track => {
    if (!byUri.has(track.uri)) byUri.set(track.uri, { ...unknown })
  })
  return byUri
}
