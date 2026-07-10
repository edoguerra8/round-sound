#!/usr/bin/env node
/**
 * Resolve artworkUrl for every album in src/data/genres/*.json via the
 * Discogs database search API (single request per album, no detail call).
 *
 * "Discover on Apple Music" keeps working regardless (search-link fallback
 * in lib/appleMusic.ts) — this script only fills in real cover art.
 *
 * Idempotent: albums that already have an artworkUrl are skipped.
 * Usage: node scripts/enrich-discogs.mjs [--force]
 */
import { readdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = fileURLToPath(new URL("..", import.meta.url));
const GENRES_DIR = path.join(ROOT, "src/data/genres");
const FORCE = process.argv.includes("--force");
const PAUSE_MS = 1100; // Discogs allows 60 req/min authenticated; stay just under it

async function loadToken() {
  const env = await readFile(path.join(ROOT, ".env.local"), "utf8");
  const match = env.match(/^DISCOGS_TOKEN=(.+)$/m);
  if (!match) throw new Error("DISCOGS_TOKEN not found in .env.local");
  return match[1].trim();
}

const TOKEN = await loadToken();
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function normalize(s) {
  return s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/&/g, "and")
    .replace(/[^a-z0-9 ]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function similarity(a, b) {
  const wa = new Set(normalize(a).split(" "));
  const wb = new Set(normalize(b).split(" "));
  if (wa.size === 0 || wb.size === 0) return 0;
  let hit = 0;
  for (const w of wa) if (wb.has(w)) hit++;
  return hit / Math.max(wa.size, wb.size);
}

async function search(album, attempt = 1) {
  const q = encodeURIComponent(`${album.artist} ${album.title}`);
  const url = `https://api.discogs.com/database/search?q=${q}&type=release&per_page=10&token=${TOKEN}`;
  const res = await fetch(url, { headers: { "User-Agent": "DiggersMuseum/1.0" } });
  if (res.status === 429) {
    if (attempt > 4) throw new Error(`HTTP 429 after ${attempt} attempts`);
    const wait = 20000 * attempt;
    console.log(`  … rate limited, waiting ${wait / 1000}s`);
    await sleep(wait);
    return search(album, attempt + 1);
  }
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const data = await res.json();
  return data.results ?? [];
}

function pickBest(album, results) {
  let best = null;
  let bestScore = 0;
  for (const r of results) {
    if (!r.cover_image || !r.title) continue;
    // Discogs "title" is usually "Artist - Album"
    const [artistPart, ...rest] = r.title.split(" - ");
    const titlePart = rest.join(" - ") || r.title;
    const titleScore = similarity(album.title, titlePart);
    const artistScore = similarity(album.artist, artistPart);
    const yearOk = !r.year || Number(r.year) >= album.year - 3;
    const score = titleScore * 0.6 + artistScore * 0.4;
    if (yearOk && titleScore >= 0.28 && artistScore >= 0.3 && score > bestScore) {
      bestScore = score;
      best = r;
    }
  }
  return bestScore >= 0.45 ? best : null;
}

const files = (await readdir(GENRES_DIR)).filter((f) => f.endsWith(".json")).sort();
const unresolved = [];
let resolvedCount = 0;
let skippedCount = 0;

for (const file of files) {
  const filePath = path.join(GENRES_DIR, file);
  const genre = JSON.parse(await readFile(filePath, "utf8"));
  let touched = false;

  for (const album of genre.albums) {
    if (album.artworkUrl && !FORCE) {
      skippedCount++;
      continue;
    }
    let results = [];
    try {
      results = await search(album);
    } catch (err) {
      console.error(`  ! ${album.artist} — ${album.title}: ${err.message}`);
    }
    const best = pickBest(album, results);
    if (best) {
      album.artworkUrl = best.cover_image;
      resolvedCount++;
      console.log(`  ✓ [${genre.id}] ${album.artist} — ${album.title}`);
    } else {
      unresolved.push(`${genre.id}:${album.id}  (${album.artist} — ${album.title}, ${album.year})`);
      console.log(`  ✗ [${genre.id}] ${album.artist} — ${album.title}`);
    }
    touched = true;
    await sleep(PAUSE_MS);
  }

  if (touched) {
    await writeFile(filePath, JSON.stringify(genre, null, 2) + "\n", "utf8");
  }
}

console.log(`\n✨ Resolved ${resolvedCount}, skipped ${skippedCount} (already had artwork), unresolved ${unresolved.length}`);
if (unresolved.length) {
  console.log("\nUnresolved albums:");
  unresolved.forEach((u) => console.log(`  ${u}`));
}
