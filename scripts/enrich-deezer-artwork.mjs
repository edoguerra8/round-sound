#!/usr/bin/env node
/**
 * Fill in artworkUrl (ONLY artwork — never links) for albums the iTunes
 * Search API couldn't resolve, using Deezer's public search API.
 * No auth required; generous rate limit (50 req / 5s).
 *
 * Usage: node scripts/enrich-deezer-artwork.mjs
 */
import { readdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const GENRES_DIR = fileURLToPath(new URL("../src/data/genres/", import.meta.url));
const PAUSE_MS = 250;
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

async function searchDeezer(album) {
  const q = encodeURIComponent(`artist:"${album.artist}" album:"${album.title}"`);
  let res = await fetch(`https://api.deezer.com/search/album?q=${q}&limit=8`);
  let data = res.ok ? await res.json() : { data: [] };
  if (!data.data?.length) {
    // looser retry: plain text query
    const loose = encodeURIComponent(`${album.artist} ${album.title}`);
    res = await fetch(`https://api.deezer.com/search/album?q=${loose}&limit=8`);
    data = res.ok ? await res.json() : { data: [] };
  }
  return data.data ?? [];
}

function pickBest(album, results) {
  let best = null;
  let bestScore = 0;
  for (const r of results) {
    const titleScore = similarity(album.title, r.title ?? "");
    const artistScore = similarity(album.artist, r.artist?.name ?? "");
    const score = titleScore * 0.6 + artistScore * 0.4;
    if (titleScore >= 0.28 && artistScore >= 0.3 && score > bestScore) {
      bestScore = score;
      best = r;
    }
  }
  return bestScore >= 0.45 ? best : null;
}

const files = (await readdir(GENRES_DIR)).filter((f) => f.endsWith(".json")).sort();
let filled = 0;
let missing = 0;

for (const file of files) {
  const filePath = path.join(GENRES_DIR, file);
  const genre = JSON.parse(await readFile(filePath, "utf8"));
  let touched = false;

  for (const album of genre.albums) {
    if (album.artworkUrl) continue;
    let results = [];
    try {
      results = await searchDeezer(album);
    } catch (err) {
      console.error(`  ! ${album.artist} — ${album.title}: ${err.message}`);
    }
    const best = pickBest(album, results);
    if (best?.cover_xl) {
      album.artworkUrl = best.cover_xl; // 1000x1000
      filled++;
      console.log(`  ✓ [${genre.id}] ${album.artist} — ${album.title}`);
    } else {
      missing++;
      console.log(`  ✗ [${genre.id}] ${album.artist} — ${album.title}`);
    }
    touched = true;
    await sleep(PAUSE_MS);
  }

  if (touched) await writeFile(filePath, JSON.stringify(genre, null, 2) + "\n", "utf8");
}

console.log(`\nArtwork filled from Deezer: ${filled} · still missing: ${missing}`);
