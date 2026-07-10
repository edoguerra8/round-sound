# Diggers' Museum

**A record shop where nothing is for sale.**
247 rooms · ~5,100 records — a starting point for understanding music.

An interactive museum of genre maps: each genre is a room, each album a sleeve on the wall.
Where a shop would say *buy*, this museum says **Discover** — the only call-to-action opens
the album on Apple Music. No algorithm, no queue: just choose, and listen.

## Concept

- **The Lobby** (`/`) — the entrance hall. Genre rooms grouped into wings (Rock, Metal, Punk,
  Pop, Hip-Hop, Electronic, Jazz, Blues, Soul/Funk/R&B, Country & Folk, Classical, Reggae &
  Caribbean, Latin America, Africa, Asia & Middle East, Europe & Mediterranean, Experimental).
  Each wing is collapsed by default — click to expand it, smoothly, into its rooms.
- **The Room** (`/room/:genreId`) — the heart: every record in the room on a simple shelf,
  ordered chronologically. Filters narrow by decade or country. The "START HERE" record is
  marked for a way in.
- **The Listening Booth** (`/room/:genreId/album/:albumId`) — the album drawer: tilting
  sleeve with a vinyl peeking out, wall-text blurb, **Discover on Apple Music**, and
  **Sample DNA** (curated sample genealogy + gateway to WhoSampled).
- **The Crate** — a wishlist, not a cart. Checkout prints a receipt: `TOTAL: 0.00 — PAID IN CURIOSITY`,
  with one click to copy every Apple Music link.
- **⌘K** — search every record and every room.

## Tech

- **Vite + React 19 + TypeScript**, fully static, no backend.
- **Framer Motion** for drawers, crates, wing expansion and page transitions.
- Hand-written CSS with design tokens; **dark/light** theme (system-aware, persisted).
- Mobile-first: the booth becomes a bottom sheet.
- `prefers-reduced-motion` respected globally.

## Getting started

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # type-check + production build
```

## Data pipeline

All content lives in `src/data/genres/*.json` (one file per room): albums (artist, title,
year, country, curatorial blurb, grid position).

```bash
node scripts/enrich-discogs.mjs          # resolve artwork via Discogs (idempotent)
node scripts/enrich-discogs.mjs --force  # re-resolve everything
```

The script searches Discogs for each album, verifies matches by title/artist similarity and
year sanity, and bakes `artworkUrl` back into the JSONs. Albums without a resolved cover
gracefully fall back to a typographic sleeve; the Discover button always works, falling back
to an Apple Music search link when no direct match was resolved.

## File tree

```
diggers-museum/
├── index.html
├── package.json
├── vite.config.ts
├── scripts/
│   └── enrich-discogs.mjs           # build-time artwork resolver (Discogs)
└── src/
    ├── main.tsx                     # entry, router mount
    ├── App.tsx                      # header, routes, global drawers
    ├── types.ts                     # GenreMap / Album / SampleLink
    ├── styles/
    │   ├── tokens.css               # design tokens, dark & light themes
    │   ├── base.css                 # reset, typography
    │   ├── motion.css               # shared keyframes + reduced-motion
    │   └── app.css / lobby.css / room.css / booth.css / crate.css / omni.css
    ├── data/
    │   ├── index.ts                 # registry, families, lookups, global ids
    │   ├── samples.json             # curated Sample DNA entries
    │   └── genres/                  # 247 rooms, ~5,100 records
    ├── lib/
    │   ├── appleMusic.ts            # Discover URLs + artwork sizing
    │   ├── whoSampled.ts            # WhoSampled gateway URLs
    │   ├── theme.ts                 # dark/light hook
    │   └── crate.ts                 # localStorage wishlist store
    ├── hooks/
    │   └── useMediaQuery.ts
    └── components/
        ├── lobby/    Lobby · WingSection · GenreCrate · Marquee
        ├── room/     Room · RoomShelf · RoomFilters
        ├── album/    ListeningBooth · SleeveArt · DiscoverButton · SampleDNA
        ├── crate/    CrateDrawer · Receipt
        └── shared/   SearchOmni · AlbumCover · ThemeToggle · Flag · NoiseOverlay
```

## Credits

Sample genealogy links point to [WhoSampled](https://www.whosampled.com).
Artwork © Discogs. Album links © Apple.
