import { useCallback, useState } from "react";
import { Link } from "react-router-dom";
import { m } from "framer-motion";
import { FAMILIES, GENRE_SUMMARIES, summariesOfFamily, TOTAL_RECORDS } from "../../data";
import { useStacks } from "../../hooks/useGenre";
import Marquee from "./Marquee";
import WingSection from "./WingSection";
import "../../styles/lobby.css";

const WINGS_KEY = "diggers-museum:openWings";

function loadOpenWings(): string[] {
  try {
    const raw = sessionStorage.getItem(WINGS_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export default function Lobby() {
  const stacks = useStacks();
  const [openWings, setOpenWings] = useState<string[]>(loadOpenWings);

  const toggleWing = useCallback((id: string) => {
    setOpenWings((open) => {
      const next = open.includes(id) ? open.filter((w) => w !== id) : [...open, id];
      sessionStorage.setItem(WINGS_KEY, JSON.stringify(next));
      return next;
    });
  }, []);

  return (
    <main className="page lobby">
      <section className="lobby__hero">
        <m.p
          className="mono-label lobby__kicker"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.15, duration: 0.8 }}
        >
          a record shop where nothing is for sale
        </m.p>
        <m.h1
          className="lobby__title"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        >
          DIGGERS&rsquo;
          <br />
          MUSEUM
        </m.h1>
        <m.p
          className="wall-text lobby__intro"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.8 }}
        >
          {GENRE_SUMMARIES.length} rooms, {TOTAL_RECORDS} records — a starting point for understanding music.
          Walk the wings, pick something, and <em>press play.</em>
        </m.p>
      </section>

      <Marquee />

      {FAMILIES.map((family) => {
        const genres = summariesOfFamily(family.id);
        if (genres.length === 0) return null;
        return (
          <WingSection
            key={family.id}
            family={family}
            genres={genres}
            stacks={stacks}
            expanded={openWings.includes(family.id)}
            onToggle={() => toggleWing(family.id)}
          />
        );
      })}

      <footer className="lobby__footer">
        <p className="mono-label">no algorithm, no queue — just choose, and listen</p>
        <Link to="/about" className="mono-label lobby__footer-link">
          room 0: the manifesto →
        </Link>
      </footer>
    </main>
  );
}
