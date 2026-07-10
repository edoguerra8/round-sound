import type { Album } from "../../types";
import { buildDiscoverUrl } from "../../lib/appleMusic";

/**
 * The heart of the shop's philosophy: where a store would say "buy",
 * this museum says "discover" — and hands you over to Apple Music.
 */
export default function DiscoverButton({ album }: { album: Album }) {
  return (
    <a className="discover-btn" href={buildDiscoverUrl(album)} target="_blank" rel="noopener noreferrer">
      <span className="discover-btn__disc" aria-hidden="true" />
      <span className="discover-btn__text">
        <strong>Discover on Apple Music</strong>
        <span className="mono-label discover-btn__price">no charge, just press play</span>
      </span>
      <span className="discover-btn__arrow" aria-hidden="true">
        ↗
      </span>
    </a>
  );
}
