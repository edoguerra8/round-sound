import { Link } from "react-router-dom";
import type { GenreSummary } from "../../data";

interface Props {
  family: { id: string; label: string };
  genres: GenreSummary[];
  num: string;
  expanded: boolean;
  onToggle: () => void;
}

/**
 * One wing of the index. The room list expands underneath via the CSS
 * grid-rows trick (0fr → 1fr) — smooth height animation, no JS measuring.
 */
export default function WingSection({ family, genres, num, expanded, onToggle }: Props) {
  const panelId = `wing-panel-${family.id}`;

  return (
    <div className="wing">
      <h2 className="wing__heading">
        <button
          type="button"
          className="wing__header"
          onClick={onToggle}
          aria-expanded={expanded}
          aria-controls={panelId}
        >
          <span className="wing__num">{num}</span>
          <span className="wing__title">{family.label}</span>
          <span className="wing__count">{genres.length} rooms</span>
        </button>
      </h2>
      <div className={expanded ? "wing__panel wing__panel--open" : "wing__panel"}>
        <div className="wing__panel-inner" inert={!expanded}>
          <div className="wing__rooms" id={panelId} role="region" aria-label={`${family.label} rooms`}>
            {genres.map((g) => (
              <Link key={g.id} to={`/room/${g.id}`} className="room-row">
                <span className="room-row__title">
                  {g.title}
                  <span className="room-row__note hand-note" aria-hidden="true">
                    open →
                  </span>
                </span>
                <span className="room-row__meta">
                  {g.albumCount} rec · {g.yearFrom}–{g.yearTo}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
