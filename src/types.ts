export type Family =
  | "rock"
  | "metal"
  | "punk"
  | "pop"
  | "hiphop"
  | "electronic"
  | "jazz"
  | "blues"
  | "soul-rnb"
  | "folk"
  | "classical"
  | "jamaica"
  | "latin"
  | "africa"
  | "asia"
  | "europe"
  | "experimental";

export interface Palette {
  bg: string;
  accent: string;
  fg: string;
}

export interface Album {
  id: string;
  artist: string;
  title: string;
  year: number;
  /** ISO 3166-1 alpha-2, lowercase (e.g. "jp", "br") */
  country?: string;
  /** curatorial note transcribed (and lightly edited) from the source chart */
  blurb: string;
  startHere?: boolean;
  /** 1-based step on the room's listening path, when curated */
  path?: number;
  /** resolved at build time by the enrichment scripts */
  appleMusicUrl?: string;
  artworkUrl?: string;
}

export interface GenreMap {
  id: string;
  title: string;
  family: Family;
  /** curatorial quality tier, when set */
  tier?: string;
  palette: Palette;
  /** 2–3 sentence museum wall-text for the room entrance */
  intro: string;
  /** one-line zinger shown next to the room in the lobby's room list */
  teaser?: string;
  /** longer historical panel, revealed by "Read more" */
  history?: string;
  albums: Album[];
}

export type SampleDirection = "contains_sample" | "sampled_in";

export interface SampleLink {
  direction: SampleDirection;
  /** track on THIS album involved in the sample relationship */
  trackTitle: string;
  /** the other party */
  byArtist: string;
  inTrack: string;
  whoSampledUrl?: string;
}

export interface AlbumSamples {
  albumId: string;
  samples: SampleLink[];
}
