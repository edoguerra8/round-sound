import { useCallback, useState } from "react";
import { Link } from "react-router-dom";
import { FAMILIES, GENRE_SUMMARIES, summariesOfFamily, TOTAL_RECORDS } from "../../data";
import { useStacks } from "../../hooks/useGenre";
import SpiralMark from "../shared/SpiralMark";
import WingSection from "./WingSection";
import "../../styles/lobby.css";

const WINGS_KEY = "round-sound:openWings";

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

  const wings = FAMILIES.map((family) => ({
    family,
    genres: summariesOfFamily(family.id),
  })).filter((w) => w.genres.length > 0);

  return (
    <main className="page lobby">
      <section className="lobby__hero">
        <div className="lobby__mark" aria-hidden="true">
          <SpiralMark drawIn />
        </div>
        <h1 className="lobby__title">
          Round
          <br />
          Sound
        </h1>
        <p className="lobby__tagline">choose, and listen</p>
        <p className="lobby__count">
          {GENRE_SUMMARIES.length} rooms · {TOTAL_RECORDS} records
        </p>
      </section>

      <section className="lobby__wings" aria-label="The wings">
        <span className="pencil-line lobby__wings-rule" aria-hidden="true" />
        {wings.map((w, i) => (
          <WingSection
            key={w.family.id}
            family={w.family}
            genres={w.genres}
            stacks={stacks}
            num={String(i + 1).padStart(2, "0")}
            expanded={openWings.includes(w.family.id)}
            onToggle={() => toggleWing(w.family.id)}
          />
        ))}
      </section>

      <footer className="lobby__footer">
        <Link to="/about" className="lobby__footer-mark" aria-label="Room 0: the manifesto">
          <SpiralMark />
        </Link>
      </footer>
    </main>
  );
}
