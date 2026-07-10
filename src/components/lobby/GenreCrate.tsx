import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import type { GenreMap } from "../../types";
import { yearRange } from "../../data";
import AlbumCover from "../shared/AlbumCover";

export default function GenreCrate({ genre, index }: { genre: GenreMap; index: number }) {
  const [from, to] = yearRange(genre);
  const anchor = genre.albums.find((a) => a.startHere) ?? genre.albums[0];
  const stack = [anchor, ...genre.albums.filter((a) => a.id !== anchor.id).slice(0, 4)].slice(0, 5);

  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.55, delay: (index % 4) * 0.07, ease: [0.16, 1, 0.3, 1] }}
    >
      <Link
        to={`/room/${genre.id}`}
        className="genre-crate"
        style={{ "--crate-accent": genre.palette.accent, "--crate-bg": genre.palette.bg } as React.CSSProperties}
      >
        <div className="genre-crate__stack" aria-hidden="true">
          {stack.map((album, i) => (
            <div className="genre-crate__sleeve" style={{ "--i": i } as React.CSSProperties} key={album.id}>
              <AlbumCover album={album} size={300} />
            </div>
          ))}
        </div>
        <div className="genre-crate__plaque">
          <div className="genre-crate__title-row">
            <h3 className="genre-crate__title">{genre.title}</h3>
            {genre.tier && <span className="genre-crate__tier mono-label">tier {genre.tier}</span>}
          </div>
          <p className="genre-crate__meta mono-label">
            {genre.albums.length} records · {from}–{to}
          </p>
        </div>
      </Link>
    </motion.div>
  );
}
