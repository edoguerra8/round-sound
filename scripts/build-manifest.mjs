// Generates the lightweight indexes the app loads instead of the full data:
//  - src/data/manifest.json      eager: room summaries (no artwork) + one
//                                 8-cover mosaic per wing for the lobby headers
//  - src/data/stacks.json        lazy: the 5-sleeve stack per room crate,
//                                 fetched when a wing first expands
//  - src/data/search-index.json  lazy: compact album index for ⌘K search
// Full room JSONs stay in src/data/genres/ and are code-split per room.
// Runs automatically via the predev/prebuild npm hooks.
import fs from "node:fs";
import path from "node:path";

const GENRES_DIR = "src/data/genres";

const genres = fs
  .readdirSync(GENRES_DIR)
  .filter((f) => f.endsWith(".json"))
  .map((f) => JSON.parse(fs.readFileSync(path.join(GENRES_DIR, f), "utf8")))
  .sort((a, b) => a.title.localeCompare(b.title, "en"));

const summaries = [];
const stacks = {};
const mosaicByFamily = {};
const indexGenres = [];
const indexAlbums = [];

for (const g of genres) {
  const years = g.albums.map((a) => a.year).filter(Boolean);
  const anchor = g.albums.find((a) => a.startHere) ?? g.albums[0];
  const withArt = (a) => (a.artworkUrl ? 1 : 0);
  // stack: the START HERE sleeve first, then the best-covered records
  const rest = g.albums
    .filter((a) => a.id !== anchor.id)
    .sort((a, b) => withArt(b) - withArt(a))
    .slice(0, 4);

  summaries.push({
    id: g.id,
    title: g.title,
    family: g.family,
    ...(g.tier ? { tier: g.tier } : {}),
    ...(g.teaser ? { teaser: g.teaser } : {}),
    palette: g.palette,
    albumCount: g.albums.length,
    yearFrom: years.length ? Math.min(...years) : 1900,
    yearTo: years.length ? Math.max(...years) : 2025,
  });

  stacks[g.id] = [anchor, ...rest].map((a) => ({
    artist: a.artist,
    title: a.title,
    ...(a.artworkUrl ? { artworkUrl: a.artworkUrl } : {}),
  }));

  // wing mosaics: one well-covered sleeve per room, up to 8 per wing
  const face = anchor.artworkUrl ? anchor : g.albums.find((a) => a.artworkUrl);
  if (face) {
    (mosaicByFamily[g.family] ??= []).push({
      artist: face.artist,
      title: face.title,
      artworkUrl: face.artworkUrl,
    });
  }

  const gi = indexGenres.push({ id: g.id, title: g.title }) - 1;
  for (const a of g.albums) indexAlbums.push([gi, a.id, a.artist, a.title, a.year]);
}

// spread mosaic picks across the wing instead of taking the first rooms alphabetically
for (const fam of Object.keys(mosaicByFamily)) {
  const all = mosaicByFamily[fam];
  const step = Math.max(1, Math.floor(all.length / 8));
  mosaicByFamily[fam] = all.filter((_, i) => i % step === 0).slice(0, 8);
}

fs.writeFileSync(
  "src/data/manifest.json",
  JSON.stringify({ genres: summaries, mosaics: mosaicByFamily }) + "\n",
);
fs.writeFileSync("src/data/stacks.json", JSON.stringify(stacks) + "\n");
fs.writeFileSync(
  "src/data/search-index.json",
  JSON.stringify({ genres: indexGenres, albums: indexAlbums }) + "\n",
);

const kb = (f) => (fs.statSync(f).size / 1024).toFixed(0) + " KB";
console.log(
  `manifest ${kb("src/data/manifest.json")} · stacks ${kb("src/data/stacks.json")} · search-index ${kb("src/data/search-index.json")} · ${genres.length} rooms, ${indexAlbums.length} records`,
);
