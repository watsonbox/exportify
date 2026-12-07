# Spotify Track Playability Enhancement

**Contributor:** [TokyoWars](https://github.com/TokyoWars)

## Overview

This enhancement adds track availability checking to Exportify, making it easier to identify Spotify songs that are no longer playable in a user's market.

## Features

- **Check Tracks:** Inspect the availability of songs in a playlist.
- **Status indicators:** Identify playable, unavailable, relinked, and unknown tracks.
- **Filtering:** Display unavailable tracks without manually reviewing the entire playlist.
- **CSV export:** Include availability status, restriction reasons, and relinking information.

## How to use

1. Sign in to Exportify with Spotify.
2. Locate the playlist you want to inspect.
3. Click **Check Tracks**.
4. Review or filter the availability results.
5. Export the playlist to CSV to analyze the availability information.

## Limitations

Availability depends on Spotify API responses and the account's market. Some tracks may have an unknown status, and Spotify may substitute another recording for an unavailable track.

## Credits

Exportify was originally developed by [watsonbox](https://github.com/watsonbox/exportify).

Track Playability Enhancement contributed by [TokyoWars](https://github.com/TokyoWars), with AI-assisted implementation.