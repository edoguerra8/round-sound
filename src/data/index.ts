import type { AlbumSamples, GenreMap, SampleLink } from "../types";
import manifest from "./manifest.json";
import redirects from "./redirects.json";

/**
 * Data layer. Only manifest.json (room summaries + wing mosaics) ships in the
 * initial bundle; full rooms, crate stacks, the search index and the sample
 * genealogy are separate chunks fetched on demand and cached in memory.
 */

export interface GenreSummary {
  id: string;
  title: string;
  family: string;
  tier?: string;
  palette: { bg: string; accent: string; fg: string };
  albumCount: number;
  yearFrom: number;
  yearTo: number;
}

export interface CoverRef {
  artist: string;
  title: string;
  artworkUrl?: string;
}

export const GENRE_SUMMARIES = manifest.genres as GenreSummary[];
export const WING_MOSAICS = manifest.mosaics as Record<string, CoverRef[]>;
export const TOTAL_RECORDS = GENRE_SUMMARIES.reduce((n, g) => n + g.albumCount, 0);

const summaryIndex = new Map(GENRE_SUMMARIES.map((g) => [g.id, g]));

export function summaryById(id: string): GenreSummary | undefined {
  return summaryIndex.get(id);
}

export function summariesOfFamily(family: string): GenreSummary[] {
  return GENRE_SUMMARIES.filter((g) => g.family === family);
}

export const FAMILIES: { id: string; label: string; tagline: string; history: string }[] = [
  { id: "rock", label: "The Rock Wing", tagline: "Fuzz, distortion & rebellion", history: "" },
  { id: "metal", label: "The Metal Wing", tagline: "Heavier, darker, louder", history: "" },
  { id: "punk", label: "The Punk Wing", tagline: "Three chords, no rules", history: "" },
  { id: "pop", label: "The Pop Wing", tagline: "Hooks built to last", history: "" },
  { id: "hiphop", label: "The Hip-Hop Wing", tagline: "Kick, snare, dictionary", history: "" },
  { id: "electronic", label: "The Electronic Wing", tagline: "Machines that dream", history: "" },
  { id: "jazz", label: "The Jazz Wing", tagline: "From cool to cosmic", history: "" },
  { id: "blues", label: "The Blues Wing", tagline: "Twelve bars, one truth", history: "" },
  { id: "soul-rnb", label: "The Soul, Funk & R&B Wing", tagline: "Gospel gone electric", history: "" },
  { id: "folk", label: "The Country & Folk Wing", tagline: "Wood, wire & grief", history: "" },
  { id: "classical", label: "The Classical Wing", tagline: "Centuries of craft", history: "" },
  { id: "jamaica", label: "The Reggae & Caribbean Wing", tagline: "Roots & echo", history: "" },
  { id: "latin", label: "The Latin America Wing", tagline: "Clave & saudade", history: "" },
  { id: "africa", label: "The Africa Wing", tagline: "Rhythms & spirits", history: "" },
  { id: "asia", label: "The Asia & Middle East Wing", tagline: "Ancient & electric", history: "" },
  { id: "europe", label: "The Europe & Mediterranean Wing", tagline: "Old world songs", history: "" },
  { id: "experimental", label: "The Experimental Wing", tagline: "Boundaries pushed", history: "" },
];

// ---- rooms merged or renamed during reorganization keep working via redirects ----

const REDIRECTS = redirects as Record<string, string>;

export function resolveGenreId(id: string): string {
  return summaryIndex.has(id) ? id : (REDIRECTS[id] ?? id);
}

// ---- full rooms: one chunk each, loaded on entry ----

const genreModules = import.meta.glob<{ default: GenreMap }>("./genres/*.json");
const genreCache = new Map<string, GenreMap>();

export async function loadGenre(rawId: string): Promise<GenreMap | undefined> {
  const id = resolveGenreId(rawId);
  const cached = genreCache.get(id);
  if (cached) return cached;
  const loader = genreModules[`./genres/${id}.json`];
  if (!loader) return undefined;
  const mod = await loader();
  genreCache.set(id, mod.default);
  return mod.default;
}

export function cachedGenre(rawId: string): GenreMap | undefined {
  return genreCache.get(resolveGenreId(rawId));
}

// ---- crate stacks for the lobby, fetched when a wing first expands ----

export type StackMap = Record<string, CoverRef[]>;
let stacksPromise: Promise<StackMap> | undefined;

export function loadStacks(): Promise<StackMap> {
  stacksPromise ??= import("./stacks.json").then((m) => m.default as StackMap);
  return stacksPromise;
}

// ---- compact search index, fetched when ⌘K opens ----

export interface SearchIndex {
  genres: { id: string; title: string }[];
  /** [genreIdx, albumId, artist, title, year] */
  albums: [number, string, string, string, number][];
}
let searchPromise: Promise<SearchIndex> | undefined;

export function loadSearchIndex(): Promise<SearchIndex> {
  searchPromise ??= import("./search-index.json").then((m) => m as unknown as SearchIndex);
  return searchPromise;
}

// ---- curated sample genealogy, fetched by the listening booth ----

let samplesPromise: Promise<AlbumSamples[]> | undefined;

export function loadSamples(): Promise<AlbumSamples[]> {
  samplesPromise ??= import("./samples.json").then((m) => m.default as AlbumSamples[]);
  return samplesPromise;
}

export async function samplesFor(globalId: string): Promise<SampleLink[]> {
  const all = await loadSamples();
  return all.find((s) => s.albumId === globalId)?.samples ?? [];
}

// ---- shared helpers ----

export function globalAlbumId(genreId: string, albumId: string): string {
  return `${genreId}:${albumId}`;
}

export function yearRange(genre: GenreMap): [number, number] {
  let min = Infinity,
    max = -Infinity;
  genre.albums.forEach((a) => {
    if (a.year) {
      min = Math.min(min, a.year);
      max = Math.max(max, a.year);
    }
  });
  return [min === Infinity ? 1900 : min, max === -Infinity ? 2025 : max];
}
