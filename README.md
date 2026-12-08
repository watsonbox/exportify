[![CI](https://github.com/watsonbox/exportify/actions/workflows/ci.yml/badge.svg?branch=master)](https://github.com/watsonbox/exportify/actions/workflows/ci.yml)

<a href="https://exportify.app/"><img src="assets/screenshot.png"/></a>

Export your Spotify playlists, Liked Songs and saved albums to [CSV](https://en.wikipedia.org/wiki/Comma-separated_values) by clicking on this link: [https://exportify.app/](https://exportify.app/).

As many users have noted, there is no way to export/archive/backup playlists from the Spotify client for safekeeping. This application provides a simple interface for doing that using the [Spotify Web API](https://developer.spotify.com/documentation/web-api/).

**No data will be saved - the entire application runs in the browser.**

## Features

- ⚙️ Optional inclusion of album, artist and audio features data in export files
- 🔍 Playlist search with [advanced search syntax](#advanced-search-syntax) and results export
- 💿 Saved albums export, one line per album
- 🌓 Dark mode
- 🗺 Available in 15 languages (English, French, Spanish, Italian, German, Portuguese, Swedish, Dutch, Greek, Turkish, Japanese, Arabic, Simplified Chinese, Traditional Chinese and Cantonese)
- 📱 Mobile friendly
- ℹ Quick reference help
- 🚀 [Advanced rate limiting handling](https://github.com/watsonbox/exportify/pull/75) for speedy exports
- 👩‍💻 Modern [React-based development stack](#stack) + test suite

## Usage

1. Fire up [the app](https://exportify.app/)
2. Click 'Get Started'
3. Grant Exportify read-only access to your playlists and library
4. Click the 'Export' button to export a playlist

Click 'Export All' to save a zip file containing a CSV file for each playlist in your account. This may take a while when many playlists exist and/or they are large.

Liked Songs and saved albums appear as the first rows of the table. 'Export All' includes them, with your saved albums as `saved_albums.csv`.

### Re-importing Playlists

Once playlists are saved, it's also pretty straightforward to re-import them into Spotify. Open up the CSV file in Excel, for example, select and copy the `spotify:track:xxx` URIs, then simply create a playlist in Spotify and paste them in. This has only been tested with the desktop app.

### Export Format

Track data is exported in [UTF-8](https://en.wikipedia.org/wiki/UTF-8) encoded [CSV](http://en.wikipedia.org/wiki/Comma-separated_values) format with the following fields from the [Spotify track object](https://developer.spotify.com/documentation/web-api/reference/get-several-tracks):

- Track URI
- Track Name
- Artist URI(s)
- Artist Name(s)
- Album URI
- Album Name
- Album Artist URI(s)
- Album Artist Name(s)
- Album Release Date
- Album Image URL (typically 640x640px jpeg)
- Disc Number
- Track Number
- Track Duration (ms)
- Track Preview URL (mp3)
- Explicit?
- Popularity
- ISRC ([International Standard Recording Code](https://isrc.ifpi.org/en/))
- Added By
- Added At

By clicking on the cog, additional data can be exported.

<a href="https://watsonbox.github.io/exportify/"><img src="https://user-images.githubusercontent.com/17737/100668594-72be1600-335c-11eb-90d6-c9ae873e347d.png"/></a>

By selecting "Include artists data", the following fields will be added from the [Spotify artist object](https://developer.spotify.com/documentation/web-api/reference/get-multiple-artists):

- Artist Genres

And by selecting "Include audio features data", the following fields will be added from the [Spotify audio features object](https://developer.spotify.com/documentation/web-api/reference/get-several-audio-features):

- Danceability
- Energy
- Key
- Loudness
- Mode
- Speechiness
- Acousticness
- Instrumentalness
- Liveness
- Valence
- Tempo
- Time Signature

Additionally, by selecting "Include album data", the following fields will be added from the [Spotify album object (full)](https://developer.spotify.com/documentation/web-api/reference/get-an-album)

- Album Genres
- Label
- Copyrights

Note that the more data being exported, the longer the export will take.

#### Saved Albums

Saved albums are exported one line per album, most recently saved first, with these fields from the [Spotify album object](https://developer.spotify.com/documentation/web-api/reference/get-users-saved-albums):

- Album URI
- Album Name
- Album Artist URI(s)
- Album Artist Name(s)
- Album Type (album, single or compilation)
- Album Release Date
- Total Tracks
- Label
- UPC ([Universal Product Code](https://en.wikipedia.org/wiki/Universal_Product_Code))
- Popularity
- Album Image URL
- Added At (when the album was saved)

The settings under the cog don't apply to this file.

### Playlist Search

If you're searching for a specific playlist to export, you can use the search facility to find it quickly by name:

<a href="https://watsonbox.github.io/exportify/"><img src="https://user-images.githubusercontent.com/17737/100201109-eb0d7d00-2eff-11eb-993e-7ed955e2361c.gif"/></a>

- Searching is _case-insensitive_.
- Search results can be exported as a zip file by clicking "Export Results"

> [!WARNING]
> Please be aware that if you have a very large number of playlists, there may be a small delay before the first search results appear since the Spotify API itself doesn't allow for searching directly, so all playlists must be retrieved first.

#### Advanced Search Syntax

Certain search queries have special meaning:

| Search query | Meaning |
|----|----|
| `public:true` | Only show public playlists |
| `public:false` | Only show private playlists |
| `collaborative:true` | Only show collaborative playlists |
| `collaborative:false` | Don't show collaborative playlists |
| `owner:me` | Only show playlists I own |
| `owner:[owner]` | Only show playlists owned by `[owner]` |

## Track Playability Enhancement (TokyoWars Fork)

This fork adds Spotify track availability checking to the original [Exportify](https://github.com/watsonbox/exportify) project.

**New features:**
- Check Tracks button for inspecting playlist availability.
- Playable, Unavailable, Relinked, and Unknown track status indicators.
- Filtering to help identify unavailable tracks.
- Additional track availability information in CSV exports.
- Read-only operation: no Spotify playlists are modified.

See [PLAYABILITY.md](PLAYABILITY.md) for further details.

### Run locally (macOS, Windows, Linux)

**Prerequisites:**

- Node.js and npm installed.
- A Spotify account.
- A compatible Spotify Developer application and Client ID if required for local authentication.

**1. Download the Playability version**

Clone the feature branch:

```bash
git clone --branch feature/track-playability https://github.com/TokyoWars/exportify.git
cd exportify
```

Alternatively, use GitHub's **Code → Download ZIP** option while viewing the feature branch, extract the ZIP, and open a terminal in the extracted directory.

**2. Install dependencies**

```bash
npx --yes pnpm@10 install
```

**3. Start Exportify**

```bash
npx --yes pnpm@10 start
```

**4. Open the application**

Visit:

http://127.0.0.1:3000

Keep the terminal running while using Exportify.

**5. Authenticate with Spotify**

Click **Get Started** and authorize Spotify access.

If local authentication requires your own Spotify application:

1. Visit https://developer.spotify.com/dashboard.
2. Create or select a Spotify app.
3. Register `http://127.0.0.1:3000/` as its redirect URI.
4. Open Exportify using:

   `http://127.0.0.1:3000/?app_client_id=YOUR_CLIENT_ID`

Replace `YOUR_CLIENT_ID` with your own Spotify application's Client ID.

Spotify Developer access and app-user restrictions may apply. Do not publish a Spotify Client Secret.

**6. Check track availability**

Once signed in:

1. Find the desired playlist.
2. Click **Check Tracks**.
3. Review the availability indicators.
4. Use the available filters to identify problematic tracks.
5. Export the playlist to CSV for further analysis.

Availability is determined from Spotify API information and may vary by market. An Unknown status does not necessarily mean a track is unplayable.

### Run automated tests

```bash
npx --yes pnpm@10 exec vitest run
```

### Build for production

```bash
npx --yes pnpm@10 build
```

**Verification:** The contribution passed 294 automated tests across 15 test files, with successful TypeScript compilation and a production build on December 7, 2026.

### Credits

Original Exportify project: [watsonbox/exportify](https://github.com/watsonbox/exportify)

Track Playability Enhancement: [TokyoWars](https://github.com/TokyoWars), with AI-assisted implementation.

Licensed under the original project's MIT license.

## Development

In the project directory, first run `pnpm install` to set up dependencies, then you can run:

**`pnpm start`**

Runs the app with the [Vite](https://vite.dev/) development server.\
Open [http://127.0.0.1:3000](http://127.0.0.1:3000) to view it in the browser. The page updates as you make edits.

**`pnpm test`**

Launches [Vitest](https://vitest.dev/) in watch mode. Use `pnpm test --run` to run the suite once.

**`pnpm build`**

Typechecks and builds the app for production to the `dist` folder. `pnpm preview` serves that build locally.

### Stack

In addition to [Vite](https://vite.dev/) and [Vitest](https://vitest.dev/), the application is built using the following tools/libraries:

* [React](https://reactjs.org/) - A JavaScript library for building user interfaces
* [Bootstrap 5](https://getbootstrap.com/) - styling and UI components
* [Font Awesome 6](https://fontawesome.com/) - vector icon set and toolkit
* [react-i18next](https://react.i18next.com/) - internationalization framework
* [React Testing Library](https://testing-library.com/docs/react-testing-library/intro/) - light-weight solution for testing React DOM nodes
* [MSW](https://mswjs.io/) - network-level request mocking (more of my own thoughts [here](https://watsonbox.github.io/posts/2020/11/30/discovering-msw.html))

### History

- 2015: Exportify is [born](https://github.com/watsonbox/exportify/commit/b284822e12c3adea8fb83258fdb00ec4690701e1)
- 2020: [Major release](https://watsonbox.github.io/posts/2020/12/02/exportify-refresh.html) including search, artist and audio features, liked songs export, and a new rate limiting system
- 2024: [Major release](https://watsonbox.github.io/posts/2024/09/04/exportify-updates.html) including dark mode, internationalization, and search enhancements

## Notes

- According to Spotify's [documentation](https://developer.spotify.com/web-api/working-with-playlists/):

  > Folders are not returned through the Web API at the moment, nor can be created using it".

  Unfortunately that's just how it is.

- I've [gone to some lengths](https://github.com/watsonbox/exportify/pull/75) to try to eliminate errors resulting from excessively high usage of the Spotify API. Nonetheless, exporting data in bulk is a fairly request-intensive process, so please do try to use this tool responsibly. If you do require more throughput, please consider [creating your own Spotify application](https://github.com/watsonbox/exportify/issues/6#issuecomment-110793132) which you can use with Exportify directly.

- Disclaimer: It should be clear, but this project is not affiliated with Spotify in any way. It's just an app using their API like any other, with a cheeky name and logo 😇.

- In case you don't see the playlists you were expecting to see and realize you've accidentally deleted them, it's actually possible to [recover them](https://support.spotify.com/us/article/can-i-recover-a-deleted-playlist/).


## Error Monitoring

Error monitoring provided by Bugsnag.

<a href="http://www.bugsnag.com">
  <img src="assets/bugsnag.png" width="200" />
</a>

## Running With Docker

The Docker image builds the production bundle and serves it with nginx on port 80. To build and run it:

**`docker build . -t exportify`**

**`docker run --rm -p 3000:80 exportify`**

And then open [http://127.0.0.1:3000](http://127.0.0.1:3000) to view it in the browser. Spotify only accepts logins redirected back to a registered address, so keep the host port at 3000 and use `127.0.0.1` rather than `localhost`. To serve it anywhere else, register that address as a redirect URI on your own Spotify application and open Exportify with `?app_client_id=<your client ID>`.

## Contributing

1. Fork it ( https://github.com/watsonbox/exportify/fork )
2. Create your feature branch (`git checkout -b my-new-feature`)
3. Commit your changes (`git commit -am 'Add some feature'`)
4. Push to the branch (`git push origin my-new-feature`)
5. Create a new Pull Request
