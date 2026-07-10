import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import type { GenreMap } from "../../types";
import GenreCrate from "./GenreCrate";

interface Props {
  family: { id: string; label: string; tagline: string };
  genres: GenreMap[];
  defaultExpanded?: boolean;
}

export default function WingSection({ family, genres, defaultExpanded = false }: Props) {
  const [expanded, setExpanded] = useState(defaultExpanded);
  const recordCount = genres.reduce((sum, g) => sum + g.albums.length, 0);
  const panelId = `wing-panel-${family.id}`;

  return (
    <section className="lobby__wing" aria-label={family.label}>
      <button
        type="button"
        className="lobby__wing-header"
        onClick={() => setExpanded((v) => !v)}
        aria-expanded={expanded}
        aria-controls={panelId}
      >
        <span className="lobby__wing-heading">
          <h2 className="lobby__wing-title">{family.label}</h2>
          <span className="mono-label">{family.tagline}</span>
        </span>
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
                <GenreCrate key={g.id} genre={g} index={i} />
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
