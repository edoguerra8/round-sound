#!/usr/bin/env node
/**
 * Resolve appleMusicUrl + artworkUrl for every album in src/data/genres/*.json
 * via the iTunes Search API, and write the results back into the JSON files.
 *
 * Idempotent: albums that already have an appleMusicUrl are skipped.
 * Unresolved albums are listed at the end for manual review.
 *
 * Usage: node scripts/enrich-itunes.mjs [--force]
 */
import { readdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const GENRES_DIR = fileURLToPath(new URL("../src/data/genres/", import.meta.url));
const FORCE = process.argv.includes("--force");
const PAUSE_MS = 4200; // iTunes allows ~20 req/min per IP; stay well under it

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

async function fetchResults(url, attempt = 1) {
  const res = await fetch(url, { headers: { accept: "application/json" } });
  if (res.status === 429 || res.status === 403) {
    if (attempt > 4) throw new Error(`HTTP ${res.status} after ${attempt} attempts`);
    const wait = 120000 * attempt; // 403 blocks can take minutes to lift
    console.log(`  … rate limited (${res.status}), waiting ${wait / 1000}s`);
    await sleep(wait);
    return fetchResults(url, attempt + 1);
  }
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const data = await res.json();
  return data.results ?? [];
}

async function searchAlbum(album) {
  // pass 1: artist + title in one term
  const combined = encodeURIComponent(`${album.artist} ${album.title}`);
  const results = await fetchResults(`https://itunes.apple.com/search?term=${combined}&entity=album&limit=8`);
  if (pickBest(album, results)) return results;

  // pass 2: iTunes often whiffs on combined terms (e.g. "Frank Ocean Blonde");
  // search the title alone and let pickBest verify the artist
  await sleep(PAUSE_MS);
  const titleOnly = encodeURIComponent(album.title);
  return fetchResults(
    `https://itunes.apple.com/search?term=${titleOnly}&entity=album&attribute=albumTerm&limit=12`,
  );
}

function pickBest(album, results) {
  let best = null;
  let bestScore = 0;
  for (const r of results) {
    if (!r.collectionViewUrl || !r.collectionName) continue;
    const titleScore = similarity(album.title, r.collectionName);
    const artistScore = similarity(album.artist, r.artistName ?? "");
    const releaseYear = r.releaseDate ? Number(r.releaseDate.slice(0, 4)) : undefined;
    // reissues/remasters push years forward, never backward
    const yearOk = releaseYear === undefined || releaseYear >= album.year - 2;
    const score = titleScore * 0.6 + artistScore * 0.4;
    // both sides must genuinely overlap — never match on artist or title alone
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
    if (album.appleMusicUrl && !FORCE) {
      skippedCount++;
      continue;
    }
    let results = [];
    try {
      results = await searchAlbum(album);
    } catch (err) {
      console.error(`  ! ${album.artist} — ${album.title}: ${err.message}`);
    }
    const best = pickBest(album, results);
    if (best) {
      album.appleMusicUrl = best.collectionViewUrl.split("?")[0];
      if (best.artworkUrl100) {
        album.artworkUrl = best.artworkUrl100.replace("100x100", "600x600");
      }
      resolvedCount++;
      console.log(`  ✓ [${genre.id}] ${album.artist} — ${album.title}`);
    } else {
      // drop any stale match from a previous, looser run
      delete album.appleMusicUrl;
      delete album.artworkUrl;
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

console.log(`\nResolved: ${resolvedCount} · Skipped (already done): ${skippedCount} · Unresolved: ${unresolved.length}`);
if (unresolved.length) {
  console.log("\nNeeds manual review:");
  for (const u of unresolved) console.log("  - " + u);
}
