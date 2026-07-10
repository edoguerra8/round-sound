import type { Album } from "../types";

/**
 * WhoSampled forbids embedding, so the Sample DNA panel opens it in a new tab.
 * Artist pages follow the /Artist-Name/ slug convention; search is the safe
 * fallback for anything with unusual punctuation.
 */
export function whoSampledSearchUrl(query: string): string {
  return `https://www.whosampled.com/search/?q=${encodeURIComponent(query)}`;
}

export function whoSampledArtistUrl(artist: string): string {
  const slug = artist
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/&/g, "and")
    .replace(/[^a-zA-Z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-");
  return slug ? `https://www.whosampled.com/${slug}/` : whoSampledSearchUrl(artist);
}

export function whoSampledAlbumSearchUrl(album: Album): string {
  return whoSampledSearchUrl(`${album.artist} ${album.title}`);
}
