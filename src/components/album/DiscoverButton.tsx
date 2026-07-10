import type { Album } from "../../types";
import { buildDiscoverUrl } from "../../lib/appleMusic";

/**
 * The heart of the shop's philosophy: where a store would say "buy",
 * this museum says "listen" — and hands you over to Apple Music.
 */
export default function DiscoverButton({ album }: { album: Album }) {
  return (
    <a className="discover-btn" href={buildDiscoverUrl(album)} target="_blank" rel="noopener noreferrer">
      <span className="discover-btn__play" aria-hidden="true">▶</span>
      Listen on Apple Music
      <span className="discover-btn__arrow" aria-hidden="true">↗</span>
    </a>
  );
}
