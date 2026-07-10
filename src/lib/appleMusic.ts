import type { Album } from "../types";

/**
 * The Discover CTA. Prefers the exact album URL resolved at build time;
 * falls back to an Apple Music search deep link so the button never dead-ends.
 */
export function buildDiscoverUrl(album: Album): string {
  if (album.appleMusicUrl) return album.appleMusicUrl;
  const term = encodeURIComponent(`${album.artist} ${album.title}`);
  return `https://music.apple.com/search?term=${term}`;
}

/** upscale iTunes artwork to the requested square size */
export function artworkAt(url: string | undefined, size: number): string | undefined {
  return url?.replace(/\/\d+x\d+([a-z]*)\.(jpg|png)/, `/${size}x${size}$1.$2`);
}
