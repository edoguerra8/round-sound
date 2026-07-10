import { motion } from "framer-motion";
import { ALL_ALBUMS, FAMILIES, GENRES, genresOfFamily } from "../../data";
import Marquee from "./Marquee";
import WingSection from "./WingSection";
import "../../styles/lobby.css";

export default function Lobby() {
  return (
    <main className="page lobby">
      <section className="lobby__hero">
        <motion.p
          className="mono-label lobby__kicker"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.15, duration: 0.8 }}
        >
          a record shop where nothing is for sale
        </motion.p>
        <motion.h1
          className="lobby__title"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        >
          DIGGERS&rsquo;
          <br />
          MUSEUM
        </motion.h1>
        <motion.p
          className="wall-text lobby__intro"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.8 }}
        >
          {GENRES.length} rooms, {ALL_ALBUMS.length} records — a starting point for understanding music.
          Walk the wings, pick something, and <em>press play.</em>
        </motion.p>
      </section>

      <Marquee />

      {FAMILIES.map((family) => {
        const genres = genresOfFamily(family.id);
        if (genres.length === 0) return null;
        return <WingSection key={family.id} family={family} genres={genres} />;
      })}

      <footer className="lobby__footer">
        <p className="mono-label">no algorithm, no queue — just choose, and listen</p>
      </footer>
    </main>
  );
}
