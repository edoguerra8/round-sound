/* listen links live in lib/listen.ts; this is artwork plumbing only */

/** upscale iTunes artwork to the requested square size */
export function artworkAt(url: string | undefined, size: number): string | undefined {
  return url?.replace(/\/\d+x\d+([a-z]*)\.(jpg|png)/, `/${size}x${size}$1.$2`);
}
