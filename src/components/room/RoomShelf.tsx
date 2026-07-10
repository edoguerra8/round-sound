import { Link } from "react-router-dom";
import type { GenreMap } from "../../types";
import { globalAlbumId } from "../../data";
import { useCrate } from "../../lib/crate";
import AlbumCover from "../shared/AlbumCover";

export default function RoomShelf({ genre }: { genre: GenreMap }) {
  const crate = useCrate();
  const albums = [...genre.albums].sort((a, b) => a.year - b.year);

  return (
    <section className="room-shelf">
      {albums.map((album) => (
        <Link
          key={album.id}
          to={`/room/${genre.id}/album/${album.id}`}
          className={album.startHere ? "shelf-item shelf-item--start" : "shelf-item"}
          aria-label={`${album.title} by ${album.artist}, ${album.year}`}
        >
          {album.startHere && (
            <span className="shelf-item__start-note hand-note" aria-hidden="true">
              start here ↓
            </span>
          )}
          <span className="shelf-item__sleeve">
            <AlbumCover album={album} size={300} />
            {album.path && album.path > 1 && (
              <span className="shelf-item__path" title={`Listening path — step ${album.path}`}>
                {album.path}
              </span>
            )}
            {crate.includes(globalAlbumId(genre.id, album.id)) && (
              <span className="shelf-item__crate-dot" title="In your crate" />
            )}
          </span>
          <span className="shelf-item__caption">
            <span className="shelf-item__artist">{album.artist}</span>
            <span className="shelf-item__title">
              {album.title} <span className="shelf-item__year">({album.year})</span>
            </span>
          </span>
        </Link>
      ))}
    </section>
  );
}
