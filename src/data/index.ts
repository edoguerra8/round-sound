import type { GenreMap } from "../types";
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
  /** one-line zinger shown next to the room in the lobby's room list */
  teaser?: string;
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
export const FAMILIES: { id: string; label: string; color: string; overview?: string }[] = [
  {
    id: "rock",
    label: "Rock",
    color: "#c9541e",
    overview:
      "Loud guitars, a backbeat, and seventy years of splintering into subspecies. Rock keeps getting pronounced dead and keeps mutating instead — these rooms are the family tree.",
  },
  {
    id: "metal",
    label: "Metal",
    color: "#705a78",
    overview:
      "Rock's heaviest branch, born in industrial Birmingham when Black Sabbath slowed the blues into dread. Since 1970 it's chased ever faster, lower, darker or more baroque — extremity as a competitive sport.",
  },
  {
    id: "punk",
    label: "Punk",
    color: "#c23a4b",
    overview:
      "Rock stripped back to its studs in 1976: fast, cheap, three chords and a grievance. Less a sound than a standing dare — and the seed of half the undergrounds that came after.",
  },
  {
    id: "pop",
    label: "Pop",
    color: "#c95f86",
    overview:
      "The mainstream itself — whatever the largest number of people are humming this decade. Endlessly dismissed as disposable, endlessly the hardest thing to actually get right: the three-minute hook as high craft.",
  },
  {
    id: "hiphop",
    label: "Hip-Hop",
    color: "#5f6ab5",
    overview:
      "Born at a Bronx block party in 1973, now the planet's dominant popular music. One turntable, four elements, infinite dialects — a genre built out of other people's records that rewrote how music gets made.",
  },
  {
    id: "electronic",
    label: "Electronic",
    color: "#3e8fa3",
    overview:
      "Music made from machines never meant to make it — drum boxes, synths, a flopped bass gadget called the 303. From Detroit warehouses to Ibiza superclubs: rhythm, repetition and the future, on loop.",
  },
  {
    id: "jazz",
    label: "Jazz",
    color: "#34558b",
    overview:
      "Musicians thinking out loud, together, in real time — for over a century. Born in New Orleans, disciplined by big-band swing, then blown apart by bebop and free jazz's iconoclasts. Every room here is a different faction of the same long argument.",
  },
  {
    id: "blues",
    label: "Blues",
    color: "#4a7fa5",
    overview:
      "Three chords, twelve bars and a century of everyone else's music growing out of them. Born on Mississippi porches from field hollers and spirituals — the root system under rock, soul, jazz and R&B alike.",
  },
  {
    id: "soul-rnb",
    label: "Soul, Funk & R&B",
    color: "#b5762a",
    overview:
      "Gospel fervor carried out of the church and into love songs, protest and the dancefloor. From Motown's assembly line to funk's groove to modern R&B — Black American music at its most direct, and its most sampled.",
  },
  {
    id: "folk",
    label: "Country & Folk",
    color: "#7a8a3f",
    overview:
      "The plainspoken end of the songbook — one voice, an acoustic guitar, a story worth telling. Appalachian string bands, protest ballads, honky-tonk heartbreak and Nashville polish, all arguing over what 'authentic' means.",
  },
  {
    id: "classical",
    label: "Classical",
    color: "#997f3d",
    overview:
      "A thousand years of written European music, from monastic chant to laptop-era piano — Bach to Pärt. Less a genre than a whole civilization's worth of sound, heard here through the recordings that defined it.",
  },
  {
    id: "jamaica",
    label: "Reggae & Caribbean",
    color: "#3f8a5a",
    overview:
      "One small island that rewired the world's low end. Ska sped up at independence, slowed into rocksteady and roots reggae, got rebuilt in the mixing desk as dub, then went digital as dancehall — plus the wider Caribbean's calypso, soca and zouk.",
  },
  {
    id: "latin",
    label: "Latin America",
    color: "#c94f6d",
    overview:
      "A continent's worth of rhythm, most of it born where African drums met Spanish and Portuguese song. Tango and samba, salsa and cumbia, bossa nova and reggaeton — dance musics that circled the globe and pop that rewrote it.",
  },
  {
    id: "africa",
    label: "Africa",
    color: "#c07f2f",
    overview:
      "The continent this whole museum descends from — the rhythmic source of blues, jazz, funk and rock, playing its own music back louder than ever. Fela's Afrobeat, desert blues, Congolese rumba, and Afrobeats now topping the global charts.",
  },
  {
    id: "asia",
    label: "Asia & Middle East",
    color: "#b04a30",
    overview:
      "From millennium-old ragas and maqams to Bollywood playback, Anatolian fuzz-rock and Japanese noise — a span too vast for any single sound. The oldest classical traditions in the building, and some of its most extreme experiments.",
  },
  {
    id: "europe",
    label: "Europe & Mediterranean",
    color: "#5a8a8a",
    overview:
      "The old continent's folk soul, mostly — fado's longing, flamenco's duende, chanson's poetry, Balkan brass and Celtic reels. Music older than the recording industry, carried into it largely by revival.",
  },
  {
    id: "experimental",
    label: "Experimental",
    color: "#8a4f9e",
    overview:
      "The rooms where 'song' stops being the point — noise, drone, tape splicing, field recordings, pure improvisation. Music that asks what counts as music at all, and usually answers 'more than you'd think.'",
  },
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
