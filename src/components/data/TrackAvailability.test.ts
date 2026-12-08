import { server } from "../../mocks/server"
import { spotifyGet } from "../../mocks/handlers"
import { API, buildTrack, buildLocalTrack } from "../../test/fixtures/spotify/builders"
import { getTrackAvailability } from "./TrackAvailability"

beforeEach(() => localStorage.setItem("access_token", "TEST_ACCESS_TOKEN"))

test("identifies unplayable tracks and playable relinked replacements", async () => {
  server.use(spotifyGet(`${API}/tracks`, () => ({ tracks: [
    buildTrack({ id: "gone", is_playable: false, restrictions: { reason: "market" } }),
    buildTrack({ id: "substitute", is_playable: true, linked_from: { uri: "spotify:track:original" } })
  ] })))
  const result = await getTrackAvailability([buildTrack({ id: "gone" }), buildTrack({ id: "original" })])
  expect(result.get("spotify:track:gone")).toEqual({ playable: "FALSE", reason: "market", relinked: "FALSE" })
  expect(result.get("spotify:track:original")).toEqual({ playable: "TRUE", reason: "", relinked: "TRUE" })
})

test("a local file without an API track ID is unknown", async () => {
  const local = buildLocalTrack({ name: "Home recording", artist: "Me", album: "Local", duration_ms: 30000 })
  const result = await getTrackAvailability([local])
  expect(result.get(local.uri)?.playable).toBe("UNKNOWN")
})
