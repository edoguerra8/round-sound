import type { Album } from "../../types";
import { buildDiscoverUrl } from "../../lib/appleMusic";

/**
 * The heart of the shop's philosophy: where a store would say "buy",
 * this place says "listen" — and hands you over to Apple Music.
 */
export default function DiscoverButton({ album }: { album: Album }) {
  return (
    <a className="discover-btn" href={buildDiscoverUrl(album)} target="_blank" rel="noopener noreferrer">
      Listen ↗
    </a>
  );
}
