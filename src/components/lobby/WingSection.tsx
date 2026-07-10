import { AnimatePresence, motion } from "framer-motion";
import type { CoverRef, GenreSummary, StackMap } from "../../data";
import { WING_MOSAICS } from "../../data";
import AlbumCover from "../shared/AlbumCover";
import GenreCrate from "./GenreCrate";

interface Props {
  family: { id: string; label: string; tagline: string; history: string };
  genres: GenreSummary[];
  stacks?: StackMap;
  expanded: boolean;
  onToggle: () => void;
}

export default function WingSection({ family, genres, stacks, expanded, onToggle }: Props) {
  const recordCount = genres.reduce((sum, g) => sum + g.albumCount, 0);
  const panelId = `wing-panel-${family.id}`;
  const mosaic: CoverRef[] = WING_MOSAICS[family.id] ?? [];

  return (
    <section className="lobby__wing" aria-label={family.label}>
      <button
        type="button"
        className="lobby__wing-header"
        onClick={onToggle}
        aria-expanded={expanded}
        aria-controls={panelId}
      >
        <span className="lobby__wing-heading">
          <h2 className="lobby__wing-title">{family.label}</h2>
          <span className="mono-label">{family.tagline}</span>
        </span>
        {!expanded && mosaic.length > 0 && (
          <span className="lobby__wing-mosaic" aria-hidden="true">
            {mosaic.map((cover, i) => (
              <span className="lobby__wing-mosaic-sleeve" style={{ "--i": i } as React.CSSProperties} key={i}>
                <AlbumCover album={cover} size={160} />
              </span>
            ))}
          </span>
        )}
        <span className="lobby__wing-meta mono-label">
          {genres.length} rooms · {recordCount} records
          <span className={expanded ? "lobby__wing-chevron lobby__wing-chevron--open" : "lobby__wing-chevron"} aria-hidden="true">
            ▾
          </span>
        </span>
      </button>
      <AnimatePresence initial={false}>
        {expanded && (
          <motion.div
            id={panelId}
            role="region"
            aria-label={`${family.label} rooms`}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            style={{ overflow: "hidden" }}
          >
            <div className="lobby__grid">
              {genres.map((g, i) => (
                <GenreCrate key={g.id} genre={g} stack={stacks?.[g.id]} index={i} />
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
