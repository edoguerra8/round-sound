import { Link } from "react-router-dom";
import type { GenreSummary, StackMap } from "../../data";
import AlbumCover from "../shared/AlbumCover";

interface Props {
  family: { id: string; label: string; color: string; overview?: string };
  genres: GenreSummary[];
  stacks?: StackMap;
  num: string;
  expanded: boolean;
  onToggle: () => void;
}

/**
 * One wing of the index, written with its own pencil colour. The room list
 * expands underneath via the CSS grid-rows trick (0fr → 1fr) — smooth height
 * animation, no JS measuring — and every room shows a little fan of covers.
 */
export default function WingSection({ family, genres, stacks, num, expanded, onToggle }: Props) {
  const panelId = `wing-panel-${family.id}`;

  return (
    <div className="wing" style={{ "--wing-color": family.color } as React.CSSProperties}>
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
      {family.overview && <p className="wing__overview wall-text">{family.overview}</p>}
      <div className={expanded ? "wing__panel wing__panel--open" : "wing__panel"}>
        <div className="wing__panel-inner" inert={!expanded}>
          <div className="wing__rooms" id={panelId} role="region" aria-label={`${family.label} rooms`}>
            {genres.map((g) => {
              const stack = stacks?.[g.id]?.filter((c) => c.artworkUrl).slice(0, 4) ?? [];
              return (
                <Link key={g.id} to={`/room/${g.id}`} className="room-row">
                  <span className="room-row__main">
                    <span className="room-row__title">
                      {g.title}
                      <span className="room-row__note hand-note" aria-hidden="true">
                        open →
                      </span>
                    </span>
                    {g.teaser && <span className="room-row__teaser">{g.teaser}</span>}
                  </span>
                  {stack.length > 0 && (
                    <span className="room-row__stack" aria-hidden="true">
                      {stack.map((cover, i) => (
                        <span className="room-row__sleeve" style={{ "--i": i } as React.CSSProperties} key={i}>
                          <AlbumCover album={cover} size={80} />
                        </span>
                      ))}
                    </span>
                  )}
                  <span className="room-row__meta">
                    {g.albumCount} rec · {g.yearFrom}–{g.yearTo}
                  </span>
                  <span className="pencil-line--dashed room-row__rule" aria-hidden="true" />
                </Link>
              );
            })}
          </div>
        </div>
      </div>
      <span className="pencil-line wing__rule" aria-hidden="true" />
    </div>
  );
}
