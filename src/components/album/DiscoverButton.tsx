import type { Album } from "../../types";
import { listenUrl, PLAYER_LABELS, setPlayer, usePlayer } from "../../lib/listen";
import SpiralMark from "../shared/SpiralMark";

/**
 * The heart of the shop's philosophy: where a store would say "buy",
 * this place says "play". The first time, it asks where you listen —
 * the answer sticks, and from then on it's a single button.
 */
export default function DiscoverButton({ album }: { album: Album }) {
  const player = usePlayer();

  if (!player) {
    return (
      <div className="play-choice">
        <p className="hand-note play-choice__ask">where do you listen?</p>
        <div className="play-choice__row">
          {(["apple", "spotify"] as const).map((p) => (
            <a
              key={p}
              className="play-btn play-btn--choice"
              href={listenUrl(album, p)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setPlayer(p)}
            >
              {PLAYER_LABELS[p]}
            </a>
          ))}
        </div>
      </div>
    );
  }

  const other = player === "apple" ? "spotify" : "apple";

  return (
    <div className="play-choice">
      <a className="play-btn" href={listenUrl(album, player)} target="_blank" rel="noopener noreferrer">
        <span className="play-btn__disc" aria-hidden="true">
          <SpiralMark />
        </span>
        play
      </a>
      <button className="play-switch" onClick={() => setPlayer(other)}>
        via {PLAYER_LABELS[player]} · switch to {PLAYER_LABELS[other]}
      </button>
    </div>
  );
}
