import { Link } from "react-router-dom";
import type { CoverRef, GenreSummary } from "../../data";
import AlbumCover from "../shared/AlbumCover";

interface Props {
  genre: GenreSummary;
  stack?: CoverRef[];
  index: number;
}

export default function GenreCrate({ genre, stack, index }: Props) {
  return (
    <div className="genre-crate-reveal" style={{ "--reveal-delay": `${(index % 4) * 70}ms` } as React.CSSProperties}>
      <Link
        to={`/room/${genre.id}`}
        className="genre-crate"
        style={{ "--crate-accent": genre.palette.accent, "--crate-bg": genre.palette.bg } as React.CSSProperties}
      >
        <div className="genre-crate__stack" aria-hidden="true">
          {(stack ?? Array.from({ length: 5 })).map((cover: CoverRef | undefined, i) => (
            <div className="genre-crate__sleeve" style={{ "--i": i } as React.CSSProperties} key={i}>
              {cover ? <AlbumCover album={cover} size={300} /> : <div className="album-cover album-cover--blank" />}
            </div>
          ))}
        </div>
        <div className="genre-crate__plaque">
          <div className="genre-crate__title-row">
            <h3 className="genre-crate__title">{genre.title}</h3>
            {genre.tier && <span className="genre-crate__tier mono-label">tier {genre.tier}</span>}
          </div>
          <p className="genre-crate__meta mono-label">
            {genre.albumCount} records · {genre.yearFrom}–{genre.yearTo}
          </p>
        </div>
      </Link>
    </div>
  );
}
