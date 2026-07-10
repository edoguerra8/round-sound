import type { Album } from "../../types";
import { buildDiscoverUrl } from "../../lib/appleMusic";
import SpiralMark from "../shared/SpiralMark";

/**
 * The heart of the shop's philosophy: where a store would say "buy",
 * this place says "play" — a record on the platter, already turning.
 */
export default function DiscoverButton({ album }: { album: Album }) {
  return (
    <a className="play-btn" href={buildDiscoverUrl(album)} target="_blank" rel="noopener noreferrer">
      <span className="play-btn__disc" aria-hidden="true">
        <SpiralMark />
      </span>
      play
    </a>
  );
}
