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

export const GENRE_SUMMARIES = manifest.genres as GenreSummary[];
export const TOTAL_RECORDS = GENRE_SUMMARIES.reduce((n, g) => n + g.albumCount, 0);

const summaryIndex = new Map(GENRE_SUMMARIES.map((g) => [g.id, g]));

export function summaryById(id: string): GenreSummary | undefined {
  return summaryIndex.get(id);
}

export function summariesOfFamily(family: string): GenreSummary[] {
  return GENRE_SUMMARIES.filter((g) => g.family === family);
}

/** each wing writes with its own pencil — a colour tinting strokes, notes and hovers */
export const FAMILIES: { id: string; label: string; color: string }[] = [
  { id: "rock", label: "Rock", color: "#c9541e" },
  { id: "metal", label: "Metal", color: "#705a78" },
  { id: "punk", label: "Punk", color: "#c23a4b" },
  { id: "pop", label: "Pop", color: "#c95f86" },
  { id: "hiphop", label: "Hip-Hop", color: "#5f6ab5" },
  { id: "electronic", label: "Electronic", color: "#3e8fa3" },
  { id: "jazz", label: "Jazz", color: "#34558b" },
  { id: "blues", label: "Blues", color: "#4a7fa5" },
  { id: "soul-rnb", label: "Soul, Funk & R&B", color: "#b5762a" },
  { id: "folk", label: "Country & Folk", color: "#7a8a3f" },
  { id: "classical", label: "Classical", color: "#997f3d" },
  { id: "jamaica", label: "Reggae & Caribbean", color: "#3f8a5a" },
  { id: "latin", label: "Latin America", color: "#c94f6d" },
  { id: "africa", label: "Africa", color: "#c07f2f" },
  { id: "asia", label: "Asia & Middle East", color: "#b04a30" },
  { id: "europe", label: "Europe & Mediterranean", color: "#5a8a8a" },
  { id: "experimental", label: "Experimental", color: "#8a4f9e" },
];

export function wingOf(family: string) {
  return FAMILIES.find((f) => f.id === family);
}

// ---- cover stacks per room, fetched when the lobby opens a wing ----

export interface CoverRef {
  artist: string;
  title: string;
  artworkUrl?: string;
}

export type StackMap = Record<string, CoverRef[]>;
let stacksPromise: Promise<StackMap> | undefined;

export function loadStacks(): Promise<StackMap> {
  stacksPromise ??= import("./stacks.json").then((m) => m.default as StackMap);
  return stacksPromise;
}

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
