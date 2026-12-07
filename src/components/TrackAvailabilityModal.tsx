import React, { useEffect, useMemo, useState } from "react"
import { Badge, Button, Form, Modal, Spinner, Table } from "react-bootstrap"
import TracksBaseData, { TrackItem } from "./data/TracksBaseData"
import { Availability, getTrackAvailability } from "./data/TrackAvailability"
import { TracksPlaylist } from "./data/PlaylistsData"

type Filter = "all" | "unavailable" | "relinked" | "unknown"

export default function TrackAvailabilityModal({ playlist, onClose, onApiError }: {
  playlist: TracksPlaylist
  onClose: () => void
  onApiError: (error: unknown) => void
}) {
  const [items, setItems] = useState<TrackItem[]>([])
  const [statuses, setStatuses] = useState<Map<string, Availability>>(new Map())
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState<Filter>("all")

  useEffect(() => {
    let active = true
    async function load() {
      try {
        const tracks = await new TracksBaseData(playlist).trackItems()
        const result = await getTrackAvailability(tracks.map(item => item.track))
        if (active) { setItems(tracks); setStatuses(result) }
      } catch (error) {
        if (active) { onApiError(error); onClose() }
      } finally {
        if (active) setLoading(false)
      }
    }
    void load()
    return () => { active = false }
  }, [playlist, onApiError, onClose])

  const visible = useMemo(() => items.filter(item => {
    const status = statuses.get(item.track.uri)
    if (filter === "unavailable") return status?.playable === "FALSE"
    if (filter === "relinked") return status?.relinked === "TRUE"
    if (filter === "unknown") return status?.playable === "UNKNOWN"
    return true
  }), [items, statuses, filter])

  return <Modal show onHide={onClose} size="xl" scrollable>
    <Modal.Header closeButton><Modal.Title>Track availability — {playlist.name}</Modal.Title></Modal.Header>
    <Modal.Body>
      <p className="text-muted small">Availability is checked for your Spotify account's country. Relinked tracks use a replacement recording. Unknown means Spotify did not supply a definitive answer.</p>
      {loading ? <p><Spinner size="sm" /> Checking tracks with Spotify…</p> : <>
        <Form.Select aria-label="Filter track availability" className="mb-3" value={filter} onChange={event => setFilter(event.target.value as Filter)}>
          <option value="all">All tracks ({items.length})</option>
          <option value="unavailable">Unavailable ({items.filter(item => statuses.get(item.track.uri)?.playable === "FALSE").length})</option>
          <option value="relinked">Relinked ({items.filter(item => statuses.get(item.track.uri)?.relinked === "TRUE").length})</option>
          <option value="unknown">Unknown ({items.filter(item => statuses.get(item.track.uri)?.playable === "UNKNOWN").length})</option>
        </Form.Select>
        <Table striped hover responsive size="sm">
          <thead><tr><th>Song</th><th>Artist</th><th>Availability</th><th>Reason</th></tr></thead>
          <tbody>{visible.map((item, index) => {
            const status = statuses.get(item.track.uri)
            return <tr key={`${item.track.uri}-${index}`}>
              <td>{item.track.name}</td>
              <td>{item.track.artists.map(artist => artist.name).join(", ")}</td>
              <td>{status?.playable === "TRUE" ? <Badge bg={status.relinked === "TRUE" ? "warning" : "success"}>{status.relinked === "TRUE" ? "Relinked" : "Playable"}</Badge> : status?.playable === "FALSE" ? <Badge bg="danger">Unavailable</Badge> : <Badge bg="secondary">Unknown</Badge>}</td>
              <td>{status?.reason || "—"}</td>
            </tr>
          })}</tbody>
        </Table>
      </>}
    </Modal.Body>
    <Modal.Footer><Button variant="secondary" onClick={onClose}>Close</Button></Modal.Footer>
  </Modal>
}
